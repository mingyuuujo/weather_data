// 공통 유틸리티 함수들
class SharedUtils {
    constructor() {
        // API 설정
        this.apiKey = 'AIzaSyAs5BuOlFTMYqvorqFnX7njAsRo4cY6QVY';
    }

    /** data_coverage_config.js 의 DATA_COVERAGE_END_YEAR (없으면 달력 연도) */
    static getDataCoverageEndYear() {
        if (typeof window !== 'undefined' && typeof window.DATA_COVERAGE_END_YEAR === 'number') {
            return window.DATA_COVERAGE_END_YEAR;
        }
        return new Date().getFullYear();
    }

    /** data_coverage_config.js 의 DATA_COVERAGE_END_MONTH (없으면 12) */
    static getDataCoverageEndMonth() {
        const m = typeof window !== 'undefined' ? window.DATA_COVERAGE_END_MONTH : null;
        if (typeof m === 'number' && m >= 1 && m <= 12) return m;
        return 12;
    }

    static stationHasCatalogEnd(station) {
        return station && station.end !== '' && station.end != null;
    }

    // 기상관측소만 필터링
    static filterWeatherStations(stations) {
        return stations.filter(station => station.category === '기상관측소');
    }

    // 년월 기반 기간 유효성 검사
    static validateYearMonthRange(station) {
        const sy = parseInt(station.customStartYear || station.str, 10);
        const sm = parseInt(station.customStartMonth || station.strMonth || 1, 10);
        const ey = parseInt(
            station.customEndYear
                || (SharedUtils.stationHasCatalogEnd(station) ? station.end : SharedUtils.getDataCoverageEndYear()),
            10
        );
        const em = station.customEndMonth != null && station.customEndMonth !== ''
            ? parseInt(station.customEndMonth, 10)
            : (SharedUtils.stationHasCatalogEnd(station)
                ? parseInt(station.endMonth || '12', 10)
                : SharedUtils.getDataCoverageEndMonth());
        if (isNaN(sy) || isNaN(sm) || isNaN(ey) || isNaN(em)) {
            throw new Error('년월이 올바르지 않습니다.');
        }
        if (sm < 1 || sm > 12 || em < 1 || em > 12) {
            throw new Error('월은 1~12 사이여야 합니다.');
        }
        if (sy > ey || (sy === ey && sm > em)) {
            throw new Error('시작일이 종료일보다 늦을 수 없습니다.');
        }
        return { startYear: sy, startMonth: sm, endYear: ey, endMonth: em };
    }

    // (year, month)가 관측소의 선택 기간에 포함되는지
    static isMonthInStationRange(station, year, month) {
        const sy = parseInt(station.customStartYear || station.str, 10);
        const sm = parseInt(station.customStartMonth || station.strMonth || 1, 10);
        const ey = parseInt(
            station.customEndYear
                || (SharedUtils.stationHasCatalogEnd(station) ? station.end : SharedUtils.getDataCoverageEndYear()),
            10
        );
        const em = station.customEndMonth != null && station.customEndMonth !== ''
            ? parseInt(station.customEndMonth, 10)
            : (SharedUtils.stationHasCatalogEnd(station)
                ? parseInt(station.endMonth || '12', 10)
                : SharedUtils.getDataCoverageEndMonth());
        if (year < sy || year > ey) return false;
        if (year === sy && month < sm) return false;
        if (year === ey && month > em) return false;
        return true;
    }

    // 관측소별 선택 기간 반환 (startYear, startMonth, endYear, endMonth)
    static getStationPeriod(station) {
        const sy = parseInt(station.customStartYear || station.str, 10);
        const sm = parseInt(station.customStartMonth || station.strMonth || 1, 10);
        const ey = parseInt(
            station.customEndYear
                || (SharedUtils.stationHasCatalogEnd(station) ? station.end : SharedUtils.getDataCoverageEndYear()),
            10
        );
        const em = station.customEndMonth != null && station.customEndMonth !== ''
            ? parseInt(station.customEndMonth, 10)
            : (SharedUtils.stationHasCatalogEnd(station)
                ? parseInt(station.endMonth || '12', 10)
                : SharedUtils.getDataCoverageEndMonth());
        return { startYear: sy, startMonth: sm, endYear: ey, endMonth: em };
    }

    // 년도 유효성 검사
    static validateYearRange(startYear, endYear) {
        const start = parseInt(startYear);
        const end = parseInt(endYear);
        
        if (isNaN(start) || isNaN(end)) {
            throw new Error('년도는 숫자여야 합니다.');
        }
        
        const cap = SharedUtils.getDataCoverageEndYear();
        if (start < 1900 || start > cap) {
            throw new Error('시작년도가 유효하지 않습니다.');
        }
        
        if (end < start) {
            throw new Error('종료년도는 시작년도보다 크거나 같아야 합니다.');
        }
        
        if (end > cap) {
            throw new Error(`종료년도는 자료 수록 종료 연도(${cap}년)를 초과할 수 없습니다.`);
        }
        
        return { start, end };
    }

    // 날짜 포맷팅
    static formatDate(date) {
        if (typeof date === 'string' && date.length === 8) {
            // yyyymmdd 형식
            const year = date.substring(0, 4);
            const month = date.substring(4, 6);
            const day = date.substring(6, 8);
            return `${year}-${month}-${day}`;
        }
        return date;
    }

    // 로딩 스피너 표시
    showLoadingSpinner(message = '데이터를 처리중입니다...') {
        const spinner = document.createElement('div');
        spinner.id = 'loading-spinner';
        spinner.innerHTML = `
            <div class="spinner-overlay">
                <div class="spinner">
                    <i class="fas fa-spinner fa-spin"></i>
                    <p>${message}</p>
                </div>
            </div>
        `;
        
        // 스타일 추가
        const style = document.createElement('style');
        style.id = 'loading-spinner-style';
        style.textContent = `
            .spinner-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.5);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 9999;
            }
            .spinner {
                background: white;
                padding: 30px;
                border-radius: 10px;
                text-align: center;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
            }
            .spinner i {
                font-size: 2rem;
                color: #007bff;
                margin-bottom: 15px;
            }
            .spinner p {
                margin: 0;
                font-size: 1.1rem;
                color: #333;
                font-weight: 500;
            }
        `;
        
        if (!document.getElementById('loading-spinner-style')) {
            document.head.appendChild(style);
        }
        
        document.body.appendChild(spinner);
    }

    // 로딩 스피너 숨기기
    hideLoadingSpinner() {
        const spinner = document.getElementById('loading-spinner');
        if (spinner) {
            spinner.remove();
        }
    }

    // 에러 메시지 표시
    showError(message) {
        alert('오류: ' + message);
        console.error(message);
    }

    // 성공 메시지 표시
    showSuccess(message) {
        console.log('성공: ' + message);
    }

    // API 호출 공통 함수
    async callWeatherAPI(url) {
        try {
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            
            if (!data.values || data.values.length === 0) {
                throw new Error('API에서 데이터를 찾을 수 없습니다.');
            }
            
            return data.values;
        } catch (error) {
            console.error('API 호출 중 오류 발생:', error);
            throw error;
        }
    }

    // 구글 스프레드시트에서 데이터 가져오기
    async fetchSpreadsheetData(spreadsheetId, sheetName = 'Sheet1') {
        const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${sheetName}?key=${this.apiKey}`;
        return await this.callWeatherAPI(url);
    }

    // 데이터 유효성 검사
    static validateData(data, requiredFields) {
        if (!data || !Array.isArray(data)) {
            throw new Error('데이터가 유효하지 않습니다.');
        }
        
        if (data.length === 0) {
            throw new Error('데이터가 비어있습니다.');
        }
        
        // 필수 필드 검사
        if (requiredFields) {
            const firstRow = data[0];
            for (const field of requiredFields) {
                if (!firstRow.includes(field)) {
                    throw new Error(`필수 필드 '${field}'가 없습니다.`);
                }
            }
        }
        
        return true;
    }

    // CSV 데이터를 객체 배열로 변환
    static csvToObjects(csvData, headers) {
        if (!csvData || csvData.length < 2) {
            return [];
        }
        
        const dataRows = csvData.slice(1); // 헤더 제거
        return dataRows.map(row => {
            const obj = {};
            headers.forEach((header, index) => {
                obj[header] = row[index] || '';
            });
            return obj;
        });
    }

    // 숫자 배열의 통계 계산
    static calculateStatistics(numbers) {
        if (!numbers || numbers.length === 0) {
            return {
                count: 0,
                sum: 0,
                mean: 0,
                min: 0,
                max: 0,
                stdDev: 0
            };
        }
        
        const validNumbers = numbers.filter(n => !isNaN(n) && n !== null && n !== '');
        
        if (validNumbers.length === 0) {
            return {
                count: 0,
                sum: 0,
                mean: 0,
                min: 0,
                max: 0,
                stdDev: 0
            };
        }
        
        const sum = validNumbers.reduce((a, b) => a + b, 0);
        const mean = sum / validNumbers.length;
        const min = Math.min(...validNumbers);
        const max = Math.max(...validNumbers);
        
        // 표준편차 계산
        const variance = validNumbers.reduce((acc, num) => acc + Math.pow(num - mean, 2), 0) / validNumbers.length;
        const stdDev = Math.sqrt(variance);
        
        return {
            count: validNumbers.length,
            sum: sum,
            mean: Math.round(mean * 100) / 100,
            min: min,
            max: max,
            stdDev: Math.round(stdDev * 100) / 100
        };
    }

    // 월별 데이터 집계
    static aggregateMonthlyData(data, dateField, valueField) {
        const monthlyData = {};
        
        // 월별 초기화
        for (let month = 1; month <= 12; month++) {
            monthlyData[month] = [];
        }
        
        data.forEach(item => {
            if (item[dateField] && item[valueField] !== null && item[valueField] !== '') {
                const dateStr = item[dateField].toString();
                if (dateStr.length >= 6) {
                    const month = parseInt(dateStr.substring(4, 6));
                    if (month >= 1 && month <= 12) {
                        const value = parseFloat(item[valueField]);
                        if (!isNaN(value)) {
                            monthlyData[month].push(value);
                        }
                    }
                }
            }
        });
        
        return monthlyData;
    }

    // 새창 열기
    static openResultWindow(title, content, width = 1200, height = 700) {
        const newWindow = window.open('', '_blank', `width=${width},height=${height}`);
        
        if (newWindow) {
            newWindow.document.write(`
                <!DOCTYPE html>
                <html lang="ko">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>${title}</title>
                    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
                    <script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>
                    <script>
                        ${SharedUtils.getExcelExporterScript()}
                    </script>
                    <style>
                        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 0; padding: 20px; background: #f5f5f5; }
                        .container { max-width: 1200px; margin: 0 auto; background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
                        h1 { color: #333; border-bottom: 2px solid #000000; padding-bottom: 10px; }
                        .spinner { text-align: center; padding: 20px; }
                        .spinner i { font-size: 2rem; color: #007bff; }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <h1><i class="fas fa-chart-bar"></i> ${title}</h1>
                        <div class="content">
                            ${content}
                        </div>
                    </div>
                </body>
                </html>
            `);
            newWindow.document.close();
        }
        
        return newWindow;
    }
    
    // ExcelExporter 클래스 스크립트를 문자열로 반환 (새 창에서 사용하기 위해)
    static getExcelExporterScript() {
        const coverageEndYear = SharedUtils.getDataCoverageEndYear();
        return `
            class ExcelExporter {
                static generateFileName(type, stations) {
                    const typeMap = {
                        'weather': '최신작업일수산정결과',
                        'phenomenon': '현상일수산정결과',
                        'basic': '기초자료산정결과'
                    };
                    
                    let stationName;
                    if (stations.length === 1) {
                        stationName = stations[0].name;
                    } else {
                        stationName = \`\${stations[0].name}외\${stations.length - 1}개\`;
                    }
                    
                    const years = stations.flatMap(s => [s.customStartYear || s.str, s.customEndYear || s.end || ${coverageEndYear}]);
                    const minYear = Math.min(...years);
                    const maxYear = Math.max(...years);
                    
                    const cleanName = stationName.replace(/[<>:"/\\\\|?*]/g, '');
                    
                    return \`\${typeMap[type]}-\${cleanName}-\${minYear}-\${maxYear}.xlsx\`;
                }
                
                static generateSheetName(type, tabName) {
                    const prefixMap = {
                        'weather': '최신작업일수',
                        'phenomenon': '현상일수',
                        'basic': '기초자료'
                    };
                    
                    const fullName = \`\${prefixMap[type]}-\${tabName}\`;
                    return fullName.length > 31 ? fullName.substring(0, 31) : fullName;
                }
                
                static convertDataToSheet(dataArray, headers) {
                    const sheetData = [headers];
                    
                    dataArray.forEach(row => {
                        const rowData = headers.map(header => {
                            if (header === '지점') return row.station || row.stationCode || '';
                            if (header === '년도') return row.year || '';
                            if (row.monthlyCounts) {
                                const monthNum = parseInt(header.replace('월', '').replace('0', ''));
                                return row.monthlyCounts[monthNum] || row.monthlyCounts[monthNum] === 0 ? row.monthlyCounts[monthNum] : '-';
                            }
                            return row[header] || '';
                        });
                        sheetData.push(rowData);
                    });
                    
                    return sheetData;
                }
                
                static exportWeatherData(processedData, stations) {
                    if (typeof XLSX === 'undefined') {
                        alert('엑셀 라이브러리를 로드할 수 없습니다. 페이지를 새로고침해주세요.');
                        return;
                    }
                    
                    const workbook = XLSX.utils.book_new();
                    const tabMap = {
                        'tempHigh': '최고기온',
                        'tempLow': '최저기온',
                        'rain': '강우',
                        'snowSea': '강설(해상)',
                        'snowLand': '강설(육상)',
                        'wind': '풍속',
                        'wave': '파랑',
                        'dust': '미세먼지',
                        'fog': '안개'
                    };
                    
                    Object.entries(tabMap).forEach(([key, tabName]) => {
                        if (processedData[key] && processedData[key].length > 0) {
                            const headers = ['지점', '년도', '01월', '02월', '03월', '04월', '05월', '06월', '07월', '08월', '09월', '10월', '11월', '12월'];
                            const sheetData = this.convertDataToSheet(processedData[key], headers);
                            const worksheet = XLSX.utils.aoa_to_sheet(sheetData);
                            const sheetName = this.generateSheetName('weather', tabName);
                            XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
                        }
                    });
                    
                    const fileName = this.generateFileName('weather', stations);
                    XLSX.writeFile(workbook, fileName);
                }
                
                static exportPhenomenonData(results, stations) {
                    if (typeof XLSX === 'undefined') {
                        alert('엑셀 라이브러리를 로드할 수 없습니다. 페이지를 새로고침해주세요.');
                        return;
                    }
                    
                    const workbook = XLSX.utils.book_new();
                    const headers = ['지점', '년도', '01월', '02월', '03월', '04월', '05월', '06월', '07월', '08월', '09월', '10월', '11월', '12월'];
                    
                    Object.entries(results.phenomenonData).forEach(([phenomenonName, data]) => {
                        const sheetData = [headers];
                        
                        data.results.forEach(stationResult => {
                            Object.keys(stationResult.yearData).forEach(year => {
                                const yearData = stationResult.yearData[year];
                                const rowData = [stationResult.stationCode, year];
                                
                                if (yearData && !yearData.error && yearData.monthlyCounts) {
                                    for (let month = 1; month <= 12; month++) {
                                        rowData.push(yearData.monthlyCounts[month] || 0);
                                    }
                                } else {
                                    for (let month = 1; month <= 12; month++) {
                                        rowData.push('-');
                                    }
                                }
                                
                                sheetData.push(rowData);
                            });
                        });
                        
                        const worksheet = XLSX.utils.aoa_to_sheet(sheetData);
                        const sheetName = this.generateSheetName('phenomenon', phenomenonName);
                        XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
                    });
                    
                    const fileName = this.generateFileName('phenomenon', stations);
                    XLSX.writeFile(workbook, fileName);
                }
                
                static exportBasicData(results, stations) {
                    if (typeof XLSX === 'undefined') {
                        alert('엑셀 라이브러리를 로드할 수 없습니다. 페이지를 새로고침해주세요.');
                        return;
                    }
                    
                    const workbook = XLSX.utils.book_new();
                    
                    Object.entries(results.basicDataResults).forEach(([dataType, data]) => {
                        const isWindData = dataType === '풍향별최대풍속' || 
                                          dataType === '최대풍속및풍향' || 
                                          dataType === '순간최대풍속및풍향';
                        
                        let headers, sheetData = [];
                        
                        if (dataType === '풍향별최대풍속') {
                            headers = ['지점', '년도', 'N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
                            sheetData = [headers];
                            
                            data.results.forEach(stationResult => {
                                Object.keys(stationResult.yearData).forEach(year => {
                                    const yearData = stationResult.yearData[year];
                                    const rowData = [stationResult.stationCode, year];
                                    
                                    if (yearData && !yearData.error && yearData.monthlyData) {
                                        const directionNames = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
                                        directionNames.forEach(dir => {
                                            let maxValue = 0;
                                            for (let month = 1; month <= 12; month++) {
                                                const monthData = yearData.monthlyData[month];
                                                if (monthData && monthData[dir] > maxValue) {
                                                    maxValue = monthData[dir];
                                                }
                                            }
                                            rowData.push(maxValue.toFixed(1));
                                        });
                                    } else {
                                        for (let i = 0; i < 16; i++) {
                                            rowData.push('-');
                                        }
                                    }
                                    
                                    sheetData.push(rowData);
                                });
                            });
                        } else if (isWindData) {
                            headers = ['지점', '년도', '구분', '01월', '02월', '03월', '04월', '05월', '06월', '07월', '08월', '09월', '10월', '11월', '12월'];
                            sheetData = [headers];
                            
                            data.results.forEach(stationResult => {
                                Object.keys(stationResult.yearData).forEach(year => {
                                    const yearData = stationResult.yearData[year];
                                    
                                    const speedRow = [stationResult.stationCode, year, '풍속'];
                                    const directionRow = ['', '', '풍향'];
                                    
                                    if (yearData && !yearData.error && yearData.monthlyData) {
                                        for (let month = 1; month <= 12; month++) {
                                            const monthData = yearData.monthlyData[month];
                                            if (monthData && monthData.windSpeed) {
                                                speedRow.push(monthData.windSpeed.max || 0);
                                                // 풍향은 mostFrequent 속성으로 접근
                                                const windDirection = monthData.windDirection 
                                                    ? (monthData.windDirection.mostFrequent || monthData.windDirection || '-')
                                                    : '-';
                                                directionRow.push(windDirection);
                                            } else {
                                                speedRow.push('-');
                                                directionRow.push('-');
                                            }
                                        }
                                    } else {
                                        for (let month = 1; month <= 12; month++) {
                                            speedRow.push('-');
                                            directionRow.push('-');
                                        }
                                    }
                                    
                                    sheetData.push(speedRow);
                                    sheetData.push(directionRow);
                                });
                            });
                        } else {
                            headers = ['지점', '년도', '01월', '02월', '03월', '04월', '05월', '06월', '07월', '08월', '09월', '10월', '11월', '12월'];
                            sheetData = [headers];
                            
                            data.results.forEach(stationResult => {
                                Object.keys(stationResult.yearData).forEach(year => {
                                    const yearData = stationResult.yearData[year];
                                    const rowData = [stationResult.stationCode, year];
                                    
                                    if (yearData && !yearData.error && yearData.monthlyData) {
                                        for (let month = 1; month <= 12; month++) {
                                            const monthData = yearData.monthlyData[month];
                                            if (monthData && monthData.value !== undefined) {
                                                rowData.push(monthData.value);
                                            } else {
                                                rowData.push('-');
                                            }
                                        }
                                    } else {
                                        for (let month = 1; month <= 12; month++) {
                                            rowData.push('-');
                                        }
                                    }
                                    
                                    sheetData.push(rowData);
                                });
                            });
                        }
                        
                        const worksheet = XLSX.utils.aoa_to_sheet(sheetData);
                        const sheetName = this.generateSheetName('basic', dataType);
                        XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
                    });
                    
                    const fileName = this.generateFileName('basic', stations);
                    XLSX.writeFile(workbook, fileName);
                }
            }
            window.ExcelExporter = ExcelExporter;
        `;
    }
}

// 전역 함수로 내보내기
window.SharedUtils = SharedUtils;

// 엑셀 내보내기 전용 클래스
class ExcelExporter {
    // 파일명 생성
    static generateFileName(type, stations) {
        const typeMap = {
            'weather': '최신작업일수산정결과',
            'phenomenon': '현상일수산정결과',
            'basic': '기초자료산정결과'
        };
        
        // 여러 지점인 경우 처리
        let stationName;
        if (stations.length === 1) {
            stationName = stations[0].name;
        } else {
            stationName = `${stations[0].name}외${stations.length - 1}개`;
        }
        
        // 년도 범위 계산
        const years = stations.flatMap(s => [s.customStartYear || s.str, s.customEndYear || s.end || SharedUtils.getDataCoverageEndYear()]);
        const minYear = Math.min(...years);
        const maxYear = Math.max(...years);
        
        // 파일명에서 특수문자 제거
        const cleanName = stationName.replace(/[<>:"/\\|?*]/g, '');
        
        return `${typeMap[type]}-${cleanName}-${minYear}-${maxYear}.xlsx`;
    }
    
    // 시트명 생성 (엑셀 시트명은 31자 제한)
    static generateSheetName(type, tabName) {
        const prefixMap = {
            'weather': '최신작업일수',
            'phenomenon': '현상일수',
            'basic': '기초자료'
        };
        
        const fullName = `${prefixMap[type]}-${tabName}`;
        // 엑셀 시트명은 최대 31자
        return fullName.length > 31 ? fullName.substring(0, 31) : fullName;
    }
    
    // 데이터 배열을 엑셀 시트 데이터로 변환
    static convertDataToSheet(dataArray, headers) {
        const sheetData = [headers];
        
        dataArray.forEach(row => {
            const rowData = headers.map(header => {
                if (header === '지점') return row.station || row.stationCode || '';
                if (header === '년도') return row.year || '';
                // 월별 데이터 처리
                if (row.monthlyCounts) {
                    const monthNum = parseInt(header.replace('월', '').replace('0', ''));
                    return row.monthlyCounts[monthNum] || row.monthlyCounts[monthNum] === 0 ? row.monthlyCounts[monthNum] : '-';
                }
                return row[header] || '';
            });
            sheetData.push(rowData);
        });
        
        return sheetData;
    }
    
    // 최신작업일수 데이터를 엑셀로 내보내기
    static exportWeatherData(processedData, stations) {
        if (typeof XLSX === 'undefined') {
            alert('엑셀 라이브러리를 로드할 수 없습니다. 페이지를 새로고침해주세요.');
            return;
        }
        
        const workbook = XLSX.utils.book_new();
        const tabMap = {
            'tempHigh': '최고기온',
            'tempLow': '최저기온',
            'rain': '강우',
            'snowSea': '강설(해상)',
            'snowLand': '강설(육상)',
            'wind': '풍속',
            'wave': '파랑',
            'dust': '미세먼지',
            'fog': '안개'
        };
        
        // 각 탭별로 시트 생성
        Object.entries(tabMap).forEach(([key, tabName]) => {
            if (processedData[key] && processedData[key].length > 0) {
                const headers = ['지점', '년도', '01월', '02월', '03월', '04월', '05월', '06월', '07월', '08월', '09월', '10월', '11월', '12월'];
                const sheetData = this.convertDataToSheet(processedData[key], headers);
                const worksheet = XLSX.utils.aoa_to_sheet(sheetData);
                const sheetName = this.generateSheetName('weather', tabName);
                XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
            }
        });
        
        // 파일 다운로드
        const fileName = this.generateFileName('weather', stations);
        XLSX.writeFile(workbook, fileName);
    }
    
    // 현상일수 데이터를 엑셀로 내보내기
    static exportPhenomenonData(results, stations) {
        if (typeof XLSX === 'undefined') {
            alert('엑셀 라이브러리를 로드할 수 없습니다. 페이지를 새로고침해주세요.');
            return;
        }
        
        const workbook = XLSX.utils.book_new();
        const headers = ['지점', '년도', '01월', '02월', '03월', '04월', '05월', '06월', '07월', '08월', '09월', '10월', '11월', '12월'];
        
        // 각 현상별로 시트 생성
        Object.entries(results.phenomenonData).forEach(([phenomenonName, data]) => {
            const sheetData = [headers];
            
            // 각 관측소별 결과 행 생성
            data.results.forEach(stationResult => {
                Object.keys(stationResult.yearData).forEach(year => {
                    const yearData = stationResult.yearData[year];
                    const rowData = [stationResult.stationCode, year];
                    
                    if (yearData && !yearData.error && yearData.monthlyCounts) {
                        for (let month = 1; month <= 12; month++) {
                            rowData.push(yearData.monthlyCounts[month] || 0);
                        }
                    } else {
                        for (let month = 1; month <= 12; month++) {
                            rowData.push('-');
                        }
                    }
                    
                    sheetData.push(rowData);
                });
            });
            
            const worksheet = XLSX.utils.aoa_to_sheet(sheetData);
            const sheetName = this.generateSheetName('phenomenon', phenomenonName);
            XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
        });
        
        // 파일 다운로드
        const fileName = this.generateFileName('phenomenon', stations);
        XLSX.writeFile(workbook, fileName);
    }
    
    // 기초자료 데이터를 엑셀로 내보내기
    static exportBasicData(results, stations) {
        if (typeof XLSX === 'undefined') {
            alert('엑셀 라이브러리를 로드할 수 없습니다. 페이지를 새로고침해주세요.');
            return;
        }
        
        const workbook = XLSX.utils.book_new();
        
        // 각 기초자료별로 시트 생성
        Object.entries(results.basicDataResults).forEach(([dataType, data]) => {
            const isWindData = dataType === '풍향별최대풍속' || 
                              dataType === '최대풍속및풍향' || 
                              dataType === '순간최대풍속및풍향';
            
            let headers, sheetData = [];
            
            if (dataType === '풍향별최대풍속') {
                // 풍향별 최대풍속인 경우
                headers = ['지점', '년도', 'N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
                sheetData = [headers];
                
                data.results.forEach(stationResult => {
                    Object.keys(stationResult.yearData).forEach(year => {
                        const yearData = stationResult.yearData[year];
                        const rowData = [stationResult.stationCode, year];
                        
                        if (yearData && !yearData.error && yearData.monthlyData) {
                            const directionNames = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
                            directionNames.forEach(dir => {
                                let maxValue = 0;
                                for (let month = 1; month <= 12; month++) {
                                    const monthData = yearData.monthlyData[month];
                                    if (monthData && monthData[dir] > maxValue) {
                                        maxValue = monthData[dir];
                                    }
                                }
                                rowData.push(maxValue.toFixed(1));
                            });
                        } else {
                            for (let i = 0; i < 16; i++) {
                                rowData.push('-');
                            }
                        }
                        
                        sheetData.push(rowData);
                    });
                });
            } else if (isWindData) {
                // 최대풍속및풍향, 순간최대풍속및풍향인 경우
                headers = ['지점', '년도', '구분', '01월', '02월', '03월', '04월', '05월', '06월', '07월', '08월', '09월', '10월', '11월', '12월'];
                sheetData = [headers];
                
                data.results.forEach(stationResult => {
                    Object.keys(stationResult.yearData).forEach(year => {
                        const yearData = stationResult.yearData[year];
                        
                        // 풍속 행
                        const speedRow = [stationResult.stationCode, year, '풍속'];
                        // 풍향 행
                        const directionRow = ['', '', '풍향'];
                        
                        if (yearData && !yearData.error && yearData.monthlyData) {
                            for (let month = 1; month <= 12; month++) {
                                const monthData = yearData.monthlyData[month];
                                if (monthData && monthData.windSpeed) {
                                    speedRow.push(monthData.windSpeed.max || 0);
                                    directionRow.push(monthData.windDirection || '-');
                                } else {
                                    speedRow.push('-');
                                    directionRow.push('-');
                                }
                            }
                        } else {
                            for (let month = 1; month <= 12; month++) {
                                speedRow.push('-');
                                directionRow.push('-');
                            }
                        }
                        
                        sheetData.push(speedRow);
                        sheetData.push(directionRow);
                    });
                });
            } else {
                // 일반 기초자료인 경우
                headers = ['지점', '년도', '01월', '02월', '03월', '04월', '05월', '06월', '07월', '08월', '09월', '10월', '11월', '12월'];
                sheetData = [headers];
                
                data.results.forEach(stationResult => {
                    Object.keys(stationResult.yearData).forEach(year => {
                        const yearData = stationResult.yearData[year];
                        const rowData = [stationResult.stationCode, year];
                        
                        if (yearData && !yearData.error && yearData.monthlyData) {
                            for (let month = 1; month <= 12; month++) {
                                const monthData = yearData.monthlyData[month];
                                if (monthData && monthData.value !== undefined) {
                                    rowData.push(monthData.value);
                                } else {
                                    rowData.push('-');
                                }
                            }
                        } else {
                            for (let month = 1; month <= 12; month++) {
                                rowData.push('-');
                            }
                        }
                        
                        sheetData.push(rowData);
                    });
                });
            }
            
            const worksheet = XLSX.utils.aoa_to_sheet(sheetData);
            const sheetName = this.generateSheetName('basic', dataType);
            XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
        });
        
        // 파일 다운로드
        const fileName = this.generateFileName('basic', stations);
        XLSX.writeFile(workbook, fileName);
    }
}

// 전역 함수로 내보내기
window.ExcelExporter = ExcelExporter;
