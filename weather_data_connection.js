// 모든 기상 데이터 추출 통합 클래스 (계산기와 표시기 연결)
class WeatherDataExtractor {
    constructor() {
        this.calculator = new WeatherDataCalculator();
        this.display = new WeatherDataDisplay();
    }

    // 파고 데이터 추출 (기존 API 유지)
    async extractWaveData(selectedStations) {
        try {
            console.log('파고 데이터 추출 시작:', selectedStations);
            
            // 파고부이관측소만 필터링
            const waveStations = selectedStations.filter(station => 
                station.category === '파고부이관측소'
            );

            if (waveStations.length === 0) {
                alert('파고부이관측소가 선택되지 않았습니다.');
                return;
            }

            // 데이터 계산
            const processedData = await this.calculator.calculateWaveData(waveStations);
            
            // 결과 표시
            this.display.displayWaveData(processedData, this.calculator.getWaveThreshold(), waveStations);
            
        } catch (error) {
            console.error('파고 데이터 추출 중 오류 발생:', error);
            alert('파고 데이터 추출 중 오류가 발생했습니다: ' + error.message);
        }
    }

    // 미세먼지 데이터 추출
    async extractDustData(selectedStations) {
        try {
            console.log('미세먼지 데이터 추출 시작:', selectedStations);
            
            // 황사관측소만 필터링
            const dustStations = selectedStations.filter(station => 
                station.category === '황사관측소'
            );

            if (dustStations.length === 0) {
                alert('황사관측소가 선택되지 않았습니다.');
                return;
            }

            // 데이터 계산
            const processedData = await this.calculator.calculateDustData(dustStations);
            
            // 결과 표시
            this.display.displayDustData(processedData, this.calculator.getDustThreshold(), dustStations);
            
        } catch (error) {
            console.error('미세먼지 데이터 추출 중 오류 발생:', error);
            alert('미세먼지 데이터 추출 중 오류가 발생했습니다: ' + error.message);
        }
    }

    // 최고기온 데이터 추출
    async extractTempHighData(selectedStations) {
        try {
            console.log('최고기온 데이터 추출 시작:', selectedStations);
            
            // 기상관측소만 필터링
            const tempStations = selectedStations.filter(station => 
                station.category === '기상관측소'
            );

            if (tempStations.length === 0) {
                alert('기상관측소가 선택되지 않았습니다.');
                return;
            }

            // 데이터 계산
            const processedData = await this.calculator.calculateTempHighData(tempStations);
            
            // 결과 표시
            this.display.displayTempHighData(processedData, this.calculator.getTempHighThreshold());
            
        } catch (error) {
            console.error('최고기온 데이터 추출 중 오류 발생:', error);
            alert('최고기온 데이터 추출 중 오류가 발생했습니다: ' + error.message);
        }
    }

    // 최저기온 데이터 추출
    async extractTempLowData(selectedStations) {
        try {
            console.log('최저기온 데이터 추출 시작:', selectedStations);
            
            // 기상관측소만 필터링
            const tempStations = selectedStations.filter(station => 
                station.category === '기상관측소'
            );

            if (tempStations.length === 0) {
                alert('기상관측소가 선택되지 않았습니다.');
                return;
            }

            // 데이터 계산
            const processedData = await this.calculator.calculateTempLowData(tempStations);
            
            // 결과 표시
            this.display.displayTempLowData(processedData, this.calculator.getTempLowThreshold());
            
        } catch (error) {
            console.error('최저기온 데이터 추출 중 오류 발생:', error);
            alert('최저기온 데이터 추출 중 오류가 발생했습니다: ' + error.message);
        }
    }

    // 강우 데이터 추출
    async extractRainData(selectedStations) {
        try {
            console.log('강우 데이터 추출 시작:', selectedStations);
            
            // 기상관측소만 필터링
            const rainStations = selectedStations.filter(station => 
                station.category === '기상관측소'
            );

            if (rainStations.length === 0) {
                alert('기상관측소가 선택되지 않았습니다.');
                return;
            }

            // 데이터 계산
            const processedData = await this.calculator.calculateRainData(rainStations);
            
            // 결과 표시
            this.display.displayRainData(processedData, this.calculator.getRainThreshold());
            
        } catch (error) {
            console.error('강우 데이터 추출 중 오류 발생:', error);
            alert('강우 데이터 추출 중 오류가 발생했습니다: ' + error.message);
        }
    }

    // 강설(해상) 데이터 추출
    async extractSnowSeaData(selectedStations) {
        try {
            console.log('강설(해상) 데이터 추출 시작:', selectedStations);
            
            // 기상관측소만 필터링
            const snowStations = selectedStations.filter(station => 
                station.category === '기상관측소'
            );

            if (snowStations.length === 0) {
                alert('기상관측소가 선택되지 않았습니다.');
                return;
            }

            // 데이터 계산
            const processedData = await this.calculator.calculateSnowSeaData(snowStations);
            
            // 결과 표시
            this.display.displaySnowSeaData(processedData, this.calculator.getSnowSeaThreshold());
            
        } catch (error) {
            console.error('강설(해상) 데이터 추출 중 오류 발생:', error);
            alert('강설(해상) 데이터 추출 중 오류가 발생했습니다: ' + error.message);
        }
    }

    // 강설(육상) 데이터 추출
    async extractSnowLandData(selectedStations) {
        try {
            console.log('강설(육상) 데이터 추출 시작:', selectedStations);
            
            // 기상관측소만 필터링
            const snowStations = selectedStations.filter(station => 
                station.category === '기상관측소'
            );

            if (snowStations.length === 0) {
                alert('기상관측소가 선택되지 않았습니다.');
                return;
            }

            // 데이터 계산
            const processedData = await this.calculator.calculateSnowLandData(snowStations);
            
            // 결과 표시
            this.display.displaySnowLandData(processedData, this.calculator.getSnowLandThreshold());
            
        } catch (error) {
            console.error('강설(육상) 데이터 추출 중 오류 발생:', error);
            alert('강설(육상) 데이터 추출 중 오류가 발생했습니다: ' + error.message);
        }
    }

    // 풍속 데이터 추출
    async extractWindData(selectedStations) {
        try {
            console.log('풍속 데이터 추출 시작:', selectedStations);
            
            // 기상관측소만 필터링
            const windStations = selectedStations.filter(station => 
                station.category === '기상관측소'
            );

            if (windStations.length === 0) {
                alert('기상관측소가 선택되지 않았습니다.');
                return;
            }

            // 데이터 계산
            const processedData = await this.calculator.calculateWindData(windStations);
            
            // 결과 표시
            this.display.displayWindData(processedData, this.calculator.getWindThreshold());
            
        } catch (error) {
            console.error('풍속 데이터 추출 중 오류 발생:', error);
            alert('풍속 데이터 추출 중 오류가 발생했습니다: ' + error.message);
        }
    }

    // 안개 데이터 추출
    async extractFogData(selectedStations) {
        try {
            console.log('안개 데이터 추출 시작:', selectedStations);
            
            // 기상관측소만 필터링
            const fogStations = selectedStations.filter(station => 
                station.category === '기상관측소'
            );

            if (fogStations.length === 0) {
                alert('기상관측소가 선택되지 않았습니다.');
                return;
            }

            // 데이터 계산
            const processedData = await this.calculator.calculateFogData(fogStations);
            
            // 결과 표시
            this.display.displayFogData(processedData, this.calculator.getFogThreshold());
            
        } catch (error) {
            console.error('안개 데이터 추출 중 오류 발생:', error);
            alert('안개 데이터 추출 중 오류가 발생했습니다: ' + error.message);
        }
    }

    // 기상관측소 데이터 추출
    async extractWeatherData(selectedStations) {
        try {
            console.log('기상관측소 데이터 추출 시작:', selectedStations);
            
            // 기상관측소만 필터링
            const weatherStations = selectedStations.filter(station => 
                station.category === '기상관측소'
            );

            if (weatherStations.length === 0) {
                alert('기상관측소가 선택되지 않았습니다.');
                return;
            }

            // 데이터 계산
            const processedData = await this.calculator.calculateWeatherData(weatherStations);
            
            // 파랑/미세먼지 데이터도 함께 처리 (선택된 관측소에 따라)
            const waveStations = selectedStations.filter(station => 
                station.category === '파고부이관측소'
            );
            const dustStations = selectedStations.filter(station => 
                station.category === '황사관측소'
            );
            
            if (waveStations.length > 0) {
                console.log('파고 데이터 계산 중...');
                const waveData = await this.calculator.calculateWaveData(waveStations);
                processedData.wave = waveData;
            }
            
            if (dustStations.length > 0) {
                console.log('미세먼지 데이터 계산 중...');
                const dustData = await this.calculator.calculateDustData(dustStations);
                processedData.dust = dustData;
            }
            
            // 결과 표시 (관측소 정보도 함께 전달)
            this.display.displayWeatherData(processedData, selectedStations);
            
        } catch (error) {
            console.error('기상관측소 데이터 추출 중 오류 발생:', error);
            alert('기상관측소 데이터 추출 중 오류가 발생했습니다: ' + error.message);
        }
    }

    // 통합 데이터 추출 (파고 + 미세먼지)
    async extractAllData(selectedStations) {
        try {
            console.log('통합 데이터 추출 시작:', selectedStations);
            
            // 카테고리별로 필터링
            const waveStations = selectedStations.filter(station => 
                station.category === '파고부이관측소'
            );
            const dustStations = selectedStations.filter(station => 
                station.category === '황사관측소'
            );

            if (waveStations.length === 0 && dustStations.length === 0) {
                alert('파고부이관측소 또는 황사관측소가 선택되지 않았습니다.');
                return;
            }

            // 데이터 계산
            let allProcessedData = {};
            
            if (waveStations.length > 0) {
                console.log('파고 데이터 계산 중...');
                const waveData = await this.calculator.calculateWaveData(waveStations);
                allProcessedData.wave = waveData;
            }
            
            if (dustStations.length > 0) {
                console.log('미세먼지 데이터 계산 중...');
                const dustData = await this.calculator.calculateDustData(dustStations);
                allProcessedData.dust = dustData;
            }
            
            // 결과 표시 (통합, 관측소 정보도 함께 전달)
            this.display.displayAllData(allProcessedData, selectedStations);
            
        } catch (error) {
            console.error('통합 데이터 추출 중 오류 발생:', error);
            alert('통합 데이터 추출 중 오류가 발생했습니다: ' + error.message);
        }
    }

    // 전체 통합 데이터 추출 (파고 + 미세먼지 + 기상관측소)
    async extractAllWeatherData(selectedStations) {
        try {
            console.log('전체 통합 데이터 추출 시작:', selectedStations);
            
            // 카테고리별로 필터링
            const waveStations = selectedStations.filter(station => 
                station.category === '파고부이관측소'
            );
            const dustStations = selectedStations.filter(station => 
                station.category === '황사관측소'
            );
            const weatherStations = selectedStations.filter(station => 
                station.category === '기상관측소'
            );

            if (waveStations.length === 0 && dustStations.length === 0 && weatherStations.length === 0) {
                alert('선택된 관측소가 없습니다.');
                return;
            }

            // 데이터 계산
            let allProcessedData = {};
            
            if (waveStations.length > 0) {
                console.log('파고 데이터 계산 중...');
                const waveData = await this.calculator.calculateWaveData(waveStations);
                allProcessedData.wave = waveData;
            }
            
            if (dustStations.length > 0) {
                console.log('미세먼지 데이터 계산 중...');
                const dustData = await this.calculator.calculateDustData(dustStations);
                allProcessedData.dust = dustData;
            }
            
            if (weatherStations.length > 0) {
                console.log('기상관측소 데이터 계산 중...');
                const weatherData = await this.calculator.calculateWeatherData(weatherStations);
                allProcessedData.tempHigh = weatherData.tempHigh;
                allProcessedData.tempLow = weatherData.tempLow;
                allProcessedData.rain = weatherData.rain;
                allProcessedData.snowSea = weatherData.snowSea;
                allProcessedData.snowLand = weatherData.snowLand;
                allProcessedData.wind = weatherData.wind;
                allProcessedData.fog = weatherData.fog;
            }
            
            // 결과 표시 (전체 통합, 관측소 정보도 함께 전달)
            this.display.displayAllWeatherData(allProcessedData, selectedStations);
            
        } catch (error) {
            console.error('전체 통합 데이터 추출 중 오류 발생:', error);
            alert('전체 통합 데이터 추출 중 오류가 발생했습니다: ' + error.message);
        }
    }

    /**
     * 최신작업일수용 데이터만 계산 (새 창 없음). 통합 결과 창에서 사용.
     */
    async computeAllWeatherProcessedData(selectedStations) {
        const waveStations = selectedStations.filter(station =>
            station.category === '파고부이관측소'
        );
        const dustStations = selectedStations.filter(station =>
            station.category === '황사관측소'
        );
        const weatherStations = selectedStations.filter(station =>
            station.category === '기상관측소'
        );

        const allProcessedData = {};

        if (waveStations.length > 0) {
            allProcessedData.wave = await this.calculator.calculateWaveData(waveStations);
        }
        if (dustStations.length > 0) {
            allProcessedData.dust = await this.calculator.calculateDustData(dustStations);
        }
        if (weatherStations.length > 0) {
            const weatherData = await this.calculator.calculateWeatherData(weatherStations);
            allProcessedData.tempHigh = weatherData.tempHigh;
            allProcessedData.tempLow = weatherData.tempLow;
            allProcessedData.rain = weatherData.rain;
            allProcessedData.snowSea = weatherData.snowSea;
            allProcessedData.snowLand = weatherData.snowLand;
            allProcessedData.wind = weatherData.wind;
            allProcessedData.fog = weatherData.fog;
        }

        return allProcessedData;
    }

    // 임계값 설정 메서드들 (계산기와 표시기에 위임)
    setWaveThreshold(threshold) {
        this.calculator.setWaveThreshold(threshold);
        this.display.setWaveThreshold(threshold);
    }
    setDustThreshold(threshold) {
        this.calculator.setDustThreshold(threshold);
        this.display.setDustThreshold(threshold);
    }
    setTempHighThreshold(threshold) {
        this.calculator.setTempHighThreshold(threshold);
        this.display.setTempHighThreshold(threshold);
    }
    setTempLowThreshold(threshold) {
        this.calculator.setTempLowThreshold(threshold);
        this.display.setTempLowThreshold(threshold);
    }
    setRainThreshold(threshold) {
        this.calculator.setRainThreshold(threshold);
        this.display.setRainThreshold(threshold);
    }
    setSnowSeaThreshold(threshold) {
        this.calculator.setSnowSeaThreshold(threshold);
        this.display.setSnowSeaThreshold(threshold);
    }
    setSnowLandThreshold(threshold) {
        this.calculator.setSnowLandThreshold(threshold);
        this.display.setSnowLandThreshold(threshold);
    }
    setWindThreshold(threshold) {
        this.calculator.setWindThreshold(threshold);
        this.display.setWindThreshold(threshold);
    }
    setFogThreshold(threshold) {
        this.calculator.setFogThreshold(threshold);
        this.display.setFogThreshold(threshold);
    }

    // 현재 임계값 반환 메서드들 (계산기에서 가져옴)
    getWaveThreshold() { return this.calculator.getWaveThreshold(); }
    getDustThreshold() { return this.calculator.getDustThreshold(); }
    getTempHighThreshold() { return this.calculator.getTempHighThreshold(); }
    getTempLowThreshold() { return this.calculator.getTempLowThreshold(); }
    getRainThreshold() { return this.calculator.getRainThreshold(); }
    getSnowSeaThreshold() { return this.calculator.getSnowSeaThreshold(); }
    getSnowLandThreshold() { return this.calculator.getSnowLandThreshold(); }
    getWindThreshold() { return this.calculator.getWindThreshold(); }
    getFogThreshold() { return this.calculator.getFogThreshold(); }

    // 스프레드시트 ID 설정 메서드들
    setWaveSpreadsheetId(id) { this.calculator.setWaveSpreadsheetId(id); }
    setDustSpreadsheetId(id) { this.calculator.setDustSpreadsheetId(id); }
    setTempHighSpreadsheetId(id) { this.calculator.setTempHighSpreadsheetId(id); }
    setTempLowSpreadsheetId(id) { this.calculator.setTempLowSpreadsheetId(id); }
    setRainSpreadsheetId(id) { this.calculator.setRainSpreadsheetId(id); }
    setSnowSeaSpreadsheetId(id) { this.calculator.setSnowSeaSpreadsheetId(id); }
    setSnowLandSpreadsheetId(id) { this.calculator.setSnowLandSpreadsheetId(id); }
    setWindSpreadsheetId(id) { this.calculator.setWindSpreadsheetId(id); }
    setFogSpreadsheetId(id) { this.calculator.setFogSpreadsheetId(id); }
}

// 기존 API 호환성을 위한 별칭
class WaveDataExtractor extends WeatherDataExtractor {
    // 기존 코드와의 호환성을 위해 유지
}

// 전역 함수로 내보내기
window.extractWaveData = function(selectedStations) {
    const extractor = new WaveDataExtractor();
    return extractor.extractWaveData(selectedStations);
};

window.extractDustData = function(selectedStations) {
    const extractor = new WeatherDataExtractor();
    return extractor.extractDustData(selectedStations);
};

// 통합 데이터 추출 함수 (파고 + 미세먼지)
window.extractAllData = function(selectedStations) {
    const extractor = new WeatherDataExtractor();
    return extractor.extractAllData(selectedStations);
};

// 기상관측소 데이터 추출 함수
window.extractWeatherData = function(selectedStations) {
    const extractor = new WeatherDataExtractor();
    return extractor.extractWeatherData(selectedStations);
};

// 전체 통합 데이터 추출 함수 (파고 + 미세먼지 + 기상관측소)
window.extractAllWeatherData = function(selectedStations) {
    const extractor = new WeatherDataExtractor();
    return extractor.extractAllWeatherData(selectedStations);
};

// 사용 예시 (주석 처리)
/*
// 선택된 관측소 데이터 예시
const exampleStations = [
    {
        id: 1,
        name: "독도",
        code: "22441",
        category: "파고부이관측소",
        startYear: 2015,
        endYear: 2016
    },
    {
        id: 2,
        name: "안마도",
        code: "22462",
        category: "파고부이관측소", 
        startYear: 2017,
        endYear: 2018
    }
];

// 데이터 추출 실행
extractWaveData(exampleStations);
*/
