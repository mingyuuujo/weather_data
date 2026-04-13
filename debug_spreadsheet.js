// 스프레드시트 디버깅 테스트 파일
class SpreadsheetDebugger {
    constructor() {
        this.utils = new SharedUtils();
        this.basicDataSpreadsheetId = '1FrfSi53h-OQl6bAlHUoPNy6UXX1LHUevfbQoWi9EDbA';
    }

    // 스프레드시트 구조 분석
    async analyzeSpreadsheetStructure() {
        try {
            console.log('🔍 스프레드시트 구조 분석 시작...');
            
            // 스프레드시트 데이터 가져오기
            const yearData = await this.utils.fetchSpreadsheetData(
                this.basicDataSpreadsheetId, 'Sheet1'
            );
            
            if (!yearData || yearData.length < 2) {
                console.error('❌ 스프레드시트 데이터를 가져올 수 없습니다.');
                return;
            }
            
            console.log('✅ 스프레드시트 데이터 가져오기 성공');
            console.log(`📊 전체 데이터 행 수: ${yearData.length}`);
            
            // 헤더 제거 (첫 번째 행)
            const dataRows = yearData.slice(1);
            console.log(`📊 실제 데이터 행 수: ${dataRows.length}`);
            
            // 1. 전체 데이터 구조 분석
            this.analyzeDataStructure(dataRows);
            
            // 2. 지점코드 분석
            this.analyzeStationCodes(dataRows);
            
            // 3. 날짜 형식 분석
            this.analyzeDateFormats(dataRows);
            
            // 4. 특정 지점 데이터 분석
            this.analyzeSpecificStation(dataRows, '203'); // 이천
            this.analyzeSpecificStation(dataRows, '112'); // 인천
            
            // 5. 년도별 데이터 분석
            this.analyzeYearData(dataRows, 2016);
            this.analyzeYearData(dataRows, 2017);
            
        } catch (error) {
            console.error('❌ 스프레드시트 분석 중 오류 발생:', error);
        }
    }

    // 전체 데이터 구조 분석
    analyzeDataStructure(dataRows) {
        console.log('\n📋 === 전체 데이터 구조 분석 ===');
        
        // 첫 5개 행의 데이터 구조 확인
        console.log('🔍 첫 5개 행의 데이터 구조:');
        for (let i = 0; i < Math.min(5, dataRows.length); i++) {
            const row = dataRows[i];
            console.log(`행 ${i + 1}:`, {
                length: row.length,
                first5Columns: row.slice(0, 5),
                last5Columns: row.slice(-5)
            });
        }
        
        // 컬럼 수 분포 분석
        const columnCounts = {};
        dataRows.forEach(row => {
            const length = row.length;
            columnCounts[length] = (columnCounts[length] || 0) + 1;
        });
        
        console.log('📊 컬럼 수 분포:', columnCounts);
    }

    // 지점코드 분석
    analyzeStationCodes(dataRows) {
        console.log('\n🏢 === 지점코드 분석 ===');
        
        // A행(인덱스 0)의 지점코드들 수집
        const stationCodes = new Set();
        dataRows.forEach(row => {
            if (row.length > 0 && row[0]) {
                stationCodes.add(row[0]);
            }
        });
        
        console.log('📊 발견된 지점코드들:', Array.from(stationCodes).slice(0, 20));
        console.log(`📊 총 지점 수: ${stationCodes.size}`);
        
        // 특정 지점코드 검색
        const targetStations = ['203', '112', '247'];
        targetStations.forEach(station => {
            const found = Array.from(stationCodes).filter(code => 
                code.toString().includes(station)
            );
            console.log(`🔍 지점 ${station} 검색 결과:`, found);
        });
    }

    // 날짜 형식 분석
    analyzeDateFormats(dataRows) {
        console.log('\n📅 === 날짜 형식 분석 ===');
        
        // C행(인덱스 2)의 날짜 형식들 수집
        const dateFormats = new Set();
        const dateSamples = [];
        
        dataRows.forEach(row => {
            if (row.length > 2 && row[2]) {
                const dateStr = row[2].toString();
                dateFormats.add(dateStr);
                if (dateSamples.length < 10) {
                    dateSamples.push(dateStr);
                }
            }
        });
        
        console.log('📊 날짜 형식 샘플:', dateSamples);
        console.log(`📊 총 날짜 형식 수: ${dateFormats.size}`);
        
        // 년도별 분포 분석
        const yearDistribution = {};
        dataRows.forEach(row => {
            if (row.length > 2 && row[2]) {
                const dateStr = row[2].toString();
                let year = null;
                
                if (dateStr.includes('월-')) {
                    const parts = dateStr.split('월-');
                    if (parts.length === 2) {
                        const yearPart = parts[1];
                        const yearNum = parseInt(yearPart);
                        
                        if (yearNum >= 95 && yearNum <= 99) {
                            year = 1900 + yearNum;
                        } else if (yearNum >= 0 && yearNum <= 94) {
                            year = 2000 + yearNum;
                        }
                    }
                } else if (dateStr.includes('.')) {
                    year = parseInt(dateStr.split('.')[0]);
                } else if (dateStr.includes('-')) {
                    year = parseInt(dateStr.split('-')[0]);
                } else if (dateStr.includes('/')) {
                    year = parseInt(dateStr.split('/')[0]);
                }
                
                if (year && year >= 1990 && year <= 2030) {
                    yearDistribution[year] = (yearDistribution[year] || 0) + 1;
                }
            }
        });
        
        console.log('📊 년도별 데이터 분포:', yearDistribution);
    }

    // 특정 지점 데이터 분석
    analyzeSpecificStation(dataRows, stationCode) {
        console.log(`\n🏢 === 지점 ${stationCode} 데이터 분석 ===`);
        
        // 지점코드로 필터링 (여러 형태 시도)
        const stationData = dataRows.filter(row => {
            if (row.length < 40) return false;
            
            const stationCodeInRow = row[0];
            return stationCodeInRow.toString() === stationCode ||
                   stationCodeInRow.toString().includes(stationCode) ||
                   stationCodeInRow === parseInt(stationCode);
        });
        
        console.log(`📊 지점 ${stationCode} 데이터 행 수: ${stationData.length}`);
        
        if (stationData.length > 0) {
            console.log('🔍 첫 3개 행 샘플:');
            stationData.slice(0, 3).forEach((row, index) => {
                console.log(`  행 ${index + 1}:`, {
                    stationCode: row[0],
                    date: row[2],
                    first10Columns: row.slice(0, 10)
                });
            });
            
            // 년도별 분포
            const yearDistribution = {};
            stationData.forEach(row => {
                if (row[2]) {
                    const dateStr = row[2].toString();
                    let year = null;
                    
                    if (dateStr.includes('.')) {
                        year = parseInt(dateStr.split('.')[0]);
                    } else if (dateStr.includes('-')) {
                        year = parseInt(dateStr.split('-')[0]);
                    } else if (dateStr.includes('/')) {
                        year = parseInt(dateStr.split('/')[0]);
                    }
                    
                    if (year && year >= 1990 && year <= 2030) {
                        yearDistribution[year] = (yearDistribution[year] || 0) + 1;
                    }
                }
            });
            
            console.log(`📊 지점 ${stationCode} 년도별 분포:`, yearDistribution);
        } else {
            console.log(`❌ 지점 ${stationCode} 데이터를 찾을 수 없습니다.`);
        }
    }

    // 특정 년도 데이터 분석
    analyzeYearData(dataRows, targetYear) {
        console.log(`\n📅 === ${targetYear}년 데이터 분석 ===`);
        
        const yearData = dataRows.filter(row => {
            if (row.length < 3 || !row[2]) return false;
            
            const dateStr = row[2].toString();
            let year = null;
            
            if (dateStr.includes('월-')) {
                const parts = dateStr.split('월-');
                if (parts.length === 2) {
                    const yearPart = parts[1];
                    const yearNum = parseInt(yearPart);
                    
                    // 95, 96, 97, 98, 99는 1995, 1996, 1997, 1998, 1999
                    // 00, 01, 02, ..., 99는 2000, 2001, 2002, ..., 2099
                    if (yearNum >= 95 && yearNum <= 99) {
                        year = 1900 + yearNum;
                    } else if (yearNum >= 0 && yearNum <= 94) {
                        year = 2000 + yearNum;
                    }
                }
            } else if (dateStr.includes('.')) {
                year = parseInt(dateStr.split('.')[0]);
            } else if (dateStr.includes('-')) {
                year = parseInt(dateStr.split('-')[0]);
            } else if (dateStr.includes('/')) {
                year = parseInt(dateStr.split('/')[0]);
            }
            
            return year === targetYear;
        });
        
        console.log(`📊 ${targetYear}년 데이터 행 수: ${yearData.length}`);
        
        if (yearData.length > 0) {
            // 지점별 분포
            const stationDistribution = {};
            yearData.forEach(row => {
                const station = row[0];
                stationDistribution[station] = (stationDistribution[station] || 0) + 1;
            });
            
            console.log(`📊 ${targetYear}년 지점별 분포:`, stationDistribution);
            
            // 특정 지점의 해당 년도 데이터
            const targetStations = ['203', '112', '247'];
            targetStations.forEach(station => {
                const stationYearData = yearData.filter(row => 
                    row[0].toString().includes(station)
                );
                console.log(`🔍 지점 ${station}의 ${targetYear}년 데이터: ${stationYearData.length}개`);
            });
        } else {
            console.log(`❌ ${targetYear}년 데이터를 찾을 수 없습니다.`);
        }
    }

    // 실제 필터링 과정 시뮬레이션
    async simulateFilteringProcess(stationCode, year) {
        console.log(`\n🔍 === 필터링 과정 시뮬레이션: 지점 ${stationCode}, ${year}년 ===`);
        
        try {
            const yearData = await this.utils.fetchSpreadsheetData(
                this.basicDataSpreadsheetId, 'Sheet1'
            );
            
            if (!yearData || yearData.length < 2) {
                console.error('❌ 스프레드시트 데이터를 가져올 수 없습니다.');
                return;
            }
            
            const dataRows = yearData.slice(1);
            console.log(`📊 전체 데이터 행 수: ${dataRows.length}`);
            
            // 1단계: 지점코드로 필터링
            const stationData = dataRows.filter(row => {
                if (row.length < 40) return false;
                return row[0] === stationCode.toString();
            });
            
            console.log(`📊 1단계 - 지점코드 필터링 후: ${stationData.length}개 행`);
            
            if (stationData.length === 0) {
                console.log('❌ 1단계 실패: 지점코드로 필터링된 데이터가 없습니다.');
                
                // 대안 검색
                const alternativeStationData = dataRows.filter(row => {
                    if (row.length < 40) return false;
                    const stationCodeInRow = row[0];
                    return stationCodeInRow.toString().includes(stationCode) ||
                           stationCodeInRow === parseInt(stationCode);
                });
                
                console.log(`🔍 대안 검색 결과: ${alternativeStationData.length}개 행`);
                if (alternativeStationData.length > 0) {
                    console.log('🔍 대안 검색 샘플:', alternativeStationData.slice(0, 3).map(row => ({
                        stationCode: row[0],
                        date: row[2]
                    })));
                }
                return;
            }
            
            // 2단계: 년도로 필터링
            const yearFilteredData = stationData.filter(row => {
                const dateStr = row[2];
                if (!dateStr) return false;
                
                let yearFromDate = null;
                if (dateStr.includes('월-')) {
                    const parts = dateStr.split('월-');
                    if (parts.length === 2) {
                        const yearPart = parts[1];
                        const yearNum = parseInt(yearPart);
                        
                        if (yearNum >= 95 && yearNum <= 99) {
                            yearFromDate = 1900 + yearNum;
                        } else if (yearNum >= 0 && yearNum <= 94) {
                            yearFromDate = 2000 + yearNum;
                        }
                    }
                } else if (dateStr.includes('.')) {
                    yearFromDate = parseInt(dateStr.split('.')[0]);
                }
                return yearFromDate === year;
            });
            
            console.log(`📊 2단계 - 년도 필터링 후: ${yearFilteredData.length}개 행`);
            
            if (yearFilteredData.length === 0) {
                console.log('❌ 2단계 실패: 년도로 필터링된 데이터가 없습니다.');
                
                // 날짜 형식 분석
                console.log('🔍 날짜 형식 분석:');
                stationData.slice(0, 5).forEach((row, index) => {
                    console.log(`  행 ${index + 1}: ${row[2]} (타입: ${typeof row[2]})`);
                });
                return;
            }
            
            console.log('✅ 필터링 성공!');
            console.log('🔍 결과 샘플:', yearFilteredData.slice(0, 3).map(row => ({
                stationCode: row[0],
                date: row[2],
                first10Columns: row.slice(0, 10)
            })));
            
        } catch (error) {
            console.error('❌ 필터링 시뮬레이션 중 오류:', error);
        }
    }
}

// 전역 함수로 내보내기
window.SpreadsheetDebugger = SpreadsheetDebugger;

// 자동 실행 함수
async function runSpreadsheetDebug() {
    const debuggerInstance = new SpreadsheetDebugger();
    
    console.log('🚀 스프레드시트 디버깅 시작...');
    
    // 전체 구조 분석
    await debuggerInstance.analyzeSpreadsheetStructure();
    
    // 특정 케이스 시뮬레이션
    await debuggerInstance.simulateFilteringProcess('203', 2016); // 이천 2016년
    await debuggerInstance.simulateFilteringProcess('112', 2017); // 인천 2017년
    
    console.log('✅ 스프레드시트 디버깅 완료!');
}

// 디버깅 실행
// runSpreadsheetDebug();

// 디버깅 버튼 이벤트 리스너
document.addEventListener('DOMContentLoaded', function() {
    console.log('🔧 디버깅 이벤트 리스너 초기화 중...');
    
    // 버튼 요소 확인
    const debugSpreadsheetBtn = document.getElementById('debug-spreadsheet-btn');
    const debugFilteringBtn = document.getElementById('debug-filtering-btn');
    
    console.log('🔍 버튼 요소 확인:', {
        spreadsheetBtn: debugSpreadsheetBtn,
        filteringBtn: debugFilteringBtn
    });
    
    if (debugSpreadsheetBtn) {
        console.log('✅ 스프레드시트 분석 버튼 이벤트 리스너 등록');
        debugSpreadsheetBtn.addEventListener('click', async function() {
            console.log('🔍 스프레드시트 구조 분석 시작...');
            try {
                const debuggerInstance = new SpreadsheetDebugger();
                await debuggerInstance.analyzeSpreadsheetStructure();
            } catch (error) {
                console.error('❌ 스프레드시트 분석 중 오류:', error);
            }
        });
    } else {
        console.error('❌ 스프레드시트 분석 버튼을 찾을 수 없습니다.');
    }
    
    if (debugFilteringBtn) {
        console.log('✅ 필터링 시뮬레이션 버튼 이벤트 리스너 등록');
        debugFilteringBtn.addEventListener('click', async function() {
            console.log('🔍 필터링 과정 시뮬레이션 시작...');
            try {
                const debuggerInstance = new SpreadsheetDebugger();
                
                // 이천(203) 2016년 시뮬레이션
                await debuggerInstance.simulateFilteringProcess('203', 2016);
                
                // 인천(112) 2017년 시뮬레이션
                await debuggerInstance.simulateFilteringProcess('112', 2017);
            } catch (error) {
                console.error('❌ 필터링 시뮬레이션 중 오류:', error);
            }
        });
    } else {
        console.error('❌ 필터링 시뮬레이션 버튼을 찾을 수 없습니다.');
    }
    
    // SharedUtils 클래스 확인
    if (typeof SharedUtils === 'undefined') {
        console.error('❌ SharedUtils 클래스가 로드되지 않았습니다.');
    } else {
        console.log('✅ SharedUtils 클래스 로드 확인');
    }
    
    // 간단한 테스트 함수 추가
    window.testDebugButtons = function() {
        console.log('🧪 디버깅 버튼 테스트 시작...');
        console.log('버튼 1:', document.getElementById('debug-spreadsheet-btn'));
        console.log('버튼 2:', document.getElementById('debug-filtering-btn'));
        console.log('SharedUtils:', typeof SharedUtils);
        console.log('SpreadsheetDebugger:', typeof SpreadsheetDebugger);
    };
    
    // 3초 후 자동 테스트
    setTimeout(() => {
        console.log('⏰ 3초 후 자동 테스트 실행...');
        window.testDebugButtons();
    }, 3000);
});
