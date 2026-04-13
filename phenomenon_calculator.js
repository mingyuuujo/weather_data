// 현상일수산정 전용 계산 클래스
class PhenomenonCalculator {
    constructor() {
        this.utils = new SharedUtils();
        
        // 캐싱 시스템 초기화
        this.dataCache = new Map();
        this.cacheStats = {
            hits: 0,
            misses: 0,
            totalRequests: 0
        };
        
        // 현상일수산정 전용 설정
        this.phenomenonTypes = {
            '맑음': {
                threshold: 2.4,
                condition: '<=',
                column: 7, // CA_TOT 컬럼 (운량)
                description: '운량 2.4 이하',
                type: 'weather' // 기상관측소 데이터
            },
            '흐림': {
                threshold: 7.5,
                condition: '>=',
                column: 7, // CA_TOT 컬럼 (운량)
                description: '운량 7.5 이상',
                type: 'weather' // 기상관측소 데이터
            },
            '안개': {
                threshold: 0,
                condition: '>',
                column: 8, // FG_DUR 컬럼
                description: '안개지속시간 0초 초과',
                type: 'weather' // 기상관측소 데이터
            },
            '강우': {
                threshold: 10,
                condition: '>=',
                column: 4, // RN_DAY 컬럼
                description: '일강우량 10mm 이상',
                type: 'weather' // 기상관측소 데이터
            },
            '폭풍': {
                threshold: 13.9,
                condition: '>=',
                column: 5, // WS_MAX 컬럼
                description: '최대풍속 13.9m/s 이상',
                type: 'weather' // 기상관측소 데이터
            },
            '기온': {
                threshold: -10.0,
                condition: '<=',
                column: 2, // TA_MIN 컬럼
                description: '최저기온 -10.0°C 이하',
                type: 'weather' // 기상관측소 데이터
            },
            '강설': {
                description: '강설일수',
                type: 'special' // JSON (현상)강설_data.json
            },
            '결빙': {
                description: '결빙일수',
                type: 'special' // JSON (현상)결빙_data.json
            },
            '뇌전': {
                description: '뇌전일수',
                type: 'special' // JSON (현상)뇌전_data.json
            }
        };

        // 현상별 JSON 파일 매핑 (data 폴더 기준)
        this.phenomenonJsonFileMap = {
            '맑음': '(현상)맑음.json',
            '흐림': '(현상)흐림.json',
            '안개': '(현상)안개.json',
            '강우': '(현상)강우.json',
            '폭풍': '(현상)폭풍.json',
            '기온': '(현상)기온.json',
            '강설': '(현상)강설_data.json',
            '결빙': '(현상)결빙_data.json',
            '뇌전': '(현상)뇌전_data.json'
        };

        // JSON 파일 캐시
        this.phenomenonJsonCache = new Map();
    }


    // 캐시 통계 로깅
    logCacheStats() {
        const hitRate = this.cacheStats.totalRequests > 0 
            ? (this.cacheStats.hits / this.cacheStats.totalRequests * 100).toFixed(1)
            : 0;
        console.log(`캐시 통계: 히트율 ${hitRate}% (${this.cacheStats.hits}/${this.cacheStats.totalRequests})`);
    }

    // 캐시 초기화
    clearCache() {
        this.dataCache.clear();
        this.cacheStats = { hits: 0, misses: 0, totalRequests: 0 };
        console.log('캐시가 초기화되었습니다.');
    }

    // 현상일수산정 메인 함수 (제한된 병렬 처리)
    async calculatePhenomenonDays(stations) {
        try {
            console.log('현상일수산정 시작:', stations);
            
            // 기상관측소만 필터링
            const weatherStations = SharedUtils.filterWeatherStations(stations);
            
            if (weatherStations.length === 0) {
                throw new Error('기상관측소가 선택되지 않았습니다.');
            }
            
            const results = {
                stations: weatherStations,
                phenomenonData: {}
            };
            
            // 모든 현상을 한 번에 처리 (JSON 기반이므로 인위적인 지연이나 배치 처리 불필요)
            const allPhenomena = Object.entries(this.phenomenonTypes);
            const allResults = await Promise.all(
                allPhenomena.map(async ([phenomenonName, config]) => {
                    console.log(`${phenomenonName} 현상일수 계산 시작`);
                    const phenomenonResults = await this.calculatePhenomenonForType(
                        weatherStations, phenomenonName, config
                    );
                    return { phenomenonName, config, results: phenomenonResults };
                })
            );
            
            // 결과 정리
            allResults.forEach(({ phenomenonName, config, results: phenomenonResults }) => {
                results.phenomenonData[phenomenonName] = {
                    config: config,
                    results: phenomenonResults
                };
            });
            
            // 캐시 통계 로깅
            this.logCacheStats();
            
            console.log('현상일수산정 완료:', results);
            return results;
            
        } catch (error) {
            console.error('현상일수산정 중 오류 발생:', error);
            throw error;
        }
    }

    // 특정 현상에 대한 일수 계산 (년월 기반)
    async calculatePhenomenonForType(stations, phenomenonName, config) {
        const results = [];
        
        for (const station of stations) {
            const stationCode = station.code;
            const stationName = station.name;
            const period = SharedUtils.getStationPeriod(station);
            const { startYear, endYear } = period;
            
            console.log(`${stationName}(${stationCode}) ${phenomenonName} 현상일수 계산: ${startYear}년 ${period.startMonth}월 ~ ${endYear}년 ${period.endMonth}월`);
            
            const stationResults = {
                stationCode: stationCode,
                stationName: stationName,
                phenomenonName: phenomenonName,
                yearData: {}
            };
            
            for (let year = startYear; year <= endYear; year++) {
                try {
                    let yearData;
                    if (config.type === 'special') {
                        yearData = await this.processSpecialPhenomenonYearData(
                            stationCode, year, phenomenonName
                        );
                    } else {
                        yearData = await this.processPhenomenonYearData(
                            stationCode, year, phenomenonName
                        );
                    }
                    // 월별 기간 필터: 범위 밖 월은 '-'
                    if (yearData && yearData.monthlyCounts) {
                        const filtered = {};
                        for (let m = 1; m <= 12; m++) {
                            filtered[m] = SharedUtils.isMonthInStationRange(station, year, m)
                                ? yearData.monthlyCounts[m] : '-';
                        }
                        yearData.monthlyCounts = filtered;
                    }
                    stationResults.yearData[year] = yearData;
                    console.log(`${stationCode} ${year}년 ${phenomenonName} 처리 완료`);
                } catch (error) {
                    console.log(`${stationCode} ${year}년 ${phenomenonName} 처리 실패:`, error.message);
                    stationResults.yearData[year] = {
                        monthlyCounts: {},
                        totalDays: 0,
                        error: error.message
                    };
                }
            }
            
            results.push(stationResults);
        }
        
        return results;
    }

    // 특수 현상 년도별 데이터 처리 (JSON 기반)
    async processSpecialPhenomenonYearData(stationCode, year, phenomenonName) {
        try {
            const { monthlyCounts, totalDays, dataCount } =
                await this.getPhenomenonJsonYearData(stationCode, year, phenomenonName);
            console.log(`${stationCode} ${year}년 ${phenomenonName} 처리 완료: 총 ${totalDays}일`);
            return { monthlyCounts, totalDays, dataCount };
        } catch (error) {
            console.error(`${stationCode} ${year}년 특수 현상일수 처리 중 오류:`, error);
            // JSON 로드 실패 등 예외가 발생하면 빈 결과를 반환해 상위 로직이 계속 진행되도록 함
            return this.createEmptyResult();
        }
    }

    // JSON 파일 로더 (data 폴더 기준, 캐시 사용)
    async loadPhenomenonJsonFile(phenomenonName) {
        const fileName = this.phenomenonJsonFileMap[phenomenonName];
        if (!fileName) {
            throw new Error(`현상 "${phenomenonName}"에 대한 JSON 파일 매핑이 없습니다.`);
        }

        if (this.phenomenonJsonCache.has(fileName)) {
            return this.phenomenonJsonCache.get(fileName);
        }
        
        const response = await fetch(`data/${fileName}`);
        if (!response.ok) {
            throw new Error(`현상 JSON 파일 로드 실패: ${fileName}`);
        }
        
        const jsonData = await response.json();

        // 지점-년도 빠른 조회를 위한 인덱스 생성
        const index = new Map();

        if (jsonData && Array.isArray(jsonData.data)) {
            jsonData.data.forEach(row => {
                const stn = row.STN;
                const yr = row.year;
                if (stn !== undefined && yr !== undefined) {
                    index.set(`${stn}-${yr}`, row);
                }
            });
        } else if (Array.isArray(jsonData)) {
            jsonData.forEach(row => {
                const stn = row['지점'];
                const yrRaw = row['년도'];
                if (stn !== undefined && yrRaw !== undefined) {
                    const yr = parseInt(yrRaw);
                    if (!isNaN(yr)) {
                        index.set(`${stn}-${yr}`, row);
                    }
                }
            });
        }

        const packaged = { raw: jsonData, index };
        this.phenomenonJsonCache.set(fileName, packaged);
        return packaged;
    }

    // 공통 JSON 기반 현상 데이터 추출
    async getPhenomenonJsonYearData(stationCode, year, phenomenonName) {
        const { raw: jsonData, index } = await this.loadPhenomenonJsonFile(phenomenonName);

        const key = `${stationCode}-${year}`;
        let record = index.get(key);

        if (!record) {
            console.warn(`지점 ${stationCode}의 ${year}년 ${phenomenonName} JSON 데이터가 없습니다.`);
            return this.createEmptyResult();
        }

        const monthlyCounts = {};
        for (let month = 1; month <= 12; month++) {
            const key = `${month}월`;
            const rawValue = record[key];

            let value = 0;
            if (rawValue !== undefined && rawValue !== null && rawValue !== '') {
                const numeric = parseFloat(rawValue);
                if (!isNaN(numeric) && numeric >= 0) {
                    value = numeric;
                }
            }

            monthlyCounts[month] = value;
        }

        const totalDays = Object.values(monthlyCounts).reduce((sum, v) => sum + v, 0);

        return {
            monthlyCounts,
            totalDays,
            dataCount: 1
        };
    }

    // 빈 결과 생성 (에러 처리용, JSON 미존재 시 사용)
    createEmptyResult() {
        const monthlyCounts = {};
        for (let month = 1; month <= 12; month++) {
            monthlyCounts[month] = 0;
        }
        
        return {
            monthlyCounts: monthlyCounts,
            totalDays: 0,
            dataCount: 0,
            error: '데이터 없음'
        };
    }

    // 특수 현상 월별 데이터 추출 (검증 로직 추가)
    extractSpecialPhenomenonMonthlyData(row) {
        const monthlyCounts = {};
        
        // 월별 카운트 초기화
        for (let month = 1; month <= 12; month++) {
            monthlyCounts[month] = 0;
        }
        
        // 데이터 검증
        if (!row || !Array.isArray(row)) {
            console.warn('유효하지 않은 행 데이터:', row);
            return monthlyCounts;
        }
        
        if (row.length < 14) {
            console.warn(`행 데이터 길이 부족: ${row.length} (최소 14개 필요)`);
            return monthlyCounts;
        }
        
        // 헤더 구조: 지점 | 년도 | 1월 | 2월 | ... | 12월
        // 인덱스:      0     1     2    3     ...   13
        for (let month = 1; month <= 12; month++) {
            const columnIndex = month + 1; // 1월은 인덱스 2
            const value = row[columnIndex];
            
            if (value !== undefined && value !== null && value !== '') {
                const numericValue = parseFloat(value);
                
                if (!isNaN(numericValue) && numericValue >= 0) {
                    monthlyCounts[month] = numericValue;
                } else {
                    console.warn(`월 ${month} 데이터가 유효하지 않음: ${value}`);
                }
            }
        }
        
        return monthlyCounts;
    }

    // 특정 년도의 현상일수 데이터 처리 (JSON 기반)
    async processPhenomenonYearData(stationCode, year, phenomenonName) {
        try {
            const { monthlyCounts, totalDays, dataCount } =
                await this.getPhenomenonJsonYearData(stationCode, year, phenomenonName);
            console.log(`${stationCode} ${year}년 ${phenomenonName} 처리 완료: 총 ${totalDays}일`);
            return { monthlyCounts, totalDays, dataCount };
        } catch (error) {
            console.error(`${stationCode} ${year}년 ${phenomenonName} 현상일수 처리 중 오류:`, error);
            throw error;
        }
    }

    // 현상별 통계 계산
    calculatePhenomenonStatistics(phenomenonData) {
        const statistics = {};
        
        for (const [phenomenonName, data] of Object.entries(phenomenonData)) {
            const allCounts = [];
            const yearlyTotals = {};
            
            // 모든 관측소의 모든 년도 데이터 수집
            data.results.forEach(stationResult => {
                Object.entries(stationResult.yearData).forEach(([year, yearData]) => {
                    if (yearData.monthlyCounts && !yearData.error) {
                        const yearlyTotal = Object.values(yearData.monthlyCounts).reduce((sum, count) => sum + count, 0);
                        allCounts.push(yearlyTotal);
                        
                        if (!yearlyTotals[year]) {
                            yearlyTotals[year] = [];
                        }
                        yearlyTotals[year].push(yearlyTotal);
                    }
                });
            });
            
            // 통계 계산
            const stats = SharedUtils.calculateStatistics(allCounts);
            
            // 년도별 통계
            const yearlyStats = {};
            Object.entries(yearlyTotals).forEach(([year, counts]) => {
                yearlyStats[year] = SharedUtils.calculateStatistics(counts);
            });
            
            statistics[phenomenonName] = {
                overall: stats,
                yearly: yearlyStats,
                config: data.config
            };
        }
        
        return statistics;
    }

    // 현상일수 결과를 HTML로 변환
    generatePhenomenonHTML(results, selectedStations = []) {
        const statistics = this.calculatePhenomenonStatistics(results.phenomenonData);
        const periodHtml = selectedStations && selectedStations.length > 0 && typeof formatStationPeriod === 'function'
            ? `<div class="station-period-info" style="background:#f8f9fa; padding:12px 16px; margin:16px 0; border-radius:6px; border:1px solid #c7c7c7;">
                <strong>선택 관측소 기간:</strong>
                <ul style="margin:8px 0 0 0; padding-left:20px;">
                    ${selectedStations.map(s => `<li>${s.name}: ${formatStationPeriod(s)}</li>`).join('')}
                </ul>
            </div>` : '';
        
        let html = `
            <script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>
            <div class="phenomenon-header">
                <h2><i class="fas fa-cloud-rain"></i> 현상일수산정 결과</h2>
                <div class="summary-info">
                    <p><strong>분석 관측소:</strong> ${results.stations.length}개</p>
                    <p><strong>분석 현상일수:</strong> ${Object.keys(results.phenomenonData).length}개</p>
                </div>
            </div>
            ${periodHtml}
            
            <div style="text-align: right; margin: 20px 0;">
                <button onclick="exportPhenomenonDataToExcel()" style="padding: 10px 20px; background: #217346; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 0.9rem;">
                    <i class="fas fa-file-excel"></i> 전체 엑셀 다운로드
                </button>
            </div>
            
            <div class="phenomenon-tabs">
                <div class="tab-navigation">
        `;
        
        // 탭 네비게이션 생성
        Object.keys(results.phenomenonData).forEach((phenomenonName, index) => {
            const activeClass = index === 0 ? 'active' : '';
            html += `
                <button class="tab-btn ${activeClass}" onclick="showPhenomenonTab('${phenomenonName}')">
                    ${phenomenonName}
                </button>
            `;
        });
        
        html += `
                </div>
                
                <div class="tab-content">
        `;
        
        // 각 현상별 탭 콘텐츠 생성
        Object.entries(results.phenomenonData).forEach(([phenomenonName, data], index) => {
            const displayClass = index === 0 ? 'active' : '';
            const stats = statistics[phenomenonName];
            
            html += `
                <div id="tab-${phenomenonName}" class="tab-panel ${displayClass}">
                    
                    <div class="phenomenon-info">
                        <p><strong>조건:</strong> ${data.config.description}</p>
                        ${data.config.type === 'weather' ? `<p><strong>임계값:</strong> ${data.config.threshold}</p>` : ''}
                        ${data.config.type === 'special' ? `<p><strong>데이터 소스:</strong> 별도 스프레드시트</p>` : ''}
                    </div>
                    
                    
                    <div class="detailed-results">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                            <h4 style="margin: 0;">상세 결과</h4>
                            <button class="copy-btn" onclick="copyPhenomenonData('${phenomenonName}')" style="padding: 8px 16px; background: #333333; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 0.9rem;">
                                <i class="fas fa-copy"></i> 데이터 복사
                            </button>
                        </div>
                        <div class="results-table-container">
                            <table class="results-table" id="phenomenon-table-${phenomenonName}">
                                <thead>
                                    <tr>
                                        <th>지점</th>
                                        <th>년도</th>
                                        <th>01월</th>
                                        <th>02월</th>
                                        <th>03월</th>
                                        <th>04월</th>
                                        <th>05월</th>
                                        <th>06월</th>
                                        <th>07월</th>
                                        <th>08월</th>
                                        <th>09월</th>
                                        <th>10월</th>
                                        <th>11월</th>
                                        <th>12월</th>
                                    </tr>
                                </thead>
                                <tbody>
            `;
            
            // 각 관측소별 결과 행 생성 (년도별로 분리)
            data.results.forEach(stationResult => {
                // 해당 관측소의 실제 데이터가 있는 년도들만 표시
                Object.keys(stationResult.yearData).forEach(year => {
                    const yearData = stationResult.yearData[year];
                    
                    const stationDisplay = stationResult.stationName || stationResult.stationCode;
                    html += `
                        <tr>
                            <td>${stationDisplay}</td>
                            <td>${year}</td>
                    `;
                    
                    if (yearData && !yearData.error && yearData.monthlyCounts) {
                        // 월별 데이터 표시 (1월~12월)
                        for (let month = 1; month <= 12; month++) {
                            const monthlyCount = yearData.monthlyCounts[month] || 0;
                            html += `<td>${monthlyCount}</td>`;
                        }
                    } else {
                        // 에러 또는 데이터 없음
                        for (let month = 1; month <= 12; month++) {
                            html += `<td class="error">-</td>`;
                        }
                    }
                    
                    html += `</tr>`;
                });
            });
            
            html += `
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            `;
        });
        
        html += `
                </div>
            </div>
            
            <script>
                function showPhenomenonTab(phenomenonName) {
                    // 모든 탭 버튼과 패널 비활성화
                    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
                    document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.remove('active'));
                    
                    // 선택된 탭 활성화
                    document.querySelector(\`[onclick="showPhenomenonTab('\${phenomenonName}')"]\`).classList.add('active');
                    document.getElementById(\`tab-\${phenomenonName}\`).classList.add('active');
                }
                
                function copyPhenomenonData(phenomenonName) {
                    const table = document.getElementById(\`phenomenon-table-\${phenomenonName}\`);
                    if (!table) return;
                    
                    const rows = table.querySelectorAll('tbody tr');
                    let copyText = '년도\t01월\t02월\t03월\t04월\t05월\t06월\t07월\t08월\t09월\t10월\t11월\t12월\\n';
                    
                    rows.forEach(row => {
                        const cells = row.querySelectorAll('td');
                        if (cells.length >= 14) {
                            // 지점 제외하고 년도부터 시작
                            const year = cells[1].textContent.trim();
                            const months = [];
                            for (let i = 2; i < 14; i++) {
                                const value = cells[i].textContent.trim();
                                months.push(value === '-' ? '' : value);
                            }
                            copyText += year + '\\t' + months.join('\\t') + '\\n';
                        }
                    });
                    
                    navigator.clipboard.writeText(copyText).then(() => {
                        alert('데이터가 클립보드에 복사되었습니다.');
                    }).catch(err => {
                        console.error('복사 실패:', err);
                        alert('복사에 실패했습니다.');
                    });
                }
                
                function exportPhenomenonDataToExcel() {
                    if (typeof window.phenomenonProcessedData === 'undefined') {
                        alert('데이터를 찾을 수 없습니다.');
                        return;
                    }
                    
                    const stations = window.phenomenonStations || [];
                    if (stations.length === 0) {
                        alert('관측소 정보를 찾을 수 없습니다.');
                        return;
                    }
                    
                    if (typeof ExcelExporter === 'undefined') {
                        alert('엑셀 내보내기 기능을 사용할 수 없습니다. 페이지를 새로고침해주세요.');
                        return;
                    }
                    
                    ExcelExporter.exportPhenomenonData(window.phenomenonProcessedData, stations);
                }
            </script>
        `;
        
        return html;
    }
}

// 전역 함수로 내보내기
window.PhenomenonCalculator = PhenomenonCalculator;
