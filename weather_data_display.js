// 모든 기상 데이터 표시 전용 클래스
class WeatherDataDisplay {
    constructor() {
        // 각 데이터 타입별 임계값
        this.waveThreshold = 0.8;
        this.dustThreshold = 150;
        this.tempHighThreshold = 30;
        this.tempLowThreshold = -5;
        this.rainThreshold = 10;
        this.snowSeaThreshold = 1;
        this.snowLandThreshold = 1;
        this.windThreshold = 10;
        this.fogThreshold = 1;
    }

    // 파고 데이터 표시 (기존 로직 유지)
    displayWaveData(processedData, waveThreshold = 0.8, selectedStations = []) {
        this.waveThreshold = waveThreshold;
        console.log('파고 데이터 표시 시작:', processedData);
        this.displayData('wave', processedData, waveThreshold, '파고부이관측소', '최고유의파고', selectedStations);
    }

    // 미세먼지 데이터 표시
    displayDustData(processedData, dustThreshold = 150, selectedStations = []) {
        this.dustThreshold = dustThreshold;
        console.log('미세먼지 데이터 표시 시작:', processedData);
        this.displayData('dust', processedData, dustThreshold, '황사관측소', '미세먼지농도', selectedStations);
    }

    // 최고기온 데이터 표시
    displayTempHighData(processedData, tempHighThreshold = 30) {
        this.tempHighThreshold = tempHighThreshold;
        console.log('최고기온 데이터 표시 시작:', processedData);
        this.displayData('temp-high', processedData, tempHighThreshold, '기상관측소', '최고기온');
    }

    // 최저기온 데이터 표시
    displayTempLowData(processedData, tempLowThreshold = -5) {
        this.tempLowThreshold = tempLowThreshold;
        console.log('최저기온 데이터 표시 시작:', processedData);
        this.displayData('temp-low', processedData, tempLowThreshold, '기상관측소', '최저기온');
    }

    // 강우 데이터 표시
    displayRainData(processedData, rainThreshold = 10) {
        this.rainThreshold = rainThreshold;
        console.log('강우 데이터 표시 시작:', processedData);
        this.displayData('rain', processedData, rainThreshold, '기상관측소', '강우량');
    }

    // 강설(해상) 데이터 표시
    displaySnowSeaData(processedData, snowSeaThreshold = 1) {
        this.snowSeaThreshold = snowSeaThreshold;
        console.log('강설(해상) 데이터 표시 시작:', processedData);
        this.displayData('snow-sea', processedData, snowSeaThreshold, '기상관측소', '강설량');
    }

    // 강설(육상) 데이터 표시
    displaySnowLandData(processedData, snowLandThreshold = 1) {
        this.snowLandThreshold = snowLandThreshold;
        console.log('강설(육상) 데이터 표시 시작:', processedData);
        this.displayData('snow-land', processedData, snowLandThreshold, '기상관측소', '강설량');
    }

    // 풍속 데이터 표시
    displayWindData(processedData, windThreshold = 10) {
        this.windThreshold = windThreshold;
        console.log('풍속 데이터 표시 시작:', processedData);
        this.displayData('wind', processedData, windThreshold, '기상관측소', '풍속');
    }

    // 안개 데이터 표시
    displayFogData(processedData, fogThreshold = 1) {
        this.fogThreshold = fogThreshold;
        console.log('안개 데이터 표시 시작:', processedData);
        this.displayData('fog', processedData, fogThreshold, '기상관측소', '시정거리');
    }

    // 기상관측소 데이터 표시
    displayWeatherData(processedData, selectedStations = []) {
        console.log('기상관측소 데이터 표시 시작:', processedData);
        
        // 새 창 열기
        const newWindow = window.open('', '_blank', 'width=1200,height=700');
        
        // 원본 데이터와 관측소 정보를 전역 변수에 저장 (엑셀 다운로드용)
        if (newWindow) {
            newWindow.weatherProcessedData = processedData;
            newWindow.weatherStations = selectedStations;
        }
        
        // 기상관측소 탭 구조의 HTML 콘텐츠 생성
        const htmlContent = this.generateWeatherTabbedHTML(processedData, selectedStations);
        
        newWindow.document.write(htmlContent);
        newWindow.document.close();
        
        console.log('기상관측소 탭 구조 결과 창이 열렸습니다.');
    }

    // 통합 데이터 표시 (파고 + 미세먼지)
    displayAllData(allProcessedData, selectedStations = []) {
        console.log('통합 데이터 표시 시작:', allProcessedData);
        
        // 새 창 열기
        const newWindow = window.open('', '_blank', 'width=1200,height=700');
        
        // 원본 데이터와 관측소 정보를 전역 변수에 저장 (엑셀 다운로드용)
        if (newWindow) {
            newWindow.weatherProcessedData = allProcessedData;
            newWindow.weatherStations = selectedStations;
        }
        
        // 통합 탭 구조의 HTML 콘텐츠 생성
        const htmlContent = this.generateAllDataTabbedHTML(allProcessedData);
        
        newWindow.document.write(htmlContent);
        newWindow.document.close();
        
        console.log('통합 탭 구조 결과 창이 열렸습니다.');
    }

    // 전체 통합 데이터 표시 (파고 + 미세먼지 + 기상관측소)
    displayAllWeatherData(allProcessedData, selectedStations = []) {
        console.log('전체 통합 데이터 표시 시작:', allProcessedData);
        
        // 새 창 열기
        const newWindow = window.open('', '_blank', 'width=1200,height=700');
        
        // 원본 데이터와 관측소 정보를 전역 변수에 저장 (엑셀 다운로드용)
        if (newWindow) {
            newWindow.weatherProcessedData = allProcessedData;
            newWindow.weatherStations = selectedStations;
        }
        
        // 전체 통합 탭 구조의 HTML 콘텐츠 생성
        const htmlContent = this.generateAllWeatherTabbedHTML(allProcessedData, selectedStations);
        
        newWindow.document.write(htmlContent);
        newWindow.document.close();
        
        console.log('전체 통합 탭 구조 결과 창이 열렸습니다.');
    }

    // 공통 데이터 표시 메서드
    displayData(dataType, processedData, threshold, stationType, dataName, selectedStations = []) {
        // 새 창 열기
        const newWindow = window.open('', '_blank', 'width=1200,height=700');
        
        // 원본 데이터와 관측소 정보를 전역 변수에 저장 (엑셀 다운로드용)
        if (newWindow) {
            // 단일 데이터 타입의 경우 processedData를 객체로 래핑
            const wrappedData = {};
            wrappedData[dataType] = processedData;
            newWindow.weatherProcessedData = wrappedData;
            newWindow.weatherStations = selectedStations;
        }
        
        // 탭 구조의 HTML 콘텐츠 생성
        const htmlContent = this.generateTabbedResultHTML(processedData, dataType, threshold, stationType, dataName);
        
        newWindow.document.write(htmlContent);
        newWindow.document.close();
        
        
        console.log('탭 구조 결과 창이 열렸습니다.');
    }

    // 기상관측소 탭 구조 HTML 생성
    generateWeatherTabbedHTML(processedData, selectedStations = []) {
        // 첫 번째 사용 가능한 데이터 타입을 기본 활성 탭으로 설정
        let defaultActiveTab = 'temp-high';
        if (processedData.tempHigh && processedData.tempHigh.length > 0) defaultActiveTab = 'temp-high';
        else if (processedData.tempLow && processedData.tempLow.length > 0) defaultActiveTab = 'temp-low';
        else if (processedData.rain && processedData.rain.length > 0) defaultActiveTab = 'rain';
        else if (processedData.snowSea && processedData.snowSea.length > 0) defaultActiveTab = 'snow-sea';
        else if (processedData.snowLand && processedData.snowLand.length > 0) defaultActiveTab = 'snow-land';
        else if (processedData.wind && processedData.wind.length > 0) defaultActiveTab = 'wind';
        else if (processedData.fog && processedData.fog.length > 0) defaultActiveTab = 'fog';
        
        return `
        <!DOCTYPE html>
        <html lang="ko">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>기상자료 데이터 추출 결과</title>
            <link rel="stylesheet" href="styles.css">
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
            <script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>
            <script>
                ${SharedUtils.getExcelExporterScript()}
            </script>
            <style>
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    margin: 0;
                    padding: 20px;
                    background-color: #f5f5f5;
                    background:  #f5f5f5; 
                    
                }
                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    background: white;
                    border-radius: 10px;
                    box-shadow: 0 4px 15px rgba(0,0,0,0.1);
                    overflow: hidden;
                    margin-top: 20px;
                    padding: 20px;
                }
                .header {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    display: none;
                    padding: 20px;
                    margin: 20px 0 20px 0;
                    border-radius: 8px;
                    text-align: left;
                }
                .header h1 {
                    margin: 0;
                    font-size: 1.8rem;
                    color: #ffffff;
                }
                .tab-container {
                    background: #ffffff;
                    border-bottom: 1px solid #dee2e6;
                    margin-top:20px;
                }
                .tab-buttons {
                    display: flex;
                    gap: 8px;
                    flex-wrap: wrap;
                    background: #ffffff;
                }
                .tab-btn {
                    background: #f8f9fa;
                    border: none;
                    cursor: pointer;
                    font-size: 0.9rem;
                    font-weight: 600;
                    color: #666;
                    border-bottom: 3px solid transparent;
                    transition: all 0.2s ease;
                    flex: 0 0 auto;
                    padding: 14px 18px;
                    min-width: 90px;

                }
                .tab-btn:hover {
                    background: #e9ecef;
                    color: #333;
                }
                .tab-btn:disabled {
                    background: #e0e0e0;
                    cursor: not-allowed;
                    color: #9ea7b3;
                }
                .tab-btn.active {
                    background: #000000;
                    color: #fff;
                    border-bottom-color: #313131;
                }
                .content-area {
                    min-height: 400px;
                }
                .tab-content {
                    display: none;
                }
                .tab-content.active {
                    display: block;
                }
                .results-table-container {
                    overflow-x: auto;

                }
                .results-table {
                    width: 100%;
                    border-collapse: collapse;
                    background: white;
                    font-size: 0.9rem;
                }
                .results-table th {
                    background: #f8f9fa;
                    color: #495057;
                    font-weight: 600;
                    padding: 12px 8px;
                    text-align: center;
                    border: 1px solid #dee2e6;
                    position: sticky;
                    top: 0;
                    z-index: 10;
                }
                .results-table td {
                    padding: 8px;
                    text-align: center;
                    border: 1px solid #dee2e6;
                    background: white;
                }
                .results-table tr:nth-child(even) td {
                    background: #f8f9fa;
                }
                .results-table tr:hover td {
                    background: #e3f2fd;
                }
                .station-cell {
                    background-color:rgb(255, 255, 255) !important;
                    
                }
                .year-cell {
                    background-color:rgb(240, 240, 240) !important;
                    
                }
                .info {
                    background: #f8f9fa;
                    padding: 15px 20px;
                    display: none;
                    border-left: 4px solid #2196f3;
                    margin: 20px 0 20px 0;
                    border-radius: 5px;
                }
                .summary {
                    background: #e8f5e8;
                    padding: 15px 20px;
                    margin: 20px;
                    border-radius: 5px;
                    display: none;
                    border-left: 4px solid #4caf50;
                }
                .no-data {
                    text-align: center;
                    color: #666;
                    font-style: italic;
                    padding: 40px;
                }

                .h1-title {
                    color: #333;
                    border-bottom: 2px solid rgb(0, 0, 0);
                    padding-bottom: 10px;
                }

                .detailed-results {
                    background: #fff;
                    border: 1px solid #e0e0e0;
                    margin-top: 20px;
                    border-radius: 8px;
                    padding: 20px;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                }
                
                .detailed-results-copy-btn {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 10px;
                }


            </style>
        </head>
        <body>
            <div class="container">
                <h1 class="h1-title">
                <i class="fas fa-chart-bar"></i> 최신작업일수산정 결과
                </h1>
                ${selectedStations && selectedStations.length > 0 && typeof formatStationPeriod === 'function' ? `
                <div class="station-period-info" style="background:#f8f9fa; padding:12px 16px; margin:16px 0; border-radius:6px; border:1px solid #c7c7c7;">
                    <strong>선택 관측소 기간:</strong>
                    <ul style="margin:8px 0 0 0; padding-left:20px;">
                        ${selectedStations.map(s => `<li>${s.name}: ${formatStationPeriod(s)}</li>`).join('')}
                    </ul>
                </div>
                ` : ''}

                <div class="header">
                    <h1><i>🌧️</i> 최신작업일수산정 결과</h1>
                </div>
                
                <div style="text-align: right; margin: 20px 0;">
                    <button onclick="exportWeatherDataToExcel()" style="padding: 10px 20px; background: #217346; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 0.9rem;">
                        <i class="fas fa-file-excel"></i> 전체 엑셀 다운로드
                    </button>
                </div>
                
                <div class="tab-container">
                    <div class="tab-buttons">
                        <button class="tab-btn temp-high ${defaultActiveTab === 'temp-high' ? 'active' : ''}" onclick="showTab('temp-high')" ${processedData.tempHigh && processedData.tempHigh.length > 0 ? '' : 'disabled'}>
                            최고기온 ${processedData.tempHigh && processedData.tempHigh.length > 0 ? '' : '(준비중)'}
                        </button>
                        <button class="tab-btn temp-low ${defaultActiveTab === 'temp-low' ? 'active' : ''}" onclick="showTab('temp-low')" ${processedData.tempLow && processedData.tempLow.length > 0 ? '' : 'disabled'}>
                            최저기온 ${processedData.tempLow && processedData.tempLow.length > 0 ? '' : '(준비중)'}
                        </button>
                        <button class="tab-btn rain ${defaultActiveTab === 'rain' ? 'active' : ''}" onclick="showTab('rain')" ${processedData.rain && processedData.rain.length > 0 ? '' : 'disabled'}>
                            강우 ${processedData.rain && processedData.rain.length > 0 ? '' : '(준비중)'}
                        </button>
                        <button class="tab-btn snow-sea ${defaultActiveTab === 'snow-sea' ? 'active' : ''}" onclick="showTab('snow-sea')" ${processedData.snowSea && processedData.snowSea.length > 0 ? '' : 'disabled'}>
                            강설(해상) ${processedData.snowSea && processedData.snowSea.length > 0 ? '' : '(준비중)'}
                        </button>
                        <button class="tab-btn snow-land ${defaultActiveTab === 'snow-land' ? 'active' : ''}" onclick="showTab('snow-land')" ${processedData.snowLand && processedData.snowLand.length > 0 ? '' : 'disabled'}>
                            강설(육상) ${processedData.snowLand && processedData.snowLand.length > 0 ? '' : '(준비중)'}
                        </button>
                        <button class="tab-btn wind ${defaultActiveTab === 'wind' ? 'active' : ''}" onclick="showTab('wind')" ${processedData.wind && processedData.wind.length > 0 ? '' : 'disabled'}>
                            풍속 ${processedData.wind && processedData.wind.length > 0 ? '' : '(준비중)'}
                        </button>
                        <button class="tab-btn wave" onclick="showTab('wave')" ${processedData.wave && processedData.wave.length > 0 ? '' : 'disabled'}>
                            파랑 ${processedData.wave && processedData.wave.length > 0 ? '' : '(준비중)'}
                        </button>
                        <button class="tab-btn dust" onclick="showTab('dust')" ${processedData.dust && processedData.dust.length > 0 ? '' : 'disabled'}>
                            미세먼지 ${processedData.dust && processedData.dust.length > 0 ? '' : '(준비중)'}
                        </button>
                        <button class="tab-btn fog ${defaultActiveTab === 'fog' ? 'active' : ''}" onclick="showTab('fog')" ${processedData.fog && processedData.fog.length > 0 ? '' : 'disabled'}>
                            안개 ${processedData.fog && processedData.fog.length > 0 ? '' : '(준비중)'}
                        </button>
                    </div>
                </div>
                
                <div class="content-area">
                    <div id="temp-high-content" class="tab-content ${defaultActiveTab === 'temp-high' ? 'active' : ''}">
                        ${processedData.tempHigh && processedData.tempHigh.length > 0 ? this.generateDataContent(processedData.tempHigh, -12, '기상관측소', '최고기온') : '<div class="no-data"><h3>🌡️ 최고기온 데이터</h3><p>최고기온 데이터 추출 기능은 준비 중입니다.</p></div>'}
                    </div>
                    <div id="temp-low-content" class="tab-content ${defaultActiveTab === 'temp-low' ? 'active' : ''}">
                        ${processedData.tempLow && processedData.tempLow.length > 0 ? this.generateDataContent(processedData.tempLow, 33, '기상관측소', '최저기온') : '<div class="no-data"><h3>❄️ 최저기온 데이터</h3><p>최저기온 데이터 추출 기능은 준비 중입니다.</p></div>'}
                    </div>
                    <div id="rain-content" class="tab-content ${defaultActiveTab === 'rain' ? 'active' : ''}">
                        ${processedData.rain && processedData.rain.length > 0 ? this.generateDataContent(processedData.rain, 10, '기상관측소', '강우량') : '<div class="no-data"><h3>🌧️ 강우 데이터</h3><p>강우 데이터 추출 기능은 준비 중입니다.</p></div>'}
                    </div>
                    <div id="snow-sea-content" class="tab-content ${defaultActiveTab === 'snow-sea' ? 'active' : ''}">
                        ${processedData.snowSea && processedData.snowSea.length > 0 ? this.generateDataContent(processedData.snowSea, 5, '기상관측소', '강설량(해상)') : '<div class="no-data"><h3>❄️ 강설(해상) 데이터</h3><p>강설(해상) 데이터 추출 기능은 준비 중입니다.</p></div>'}
                    </div>
                    <div id="snow-land-content" class="tab-content ${defaultActiveTab === 'snow-land' ? 'active' : ''}">
                        ${processedData.snowLand && processedData.snowLand.length > 0 ? this.generateDataContent(processedData.snowLand, 1, '기상관측소', '강설량(육상)') : '<div class="no-data"><h3>🏔️ 강설(육상) 데이터</h3><p>강설(육상) 데이터 추출 기능은 준비 중입니다.</p></div>'}
                    </div>
                    <div id="wind-content" class="tab-content ${defaultActiveTab === 'wind' ? 'active' : ''}">
                        ${processedData.wind && processedData.wind.length > 0 ? this.generateDataContent(processedData.wind, 10, '기상관측소', '풍속') : '<div class="no-data"><h3>💨 풍속 데이터</h3><p>풍속 데이터 추출 기능은 준비 중입니다.</p></div>'}
                    </div>
                    <div id="wave-content" class="tab-content">
                        ${processedData.wave && processedData.wave.length > 0 ? this.generateDataContent(processedData.wave, 0.8, '파고부이관측소', '최고유의파고') : '<div class="no-data"><h3>🌊 파고부이관측소 데이터</h3><p>파고부이관측소 데이터 추출 기능은 준비 중입니다.</p></div>'}
                    </div>
                    <div id="dust-content" class="tab-content">
                        ${processedData.dust && processedData.dust.length > 0 ? this.generateDataContent(processedData.dust, 150, '황사관측소', '미세먼지농도') : '<div class="no-data"><h3>🌪️ 미세먼지 데이터</h3><p>미세먼지 데이터 추출 기능은 준비 중입니다.</p></div>'}
                    </div>
                    <div id="fog-content" class="tab-content ${defaultActiveTab === 'fog' ? 'active' : ''}">
                        ${processedData.fog && processedData.fog.length > 0 ? this.generateDataContent(processedData.fog, 0, '기상관측소', '안개') : '<div class="no-data"><h3>🌫️ 안개 데이터</h3><p>안개 데이터 추출 기능은 준비 중입니다.</p></div>'}
                    </div>
                </div>
            </div>
            
            <script>
                function showTab(tabName) {
                    // 모든 탭 콘텐츠 숨기기
                    const contents = document.querySelectorAll('.tab-content');
                    contents.forEach(content => content.classList.remove('active'));
                    
                    // 모든 탭 버튼 비활성화
                    const buttons = document.querySelectorAll('.tab-btn');
                    buttons.forEach(btn => btn.classList.remove('active'));
                    
                    // 선택된 탭 활성화
                    document.getElementById(tabName + '-content').classList.add('active');
                    event.target.classList.add('active');
                }
                
                function copyWeatherData(tableId) {
                    const table = document.getElementById(tableId);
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
                
                function exportWeatherDataToExcel() {
                    if (typeof window.weatherProcessedData === 'undefined') {
                        alert('데이터를 찾을 수 없습니다.');
                        return;
                    }
                    
                    const stations = window.weatherStations || [];
                    if (stations.length === 0) {
                        alert('관측소 정보를 찾을 수 없습니다.');
                        return;
                    }
                    
                    if (typeof ExcelExporter === 'undefined') {
                        alert('엑셀 내보내기 기능을 사용할 수 없습니다. 페이지를 새로고침해주세요.');
                        return;
                    }
                    
                    ExcelExporter.exportWeatherData(window.weatherProcessedData, stations);
                }
            </script>
        </body>
        </html>
        `;
    }

    // 전체 통합 데이터 탭 구조 HTML 생성 (파고 + 미세먼지 + 기상관측소)
    generateAllWeatherTabbedHTML(allProcessedData, selectedStations = []) {
        // 첫 번째 사용 가능한 데이터 타입을 기본 활성 탭으로 설정
        let defaultActiveTab = 'temp-high';
        if (allProcessedData.tempHigh && allProcessedData.tempHigh.length > 0) defaultActiveTab = 'temp-high';
        else if (allProcessedData.tempLow && allProcessedData.tempLow.length > 0) defaultActiveTab = 'temp-low';
        else if (allProcessedData.rain && allProcessedData.rain.length > 0) defaultActiveTab = 'rain';
        else if (allProcessedData.snowSea && allProcessedData.snowSea.length > 0) defaultActiveTab = 'snow-sea';
        else if (allProcessedData.snowLand && allProcessedData.snowLand.length > 0) defaultActiveTab = 'snow-land';
        else if (allProcessedData.wind && allProcessedData.wind.length > 0) defaultActiveTab = 'wind';
        else if (allProcessedData.wave && allProcessedData.wave.length > 0) defaultActiveTab = 'wave';
        else if (allProcessedData.dust && allProcessedData.dust.length > 0) defaultActiveTab = 'dust';
        else if (allProcessedData.fog && allProcessedData.fog.length > 0) defaultActiveTab = 'fog';
        
        return `
        <!DOCTYPE html>
        <html lang="ko">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>기상자료 데이터 추출 결과</title>
            <link rel="stylesheet" href="styles.css">
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
            <script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>
            <script>
                ${SharedUtils.getExcelExporterScript()}
            </script>
            <style>
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    margin: 0;
                    padding: 20px;
                    background-color: #f5f5f5;
                    background:  #f5f5f5;
                }
                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    background: white;
                    border-radius: 10px;
                    box-shadow: 0 4px 15px rgba(0,0,0,0.1);
                    overflow: hidden;
                    margin-top: 20px;
                    padding: 20px;
                }
                .header {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    display:none;
                    padding: 20px;
                    margin: 20px 0 20px 0 ;
                    border-radius: 8px;
                    text-align: left;
                }
                .header h1 {
                    margin: 0;
                    font-size: 1.8rem;
                    color: #ffffff;
                }

                .h1-title {
                    color: #333;
                    border-bottom: 2px solid rgb(0, 0, 0);
                    padding-bottom: 10px;
                }
                .station-period-info {
                    background: #f8f9fa;
                    padding: 12px 16px;
                    margin: 16px 0;
                    border-radius: 6px;
                    border: 1px solid #c7c7c7;
                }
                    
                .tab-container {
                    background: #ffffff;
                    border-bottom: 1px solid #dee2e6;
                    margin-top:20px;
                }
                .tab-buttons {
                    display: flex;
                    gap: 8px;
                    flex-wrap: wrap;
                    background: #ffffff;
                }
                .tab-btn {
                    background: #f8f9fa;
                    border: none;
                    cursor: pointer;
                    font-size: 0.9rem;
                    font-weight: 600;
                    color: #666;
                    padding: 14px 18px;
                    border-bottom: 3px solid transparent;
                    transition: all 0.2s ease;
                    flex: 0 0 auto;
                    min-width: 90px;
                }
                .tab-btn:hover {
                    background: #e9ecef;
                    color: #333;
                }
                .tab-btn:disabled {
                    background: #e0e0e0;
                    cursor: not-allowed;
                    color: #9ea7b3;
                }
                .tab-btn.active {
                    background: #000000;
                    color: #fff;
                    border-bottom-color: #313131;
                }
                .content-area {
                    min-height: 400px;
                }
                .tab-content {
                    display: none;
                }
                .tab-content.active {
                    display: block;
                }
                .results-table-container {
                    overflow-x: auto;

                }
                .results-table {
                    width: 100%;
                    border-collapse: collapse;
                    background: white;
                    font-size: 0.9rem;
                }
                .results-table th {
                    background: #f8f9fa;
                    color: #495057;
                    font-weight: 600;
                    padding: 12px 8px;
                    text-align: center;
                    border: 1px solid #dee2e6;
                    position: sticky;
                    top: 0;
                    z-index: 10;
                }
                .results-table td {
                    padding: 8px;
                    text-align: center;
                    border: 1px solid #dee2e6;
                    background: white;
                }
                .results-table tr:nth-child(even) td {
                    background: #f8f9fa;
                }
                .results-table tr:hover td {
                    background: #e3f2fd;
                }
                .station-cell {
                    background-color:rgb(255, 255, 255) !important;
                    
                }
                .year-cell {
                    background-color:rgb(240, 240, 240) !important;
                    
                }
                .info {
                    background: #f8f9fa;
                    padding: 15px 20px;
                    display: none;
                    border-left: 4px solid #2196f3;
                    margin: 20px 0 20px 0;
                    border-radius: 5px;
                }
                .summary {
                    background: #e8f5e8;
                    padding: 15px 20px;
                    margin: 20px;
                    display: none; 
                    border-radius: 5px;
                    border-left: 4px solid #4caf50;
                }
                .no-data {
                    text-align: center;
                    color: #666;
                    font-style: italic;
                    padding: 40px;
                }
                
                .detailed-results {
                    background: #fff;
                    border: 1px solid #e0e0e0;
                    margin-top: 20px;
                    border-radius: 8px;
                    padding: 20px;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                }

                .detailed-results-copy-btn {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 10px;
                }



            </style>
        </head>
        <body>
            <div class="container">
                <h1 class="h1-title">
                <i class="fas fa-chart-bar"></i> 최신작업일수산정 결과
                </h1>
                ${selectedStations && selectedStations.length > 0 && typeof formatStationPeriod === 'function' ? `
                <div class="station-period-info">
                    <strong>선택 관측소 기간:</strong>
                    <ul style="margin:8px 0 0 0; padding-left:20px;">
                        ${selectedStations.map(s => `<li>${s.name}: ${formatStationPeriod(s)}</li>`).join('')}
                    </ul>
                </div>
                ` : ''}

                <div class="header">
                    <h1>🌧️ 최신작업일수 산정 결과</h1>
                </div>
                
                <div style="text-align: right; margin: 20px 0;">
                    <button onclick="exportWeatherDataToExcel()" style="padding: 10px 20px; background: #217346; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 0.9rem;">
                        <i class="fas fa-file-excel"></i> 전체 엑셀 다운로드
                    </button>
                </div>
                
                <div class="tab-container">
                    <div class="tab-buttons">
                        <button class="tab-btn temp-high ${defaultActiveTab === 'temp-high' ? 'active' : ''}" onclick="showTab('temp-high')" ${allProcessedData.tempHigh && allProcessedData.tempHigh.length > 0 ? '' : 'disabled'}>
                            최고기온 ${allProcessedData.tempHigh && allProcessedData.tempHigh.length > 0 ? '' : '(준비중)'}
                        </button>
                        <button class="tab-btn temp-low ${defaultActiveTab === 'temp-low' ? 'active' : ''}" onclick="showTab('temp-low')" ${allProcessedData.tempLow && allProcessedData.tempLow.length > 0 ? '' : 'disabled'}>
                            최저기온 ${allProcessedData.tempLow && allProcessedData.tempLow.length > 0 ? '' : '(준비중)'}
                        </button>
                        <button class="tab-btn rain ${defaultActiveTab === 'rain' ? 'active' : ''}" onclick="showTab('rain')" ${allProcessedData.rain && allProcessedData.rain.length > 0 ? '' : 'disabled'}>
                            강우 ${allProcessedData.rain && allProcessedData.rain.length > 0 ? '' : '(준비중)'}
                        </button>
                        <button class="tab-btn snow-sea ${defaultActiveTab === 'snow-sea' ? 'active' : ''}" onclick="showTab('snow-sea')" ${allProcessedData.snowSea && allProcessedData.snowSea.length > 0 ? '' : 'disabled'}>
                            강설(해상) ${allProcessedData.snowSea && allProcessedData.snowSea.length > 0 ? '' : '(준비중)'}
                        </button>
                        <button class="tab-btn snow-land ${defaultActiveTab === 'snow-land' ? 'active' : ''}" onclick="showTab('snow-land')" ${allProcessedData.snowLand && allProcessedData.snowLand.length > 0 ? '' : 'disabled'}>
                            강설(육상) ${allProcessedData.snowLand && allProcessedData.snowLand.length > 0 ? '' : '(준비중)'}
                        </button>
                        <button class="tab-btn wind ${defaultActiveTab === 'wind' ? 'active' : ''}" onclick="showTab('wind')" ${allProcessedData.wind && allProcessedData.wind.length > 0 ? '' : 'disabled'}>
                            풍속 ${allProcessedData.wind && allProcessedData.wind.length > 0 ? '' : '(준비중)'}
                        </button>
                        <button class="tab-btn wave ${defaultActiveTab === 'wave' ? 'active' : ''}" onclick="showTab('wave')" ${allProcessedData.wave && allProcessedData.wave.length > 0 ? '' : 'disabled'}>
                            파랑 ${allProcessedData.wave && allProcessedData.wave.length > 0 ? '' : '(준비중)'}
                        </button>
                        <button class="tab-btn dust ${defaultActiveTab === 'dust' ? 'active' : ''}" onclick="showTab('dust')" ${allProcessedData.dust && allProcessedData.dust.length > 0 ? '' : 'disabled'}>
                            미세먼지 ${allProcessedData.dust && allProcessedData.dust.length > 0 ? '' : '(준비중)'}
                        </button>
                        <button class="tab-btn fog ${defaultActiveTab === 'fog' ? 'active' : ''}" onclick="showTab('fog')" ${allProcessedData.fog && allProcessedData.fog.length > 0 ? '' : 'disabled'}>
                            안개 ${allProcessedData.fog && allProcessedData.fog.length > 0 ? '' : '(준비중)'}
                        </button>
                    </div>
                </div>
                
                <div class="content-area">
                    <div id="temp-high-content" class="tab-content ${defaultActiveTab === 'temp-high' ? 'active' : ''}">
                        ${allProcessedData.tempHigh && allProcessedData.tempHigh.length > 0 ? this.generateDataContent(allProcessedData.tempHigh, -12, '기상관측소', '최고기온') : '<div class="no-data"><h3>🌡️ 최고기온 데이터</h3><p>최고기온 데이터 추출 기능은 준비 중입니다.</p></div>'}
                    </div>
                    <div id="temp-low-content" class="tab-content ${defaultActiveTab === 'temp-low' ? 'active' : ''}">
                        ${allProcessedData.tempLow && allProcessedData.tempLow.length > 0 ? this.generateDataContent(allProcessedData.tempLow, 33, '기상관측소', '최저기온') : '<div class="no-data"><h3>❄️ 최저기온 데이터</h3><p>최저기온 데이터 추출 기능은 준비 중입니다.</p></div>'}
                    </div>
                    <div id="rain-content" class="tab-content ${defaultActiveTab === 'rain' ? 'active' : ''}">
                        ${allProcessedData.rain && allProcessedData.rain.length > 0 ? this.generateDataContent(allProcessedData.rain, 10, '기상관측소', '강우량') : '<div class="no-data"><h3>🌧️ 강우 데이터</h3><p>강우 데이터 추출 기능은 준비 중입니다.</p></div>'}
                    </div>
                    <div id="snow-sea-content" class="tab-content ${defaultActiveTab === 'snow-sea' ? 'active' : ''}">
                        ${allProcessedData.snowSea && allProcessedData.snowSea.length > 0 ? this.generateDataContent(allProcessedData.snowSea, 5, '기상관측소', '강설량(해상)') : '<div class="no-data"><h3>❄️ 강설(해상) 데이터</h3><p>강설(해상) 데이터 추출 기능은 준비 중입니다.</p></div>'}
                    </div>
                    <div id="snow-land-content" class="tab-content ${defaultActiveTab === 'snow-land' ? 'active' : ''}">
                        ${allProcessedData.snowLand && allProcessedData.snowLand.length > 0 ? this.generateDataContent(allProcessedData.snowLand, 1, '기상관측소', '강설량(육상)') : '<div class="no-data"><h3>🏔️ 강설(육상) 데이터</h3><p>강설(육상) 데이터 추출 기능은 준비 중입니다.</p></div>'}
                    </div>
                    <div id="wind-content" class="tab-content ${defaultActiveTab === 'wind' ? 'active' : ''}">
                        ${allProcessedData.wind && allProcessedData.wind.length > 0 ? this.generateDataContent(allProcessedData.wind, 10, '기상관측소', '풍속') : '<div class="no-data"><h3>💨 풍속 데이터</h3><p>풍속 데이터 추출 기능은 준비 중입니다.</p></div>'}
                    </div>
                    <div id="wave-content" class="tab-content ${defaultActiveTab === 'wave' ? 'active' : ''}">
                        ${allProcessedData.wave && allProcessedData.wave.length > 0 ? this.generateDataContent(allProcessedData.wave, 0.8, '파고부이관측소', '최고유의파고') : '<div class="no-data"><h3>🌊 파고부이관측소 데이터</h3><p>파고부이관측소 데이터 추출 기능은 준비 중입니다.</p></div>'}
                    </div>
                    <div id="dust-content" class="tab-content ${defaultActiveTab === 'dust' ? 'active' : ''}">
                        ${allProcessedData.dust && allProcessedData.dust.length > 0 ? this.generateDataContent(allProcessedData.dust, 150, '황사관측소', '미세먼지농도') : '<div class="no-data"><h3>🌪️ 미세먼지 데이터</h3><p>미세먼지 데이터 추출 기능은 준비 중입니다.</p></div>'}
                    </div>
                    <div id="fog-content" class="tab-content ${defaultActiveTab === 'fog' ? 'active' : ''}">
                        ${allProcessedData.fog && allProcessedData.fog.length > 0 ? this.generateDataContent(allProcessedData.fog, 0, '기상관측소', '안개') : '<div class="no-data"><h3>🌫️ 안개 데이터</h3><p>안개 데이터 추출 기능은 준비 중입니다.</p></div>'}
                    </div>
                </div>
            </div>
            
            <script>
                function showTab(tabName) {
                    // 모든 탭 콘텐츠 숨기기
                    const contents = document.querySelectorAll('.tab-content');
                    contents.forEach(content => content.classList.remove('active'));
                    
                    // 모든 탭 버튼 비활성화
                    const buttons = document.querySelectorAll('.tab-btn');
                    buttons.forEach(btn => btn.classList.remove('active'));
                    
                    // 선택된 탭 활성화
                    document.getElementById(tabName + '-content').classList.add('active');
                    event.target.classList.add('active');
                }
                
                function copyWeatherData(tableId) {
                    const table = document.getElementById(tableId);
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
                
                function exportWeatherDataToExcel() {
                    if (typeof window.weatherProcessedData === 'undefined') {
                        alert('데이터를 찾을 수 없습니다.');
                        return;
                    }
                    
                    const stations = window.weatherStations || [];
                    if (stations.length === 0) {
                        alert('관측소 정보를 찾을 수 없습니다.');
                        return;
                    }
                    
                    if (typeof ExcelExporter === 'undefined') {
                        alert('엑셀 내보내기 기능을 사용할 수 없습니다. 페이지를 새로고침해주세요.');
                        return;
                    }
                    
                    ExcelExporter.exportWeatherData(window.weatherProcessedData, stations);
                }
            </script>
        </body>
        </html>
        `;
    }

    // 통합 데이터 탭 구조 HTML 생성
    generateAllDataTabbedHTML(allProcessedData) {
        // 첫 번째 사용 가능한 데이터 타입을 기본 활성 탭으로 설정
        let defaultActiveTab = 'temp-high';
        if (allProcessedData.wave) defaultActiveTab = 'wave';
        else if (allProcessedData.dust) defaultActiveTab = 'dust';
        
        return `
        <!DOCTYPE html>
        <html lang="ko">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>최신작업일수 산정 결과</title>
            <style>
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    margin: 0;
                    padding: 20px;
                    background-color: #f5f5f5;
                    background:  #f5f5f5;
                }
                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    background: white;
                    border-radius: 10px;
                    box-shadow: 0 4px 15px rgba(0,0,0,0.1);
                    overflow: hidden;
                    margin-top: 20px;
                    padding: 20px;
                }
                .header {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    display: none;
                    padding: 20px;
                    margin: 20px 0 20px 0 ;
                    border-radius: 8px;
                    text-align: left;
                }
                .header h1 {
                    margin: 0;
                    font-size: 1.8rem;
                    color: #ffffff;
                }

                .h1-title {
                    color: #333;
                    border-bottom: 2px solid rgb(0, 0, 0);
                    padding-bottom: 10px;
                }

                .tab-container {
                    background: #ffffff;
                    border-bottom: 1px solid #dee2e6;
                    margin-top:20px;
                }
                .tab-buttons {
                    display: flex;
                    gap: 8px;
                    flex-wrap: wrap;
                    background: #ffffff;
                }
                .tab-btn {
                    background: #f8f9fa;
                    border: none;
                    cursor: pointer;
                    font-size: 0.9rem;
                    font-weight: 500;
                    padding: 14px 18px;
                    color: #666;
                    border-bottom: 3px solid transparent;
                    transition: all 0.3s ease;
                    flex: 0 0 auto;
                    min-width: 95px;
                }
                .tab-btn:hover {
                    background: #e9ecef;
                    color: #333;
                }
                .tab-btn:disabled {
                    background: #95a5a6;
                    cursor: not-allowed;
                    color: #adb5bd;
                }
                .tab-btn.active {
                    background: #000000;
                    color: #fff;
                    border-bottom-color: #313131;
                }
                .content-area {
                    min-height: 400px;
                }
                .tab-content {
                    display: none;
                }
                .tab-content.active {
                    display: block;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin: 20px 0;
                }
                th, td {
                    border: 1px solid #ddd;
                    padding: 12px;
                    text-align: center;
                }
                th {
                    background-color: #f8f9fa;
                    font-weight: bold;
                    color: #333;
                }
                tr:nth-child(even) {
                    background-color: #f9f9f9;
                }
                tr:hover {
                    background-color: #e8f4f8;
                }
                .station-cell {
                    background-color:rgb(255, 255, 255) !important;
                    
                }
                .year-cell {
                    background-color:rgb(240, 240, 240) !important;
                    
                }
                .info {
                    background: #f8f9fa;
                    padding: 15px 20px;
                    display: none;
                    border-left: 4px solid #2196f3;
                    margin: 20px 0 20px 0;
                    border-radius: 5px;
                }
                .summary {
                    background: #e8f5e8;
                    padding: 15px 20px;
                    margin: 20px;
                    display: none;
                    border-radius: 5px;
                    border-left: 4px solid #4caf50;
                }
                .no-data {
                    text-align: center;
                    color: #666;
                    font-style: italic;
                    padding: 40px;
                }

                .detailed-results {
                    background: #fff;
                    border: 1px solid #e0e0e0;
                    margin-top: 20px;
                    border-radius: 8px;
                    padding: 20px;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                }

                .detailed-results-copy-btn {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 10px;
                }


            </style>
        </head>
        <body>
            <div class="container">
                <h1 class="h1-title">
                <i class="fas fa-chart-bar"></i> 기상자료 데이터 추출 결과
                </h1>

                <div class="header">
                    <h1><i>🌊🌪️🌡️</i> 기상자료 데이터 추출 결과</h1>
                    <p>선택된 관측소의 기상자료 분석 결과</p>
                </div>
                
                <div style="text-align: right; margin: 20px 0;">
                    <button onclick="exportWeatherDataToExcel()" style="padding: 10px 20px; background: #217346; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 0.9rem;">
                        <i class="fas fa-file-excel"></i> 전체 엑셀 다운로드
                    </button>
                </div>
                
                <div class="tab-container">
                    <div class="tab-buttons">
                        <button class="tab-btn temp-high" onclick="showTab('temp-high')" disabled>
                            최고기온 (준비중)
                        </button>
                        <button class="tab-btn temp-low" onclick="showTab('temp-low')" disabled>
                            최저기온 (준비중)
                        </button>
                        <button class="tab-btn rain" onclick="showTab('rain')" disabled>
                            강우 (준비중)
                        </button>
                        <button class="tab-btn snow-sea" onclick="showTab('snow-sea')" disabled>
                            강설(해상) (준비중)
                        </button>
                        <button class="tab-btn snow-land" onclick="showTab('snow-land')" disabled>
                            강설(육상) (준비중)
                        </button>
                        <button class="tab-btn wind" onclick="showTab('wind')" disabled>
                            풍속 (준비중)
                        </button>
                        <button class="tab-btn wave ${allProcessedData.wave ? 'active' : ''}" onclick="showTab('wave')" ${allProcessedData.wave ? '' : 'disabled'}>
                            파랑 ${allProcessedData.wave ? '' : '(준비중)'}
                        </button>                        
                        <button class="tab-btn dust ${allProcessedData.dust ? 'active' : ''}" onclick="showTab('dust')" ${allProcessedData.dust ? '' : 'disabled'}>
                            미세먼지 ${allProcessedData.dust ? '' : '(준비중)'}
                        </button>
                        <button class="tab-btn fog" onclick="showTab('fog')" disabled>
                            안개 (준비중)
                        </button>
                    </div>
                </div>
                
                <div class="content-area">
                    <div id="temp-high-content" class="tab-content">
                        <div class="no-data">
                            <h3>🌡️ 최고기온 데이터</h3>
                            <p>최고기온 데이터 추출 기능은 준비 중입니다.</p>
                        </div>
                    </div>
                    <div id="temp-low-content" class="tab-content">
                        <div class="no-data">
                            <h3>❄️ 최저기온 데이터</h3>
                            <p>최저기온 데이터 추출 기능은 준비 중입니다.</p>
                        </div>
                    </div>
                    <div id="rain-content" class="tab-content">
                        <div class="no-data">
                            <h3>🌧️ 강우 데이터</h3>
                            <p>강우 데이터 추출 기능은 준비 중입니다.</p>
                        </div>
                    </div>
                    <div id="snow-sea-content" class="tab-content">
                        <div class="no-data">
                            <h3>❄️ 강설(해상) 데이터</h3>
                            <p>강설(해상) 데이터 추출 기능은 준비 중입니다.</p>
                        </div>
                    </div>
                    <div id="snow-land-content" class="tab-content">
                        <div class="no-data">
                            <h3>🏔️ 강설(육상) 데이터</h3>
                            <p>강설(육상) 데이터 추출 기능은 준비 중입니다.</p>
                        </div>
                    </div>
                    <div id="wind-content" class="tab-content">
                        <div class="no-data">
                            <h3>💨 풍속 데이터</h3>
                            <p>풍속 데이터 추출 기능은 준비 중입니다.</p>
                        </div>
                    </div>
                    <div id="wave-content" class="tab-content ${allProcessedData.wave ? 'active' : ''}">
                        ${allProcessedData.wave ? this.generateDataContent(allProcessedData.wave, 0.8, '파고부이관측소', '최고유의파고') : '<div class="no-data"><h3>🌊 파고부이관측소 데이터</h3><p>파고부이관측소 데이터 추출 기능은 준비 중입니다.</p></div>'}
                    </div>
                    <div id="dust-content" class="tab-content ${allProcessedData.dust ? 'active' : ''}">
                        ${allProcessedData.dust ? this.generateDataContent(allProcessedData.dust, 150, '황사관측소', '미세먼지농도') : '<div class="no-data"><h3>🌪️ 미세먼지 데이터</h3><p>미세먼지 데이터 추출 기능은 준비 중입니다.</p></div>'}
                    </div>
                    <div id="fog-content" class="tab-content">
                        <div class="no-data">
                            <h3>🌫️ 안개 데이터</h3>
                            <p>안개 데이터 추출 기능은 준비 중입니다.</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <script>
                function showTab(tabName) {
                    // 모든 탭 콘텐츠 숨기기
                    const contents = document.querySelectorAll('.tab-content');
                    contents.forEach(content => content.classList.remove('active'));
                    
                    // 모든 탭 버튼 비활성화
                    const buttons = document.querySelectorAll('.tab-btn');
                    buttons.forEach(btn => btn.classList.remove('active'));
                    
                    // 선택된 탭 활성화
                    document.getElementById(tabName + '-content').classList.add('active');
                    event.target.classList.add('active');
                }
                
                function exportWeatherDataToExcel() {
                    if (typeof window.weatherProcessedData === 'undefined') {
                        alert('데이터를 찾을 수 없습니다.');
                        return;
                    }
                    
                    const stations = window.weatherStations || [];
                    if (stations.length === 0) {
                        alert('관측소 정보를 찾을 수 없습니다.');
                        return;
                    }
                    
                    if (typeof ExcelExporter === 'undefined') {
                        alert('엑셀 내보내기 기능을 사용할 수 없습니다. 페이지를 새로고침해주세요.');
                        return;
                    }
                    
                    ExcelExporter.exportWeatherData(window.weatherProcessedData, stations);
                }
            </script>
        </body>
        </html>
        `;
    }

    // 탭 구조 결과 HTML 생성
    generateTabbedResultHTML(processedData, activeDataType = 'wave', threshold = 0.8, stationType = '파고부이관측소', dataName = '최고유의파고') {
        return `
        <!DOCTYPE html>
        <html lang="ko">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>기상자료 데이터 추출 결과</title>
            <link rel="stylesheet" href="styles.css">
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
            <script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>
            <script>
                ${SharedUtils.getExcelExporterScript()}
            </script>
            <style>
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    margin: 0;
                    padding: 20px;
                    background-color: #f5f5f5;
                    background:  #f5f5f5;
                }
                .container {
                    max-width: 1200px;
                    margin: 0 auto;
                    background: white;
                    border-radius: 10px;
                    box-shadow: 0 4px 15px rgba(0,0,0,0.1);
                    overflow: hidden;
                    margin-top: 20px;
                    padding: 20px;
                }
                .header {
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    color: white;
                    display: none;
                    padding: 20px;
                    margin: 20px 0 20px 0 ;
                    border-radius: 8px;
                    text-align: left;
                }
                .header h1 {
                    margin: 0;
                    font-size: 1.8rem;
                    color: #ffffff;
                }

                .h1-title {
                    color: #333;
                    border-bottom: 2px solid rgb(0, 0, 0);
                    padding-bottom: 10px;
                }

                .tab-container {
                    background: #ffffff;
                    border-bottom: 1px solid #dee2e6;
                    margin-top:20px;
                }
                .tab-buttons {
                    display: flex;
                    gap: 8px;
                    flex-wrap: wrap;
                    background: #ffffff;
                }
                .tab-btn {
                    background: #f8f9fa;
                    border: none;
                    cursor: pointer;
                    font-size: 0.9rem;
                    font-weight: 600;
                    padding: 14px 18px;
                    color: #666;
                    border-bottom: 3px solid transparent;
                    transition: all 0.2s ease;
                    flex: 0 0 auto;
                    min-width: 90px;
                }
                .tab-btn:hover {
                    background: #e9ecef;
                    color: #333;
                }
                .tab-btn:disabled {
                    background: #e0e0e0;
                    cursor: not-allowed;
                    color: #9ea7b3;
                }
                .tab-btn.active {
                    background: #000000;
                    color: #fff;
                    border-bottom-color: #313131;
                }
                .content-area {
                    min-height: 400px;
                }
                .tab-content {
                    display: none;
                }
                .tab-content.active {
                    display: block;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin: 20px 0;
                }
                th, td {
                    border: 1px solid #ddd;
                    padding: 12px;
                    text-align: center;
                }
                th {
                    background-color: #f8f9fa;
                    font-weight: bold;
                    color: #333;
                }
                tr:nth-child(even) {
                    background-color: #f9f9f9;
                }
                tr:hover {
                    background-color: #e8f4f8;
                }
                .station-cell {
                    background-color:rgb(255, 255, 255) !important;
                    
                }
                .year-cell {
                    background-color:rgb(240, 240, 240) !important;
                   
                }
                .info {
                    background: #f8f9fa;
                    padding: 15px 20px;
                    display: none;
                    border-left: 4px solid #2196f3;
                    margin: 20px 0 20px 0;
                    border-radius: 5px;
                }
                .summary {
                    background: #e8f5e8;
                    padding: 15px 20px;
                    margin: 20px;
                    display: none;
                    border-radius: 5px;
                    border-left: 4px solid #4caf50;
                }
                .no-data {
                    text-align: center;
                    color: #666;
                    font-style: italic;
                    padding: 40px;
                }
                    
                .detailed-results {
                    background: #fff;
                    border: 1px solid #e0e0e0;
                    margin-top: 20px;
                    border-radius: 8px;
                    padding: 20px;
                    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                }

                .detailed-results-copy-btn {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 10px;
                }

            
            </style>
        </head>
        <body>
            <div class="container">
                <h1 class="h1-title">
                <i class="fas fa-chart-bar"></i> 기상자료 데이터 추출 결과
                </h1>
                <div class="header">
                    <h1><i>🌊🌪️🌡️</i> 기상자료 데이터 추출 결과</h1>
                    <p>선택된 관측소의 기상자료 분석 결과</p>
                </div>
                
                <div style="text-align: right; margin: 20px 0;">
                    <button onclick="exportWeatherDataToExcel()" style="padding: 10px 20px; background: #217346; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 0.9rem;">
                        <i class="fas fa-file-excel"></i> 전체 엑셀 다운로드
                    </button>
                </div>
                
                <div class="tab-container">
                    <div class="tab-buttons">
                        <button class="tab-btn temp-high" onclick="showTab('temp-high')" ${activeDataType === 'temp-high' ? '' : 'disabled'}>
                            최고기온 ${activeDataType === 'temp-high' ? '' : '(준비중)'}
                        </button>
                        <button class="tab-btn temp-low" onclick="showTab('temp-low')" ${activeDataType === 'temp-low' ? '' : 'disabled'}>
                            최저기온 ${activeDataType === 'temp-low' ? '' : '(준비중)'}
                        </button>
                        <button class="tab-btn rain" onclick="showTab('rain')" ${activeDataType === 'rain' ? '' : 'disabled'}>
                            강우 ${activeDataType === 'rain' ? '' : '(준비중)'}
                        </button>
                        <button class="tab-btn snow-sea" onclick="showTab('snow-sea')" ${activeDataType === 'snow-sea' ? '' : 'disabled'}>
                            강설(해상) ${activeDataType === 'snow-sea' ? '' : '(준비중)'}
                        </button>
                        <button class="tab-btn snow-land" onclick="showTab('snow-land')" ${activeDataType === 'snow-land' ? '' : 'disabled'}>
                            강설(육상) ${activeDataType === 'snow-land' ? '' : '(준비중)'}
                        </button>
                        <button class="tab-btn wind" onclick="showTab('wind')" ${activeDataType === 'wind' ? '' : 'disabled'}>
                            풍속 ${activeDataType === 'wind' ? '' : '(준비중)'}
                        </button>
                        <button class="tab-btn wave ${activeDataType === 'wave' ? 'active' : ''}" onclick="showTab('wave')" ${activeDataType === 'wave' ? '' : 'disabled'}>
                            파랑 ${activeDataType === 'wave' ? '' : '(준비중)'}
                        </button>                        
                        <button class="tab-btn dust ${activeDataType === 'dust' ? 'active' : ''}" onclick="showTab('dust')" ${activeDataType === 'dust' ? '' : 'disabled'}>
                            미세먼지 ${activeDataType === 'dust' ? '' : '(준비중)'}
                        </button>
                        <button class="tab-btn fog" onclick="showTab('fog')" ${activeDataType === 'fog' ? '' : 'disabled'}>
                            안개 ${activeDataType === 'fog' ? '' : '(준비중)'}
                        </button>
                    </div>
                </div>
                
                <div class="content-area">
                    <div id="temp-high-content" class="tab-content ${activeDataType === 'temp-high' ? 'active' : ''}">
                        <div class="no-data">
                            <h3>🌡️ 최고기온 데이터</h3>
                            <p>최고기온 데이터 추출 기능은 준비 중입니다.</p>
                        </div>
                    </div>
                    <div id="temp-low-content" class="tab-content ${activeDataType === 'temp-low' ? 'active' : ''}">
                        <div class="no-data">
                            <h3>❄️ 최저기온 데이터</h3>
                            <p>최저기온 데이터 추출 기능은 준비 중입니다.</p>
                        </div>
                    </div>
                    <div id="rain-content" class="tab-content ${activeDataType === 'rain' ? 'active' : ''}">
                        <div class="no-data">
                            <h3>🌧️ 강우 데이터</h3>
                            <p>강우 데이터 추출 기능은 준비 중입니다.</p>
                        </div>
                    </div>
                    <div id="snow-sea-content" class="tab-content ${activeDataType === 'snow-sea' ? 'active' : ''}">
                        <div class="no-data">
                            <h3>❄️ 강설(해상) 데이터</h3>
                            <p>강설(해상) 데이터 추출 기능은 준비 중입니다.</p>
                        </div>
                    </div>
                    <div id="snow-land-content" class="tab-content ${activeDataType === 'snow-land' ? 'active' : ''}">
                        <div class="no-data">
                            <h3>🏔️ 강설(육상) 데이터</h3>
                            <p>강설(육상) 데이터 추출 기능은 준비 중입니다.</p>
                        </div>
                    </div>
                    <div id="wind-content" class="tab-content ${activeDataType === 'wind' ? 'active' : ''}">
                        <div class="no-data">
                            <h3>💨 풍속 데이터</h3>
                            <p>풍속 데이터 추출 기능은 준비 중입니다.</p>
                        </div>
                    </div>
                    <div id="wave-content" class="tab-content ${activeDataType === 'wave' ? 'active' : ''}">
                        ${activeDataType === 'wave' ? this.generateDataContent(processedData, threshold, stationType, dataName) : '<div class="no-data"><h3>🌊 파고부이관측소 데이터</h3><p>파고부이관측소 데이터 추출 기능은 준비 중입니다.</p></div>'}
                    </div>
                    <div id="dust-content" class="tab-content ${activeDataType === 'dust' ? 'active' : ''}">
                        ${activeDataType === 'dust' ? this.generateDataContent(processedData, threshold, stationType, dataName) : '<div class="no-data"><h3>🌪️ 미세먼지 데이터</h3><p>미세먼지 데이터 추출 기능은 준비 중입니다.</p></div>'}
                    </div>
                    <div id="fog-content" class="tab-content ${activeDataType === 'fog' ? 'active' : ''}">
                        <div class="no-data">
                            <h3>🌫️ 안개 데이터</h3>
                            <p>안개 데이터 추출 기능은 준비 중입니다.</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <script>
                function showTab(tabName) {
                    // 모든 탭 콘텐츠 숨기기
                    const contents = document.querySelectorAll('.tab-content');
                    contents.forEach(content => content.classList.remove('active'));
                    
                    // 모든 탭 버튼 비활성화
                    const buttons = document.querySelectorAll('.tab-btn');
                    buttons.forEach(btn => btn.classList.remove('active'));
                    
                    // 선택된 탭 활성화
                    document.getElementById(tabName + '-content').classList.add('active');
                    event.target.classList.add('active');
                }
                
                function copyWeatherData(tableId) {
                    const table = document.getElementById(tableId);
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
                
                function exportWeatherDataToExcel() {
                    if (typeof window.weatherProcessedData === 'undefined') {
                        alert('데이터를 찾을 수 없습니다.');
                        return;
                    }
                    
                    const stations = window.weatherStations || [];
                    if (stations.length === 0) {
                        alert('관측소 정보를 찾을 수 없습니다.');
                        return;
                    }
                    
                    if (typeof ExcelExporter === 'undefined') {
                        alert('엑셀 내보내기 기능을 사용할 수 없습니다. 페이지를 새로고침해주세요.');
                        return;
                    }
                    
                    ExcelExporter.exportWeatherData(window.weatherProcessedData, stations);
                }
            </script>
        </body>
        </html>
        `;
    }

    // 데이터 콘텐츠 생성 (공통 메서드)
    generateDataContent(processedData, threshold, stationType, dataName) {
        if (!processedData || processedData.length === 0) {
            return `
                <div class="no-data">
                    <h3>📊 ${stationType} 데이터</h3>
                    <p>분석된 데이터가 없습니다.<br>
                    <small>선택된 기간에 임계값(${threshold}) 이상의 데이터가 없을 수 있습니다.</small></p>
                </div>
            `;
        }

        // 고유한 테이블 ID 생성
        const tableId = 'weather-table-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
        
        let html = `
            <div class="info">
                <strong>📊 ${stationType} 분석 조건:</strong><br>
                • 임계값: ${dataName} ${threshold} 이상<br>
            </div>

            <div class="detailed-results">
                <div class="detailed-results-copy-btn">
                    <h4 style="margin: 0; font-size: 1.1rem;">상세 결과</h4>
                    <button class="copy-btn" onclick="copyWeatherData('${tableId}')" style="padding: 8px 16px; background: #333333; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 0.9rem;">
                        <i class="fas fa-copy"></i> 데이터 복사
                    </button>
                </div>

                    <div class="results-table-container">
                    <table class="results-table" id="${tableId}">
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

        // 데이터 행 생성
        processedData.forEach(data => {
            const stationDisplay = data.stationName || data.station;
            html += `
                <tr>
                    <td class="station-cell">${stationDisplay}</td>
                    <td class="year-cell">${data.year}</td>
                    <td>${data.monthlyCounts[1]}</td>
                    <td>${data.monthlyCounts[2]}</td>
                    <td>${data.monthlyCounts[3]}</td>
                    <td>${data.monthlyCounts[4]}</td>
                    <td>${data.monthlyCounts[5]}</td>
                    <td>${data.monthlyCounts[6]}</td>
                    <td>${data.monthlyCounts[7]}</td>
                    <td>${data.monthlyCounts[8]}</td>
                    <td>${data.monthlyCounts[9]}</td>
                    <td>${data.monthlyCounts[10]}</td>
                    <td>${data.monthlyCounts[11]}</td>
                    <td>${data.monthlyCounts[12]}</td>
                </tr>
            `;
        });

        // 요약 정보 계산
        const totalStations = new Set(processedData.map(d => d.station)).size;
        const totalYears = processedData.length;
        const totalMonths = totalYears * 12;
        const totalCounts = processedData.reduce((sum, data) => {
            return sum + Object.values(data.monthlyCounts).reduce((monthSum, count) => 
                monthSum + (typeof count === 'number' ? count : 0), 0);
        }, 0);

        html += `
                    </tbody>
                </table>
            </div>
            </div>
            
            <div class="summary">
                <strong>📈 ${stationType} 분석 요약:</strong><br>
                • 분석 지점 수: ${totalStations}개<br>
                • 분석 년도 수: ${totalYears}개<br>
                • 총 분석 월 수: ${totalMonths}개월<br>
                • 임계값 이상 일수: ${totalCounts}일<br>
                • 평균 월별 발생률: ${(totalCounts / totalMonths).toFixed(2)}일/월
            </div>
        `;

        return html;
    }

    // 임계값 설정 메서드들
    setWaveThreshold(threshold) { this.waveThreshold = threshold; }
    setDustThreshold(threshold) { this.dustThreshold = threshold; }
    setTempHighThreshold(threshold) { this.tempHighThreshold = threshold; }
    setTempLowThreshold(threshold) { this.tempLowThreshold = threshold; }
    setRainThreshold(threshold) { this.rainThreshold = threshold; }
    setSnowSeaThreshold(threshold) { this.snowSeaThreshold = threshold; }
    setSnowLandThreshold(threshold) { this.snowLandThreshold = threshold; }
    setWindThreshold(threshold) { this.windThreshold = threshold; }
    setFogThreshold(threshold) { this.fogThreshold = threshold; }

    // 현재 임계값 반환 메서드들
    getWaveThreshold() { return this.waveThreshold; }
    getDustThreshold() { return this.dustThreshold; }
    getTempHighThreshold() { return this.tempHighThreshold; }
    getTempLowThreshold() { return this.tempLowThreshold; }
    getRainThreshold() { return this.rainThreshold; }
    getSnowSeaThreshold() { return this.snowSeaThreshold; }
    getSnowLandThreshold() { return this.snowLandThreshold; }
    getWindThreshold() { return this.windThreshold; }
    getFogThreshold() { return this.fogThreshold; }
}

// 전역 함수로 내보내기
window.WeatherDataDisplay = WeatherDataDisplay;
