// 기초자료산정 연결 클래스
class BasicDataExtractor {
    constructor() {
        this.calculator = new BasicDataCalculator();
        this.utils = new SharedUtils();
    }

    // 기초자료산정 데이터 추출 메인 함수
    async extractBasicData(selectedStations) {
        try {
            console.log('기초자료산정 데이터 추출 시작:', selectedStations);
            
            // 로딩 스피너 표시
            this.utils.showLoadingSpinner('기초자료산정을 진행중입니다...');
            
            // 기상관측소만 필터링
            const weatherStations = SharedUtils.filterWeatherStations(selectedStations);
            
            if (weatherStations.length === 0) {
                throw new Error('기상관측소가 선택되지 않았습니다.');
            }
            
            // 각 관측소의 년도 유효성 검사
            for (const station of weatherStations) {
                if (!station.customStartYear || !station.customEndYear) {
                    throw new Error(`관측소 ${station.name}의 년도가 설정되지 않았습니다.`);
                }
                SharedUtils.validateYearRange(station.customStartYear, station.customEndYear);
            }
            
            // 데이터 계산 (각 관측소별 년도 사용)
            const processedData = await this.calculator.calculateBasicStatistics(weatherStations);
            
            // 로딩 스피너 숨기기
            this.utils.hideLoadingSpinner();
            
            // 결과 표시 (관측소 정보도 함께 전달)
            this.displayBasicDataResult(processedData, selectedStations);
            
            this.utils.showSuccess('기초자료산정이 완료되었습니다.');
            
        } catch (error) {
            console.error('기초자료산정 중 오류 발생:', error);
            this.utils.hideLoadingSpinner();
            this.utils.showError('기초자료산정 중 오류가 발생했습니다: ' + error.message);
        }
    }

    // 기초자료산정 결과 표시
    displayBasicDataResult(processedData, selectedStations = []) {
        try {
            console.log('기초자료산정 결과 표시 시작:', processedData);
            
            // HTML 콘텐츠 생성
            const htmlContent = this.calculator.generateBasicDataHTML(processedData, selectedStations);
            
            // 새창에서 결과 표시
            const newWindow = SharedUtils.openResultWindow(
                '기초자료산정 결과',
                htmlContent,
                1200,
                700
            );
            
            if (newWindow) {
                // 원본 데이터와 관측소 정보를 전역 변수에 저장 (엑셀 다운로드용)
                newWindow.basicProcessedData = processedData;
                newWindow.basicStations = selectedStations;
                
                // 추가 스타일 적용
                this.addBasicDataStyles(newWindow);
                console.log('기초자료산정 결과 창이 열렸습니다.');
            } else {
                throw new Error('결과 창을 열 수 없습니다. 팝업 차단을 해제해주세요.');
            }
            
        } catch (error) {
            console.error('기초자료산정 결과 표시 중 오류 발생:', error);
            this.utils.showError('결과 표시 중 오류가 발생했습니다: ' + error.message);
        }
    }

    static getBasicDataResultStylesCSS() {
        return `
            .basic-data-header {
                background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
                color: white;
                display: none;
                padding: 20px;
                border-radius: 8px;
                margin-bottom: 20px;
            }
            
            .basic-data-header h2 {
                margin: 0 0 10px 0;
                font-size: 1.8rem;
            }
            
            .summary-info {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 10px;
                margin-top: 15px;
            }
            
            .summary-info p {
                margin: 5px 0;
                font-size: 0.9rem;
            }
            
            .basic-data-tabs {
                margin-top: 20px;
            }
            
            .tab-navigation {
                display: flex;
                border-bottom: 2px solid #e0e0e0;
                margin-bottom: 20px;
                flex-wrap: wrap;
            }
            
            .tab-btn {
                background: #f8f9fa;
                border: none;
                padding: 12px 20px;
                cursor: pointer;
                font-size: 0.9rem;
                font-weight: 500;
                color: #666;
                border-bottom: 3px solid transparent;
                transition: all 0.3s ease;
                margin-right: 5px;
            }
            
            .tab-btn:hover {
                background: #e9ecef;
                color: #333;
            }
            
            .tab-btn.active {
                background: #000000;
                color: #fff;
                border-bottom-color: #313131;
            }
            
            .tab-panel {
                display: none;
            }
            
            .tab-panel.active {
                display: block;
            }
            
            .basic-data-info {
                background: #f8f9fa;
                padding: 15px;
                display: none;
                border-radius: 5px;
                margin-bottom: 20px;
                border-left: 4px solid #28a745;
            }
            
            .basic-data-info p {
                margin: 5px 0;
                font-size: 0.9rem;
            }
            
            
            .detailed-results {
                background: #fff;
                border: 1px solid #e0e0e0;
                border-radius: 8px;
                padding: 20px;
                box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            }
            
            .detailed-results h4 {
                color: #333;
                margin-bottom: 15px;
                font-size: 1.1rem;
            }
            
            .results-table-container {
                overflow-x: auto;
                max-height: 500px;
                overflow-y: auto;
            }
            
            .results-table {
                width: 100%;
                border-collapse: collapse;
                font-size: 0.85rem;
            }
            
            .results-table th,
            .results-table td {
                padding: 8px 12px;
                text-align: center;
                border: 1px solid #e0e0e0;
            }
            
            .results-table th {
                background: #f8f9fa;
                font-weight: 600;
                color: #333;
                position: sticky;
                top: 0;
                z-index: 10;
            }
            
            .results-table tbody tr:nth-child(even) {
                background: #f8f9fa;
            }
            
            .results-table tbody tr:hover {
                background: #d4edda;
            }
            
            .results-table td.error {
                color: #dc3545;
                font-style: italic;
            }
            
            .results-table td:first-child {
                text-align: left;
                text-align: center;
                font-family: monospace;
                font-weight: 500;
            }
            
            .results-table td:nth-child(2) {
                font-family: monospace;
                background: #f0f0f0;
            }
            
            .results-table td:not(:first-child):not(:nth-child(2)) {
                font-family: monospace;
                font-weight: 500;
            }
            
            @media (max-width: 768px) {
                .tab-navigation {
                    flex-direction: column;
                }
                
                .tab-btn {
                    margin-right: 0;
                    margin-bottom: 2px;
                }
                
                .stats-grid {
                    grid-template-columns: repeat(2, 1fr);
                }
                
                .summary-info {
                    grid-template-columns: 1fr;
                }
            }
        `;
    }

    static buildIframeDocumentFromBodyHtml(bodyHtml, pageTitle = '기초자료산정 결과') {
        const css = BasicDataExtractor.getBasicDataResultStylesCSS();
        const exporter = SharedUtils.getExcelExporterScript();
        return `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${pageTitle}</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"><\/script>
    <script>${exporter}<\/script>
    <style>${css}</style>
</head>
<body style="margin:0;padding:16px;background:#f5f5f5;">${bodyHtml}</body>
</html>`;
    }

    // 기초자료산정 결과창에 스타일 추가
    addBasicDataStyles(window) {
        const style = window.document.createElement('style');
        style.textContent = BasicDataExtractor.getBasicDataResultStylesCSS();
        window.document.head.appendChild(style);
    }

    // 기초자료산정 데이터 검증
    validateBasicDataInput(selectedStations, startYear, endYear) {
        const errors = [];
        
        // 관측소 검증
        if (!selectedStations || selectedStations.length === 0) {
            errors.push('관측소를 선택해주세요.');
        } else {
            const weatherStations = SharedUtils.filterWeatherStations(selectedStations);
            if (weatherStations.length === 0) {
                errors.push('기상관측소를 선택해주세요.');
            }
        }
        
        // 년도 검증
        if (!startYear || !endYear) {
            errors.push('시작년도와 종료년도를 입력해주세요.');
        } else {
            try {
                SharedUtils.validateYearRange(startYear, endYear);
            } catch (error) {
                errors.push(error.message);
            }
        }
        
        return errors;
    }

    // 기초자료산정 설정 가져오기
    getBasicDataSettings() {
        return {
            basicDataTypes: this.calculator.basicDataTypes,
            statisticalMethods: this.calculator.statisticalMethods,
            supportedYears: {
                min: 1995,
                max: SharedUtils.getDataCoverageEndYear()
            },
            requiredStations: '기상관측소'
        };
    }

    // 기초자료산정 도움말 표시
    showBasicDataHelp() {
        const helpContent = `
            <div class="help-content">
                <h3><i class="fas fa-question-circle"></i> 기초자료산정 도움말</h3>
                <div class="help-section">
                    <h4>기초자료산정이란?</h4>
                    <p>기상관측소에서 측정된 기본 기상요소들의 통계값을 계산하는 기능입니다.</p>
                </div>
                <div class="help-section">
                    <h4>계산 항목</h4>
                    <ul>
                        <li><strong>최고기온:</strong> 일 최고기온의 통계값</li>
                        <li><strong>최저기온:</strong> 일 최저기온의 통계값</li>
                        <li><strong>강우량:</strong> 일강우량의 통계값</li>
                        <li><strong>강설량:</strong> 일강설량의 통계값</li>
                        <li><strong>풍속:</strong> 최대풍속의 통계값</li>
                        <li><strong>시정거리:</strong> 시정거리의 통계값</li>
                    </ul>
                </div>
                <div class="help-section">
                    <h4>통계값 종류</h4>
                    <ul>
                        <li><strong>평균값:</strong> 모든 데이터의 평균</li>
                        <li><strong>최대값:</strong> 가장 큰 값</li>
                        <li><strong>최소값:</strong> 가장 작은 값</li>
                        <li><strong>표준편차:</strong> 데이터의 분산 정도</li>
                        <li><strong>중간값:</strong> 데이터의 중앙값</li>
                        <li><strong>합계:</strong> 모든 데이터의 합</li>
                    </ul>
                </div>
                <div class="help-section">
                    <h4>사용 방법</h4>
                    <ol>
                        <li>지도에서 기상관측소를 선택합니다</li>
                        <li>기초자료산정 버튼을 클릭합니다</li>
                        <li>시작년도와 종료년도를 입력합니다</li>
                        <li>결과를 확인합니다</li>
                    </ol>
                </div>
            </div>
        `;
        
        SharedUtils.openResultWindow('기초자료산정 도움말', helpContent, 800, 600);
    }
}

// 전역 함수로 내보내기
window.BasicDataExtractor = BasicDataExtractor;

// 편의 함수
window.extractBasicData = function(selectedStations) {
    const extractor = new BasicDataExtractor();
    return extractor.extractBasicData(selectedStations);
};
