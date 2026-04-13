// 모든 기상 데이터 계산 전용 클래스
class WeatherDataCalculator {
    constructor() {
        // 각 데이터 타입별 임계값 설정 (실제 사용값으로 수정)
        this.waveThreshold = 0.8;           // 파고 임계값 (m)
        this.dustThreshold = 150;           // 미세먼지 임계값 (μg/m³)
        this.tempHighThreshold = 33;        // 최고기온 임계값 (°C) - 33°C 이상
        this.tempLowThreshold = -12;        // 최저기온 임계값 (°C) - -12°C 이하
        this.rainThreshold = 10;            // 강우 임계값 (mm)
        this.snowSeaThreshold = 5;          // 강설(해상) 임계값 (cm) - 실제 사용값
        this.snowLandThreshold = 1;         // 강설(육상) 임계값 (cm)
        this.windThreshold = 10;            // 풍속 임계값 (m/s)
        this.fogThreshold = 0;              // 안개 임계값 (시정거리 km) - 0초과로 사용

        // /data 폴더의 JSON 파일 매핑
        this.jsonFileMap = {
            // 기상관측소 기반 최신 데이터
            tempHigh: '(최신)최고기온.json',
            tempLow: '(최신)최저기온.json',
            rain: '(최신)강우.json',
            snowSea: '(최신)강설_해상.json',
            snowLand: '(최신)강설_육상.json',
            wind: '(최신)풍속.json',
            fog: '(최신)안개.json',

            // 황사관측소(미세먼지)
            dust: '(최신)미세먼지.json',

            // 파고부이관측소(파랑)
            wave: '(최신)파랑_최고유의파고_0.8이상.json'
        };

        // JSON 캐시 및 지점-년도 인덱스
        // key: 파일명, value: { raw, index: Map("STN-year" -> record) }
        this.jsonCache = new Map();
    }

    // 파고 데이터 계산 (년월 기반)
    async calculateWaveData(selectedStations) {
        try {
            console.log('파고 데이터 계산 시작:', selectedStations);
            
            const waveStations = selectedStations.filter(s => s.category === '파고부이관측소');
            if (waveStations.length === 0) {
                throw new Error('파고부이관측소가 선택되지 않았습니다.');
            }

            const results = [];
            for (const station of waveStations) {
                const period = SharedUtils.getStationPeriod(station);
                const { startYear, startMonth, endYear, endMonth } = period;

                for (let year = startYear; year <= endYear; year++) {
                    const rawCounts = await this.getMonthlyCountsFromJson('wave', station.code, year);
                    const monthlyCounts = {};
                    for (let m = 1; m <= 12; m++) {
                        if (SharedUtils.isMonthInStationRange(station, year, m)) {
                            monthlyCounts[m] = rawCounts[m];
                        } else {
                            monthlyCounts[m] = '-';
                        }
                    }
                    results.push({
                        station: station.code,
                        stationName: station.name,
                        year,
                        monthlyCounts
                    });
                }
            }
            console.log('파고 데이터 계산 완료:', results);
            return results;
        } catch (error) {
            console.error('파고 데이터 계산 중 오류 발생:', error);
            throw error;
        }
    }

    // 미세먼지 데이터 계산 (년월 기반)
    async calculateDustData(selectedStations) {
        try {
            console.log('미세먼지 데이터 계산 시작:', selectedStations);
            
            const dustStations = selectedStations.filter(s => s.category === '황사관측소');
            if (dustStations.length === 0) {
                throw new Error('황사관측소가 선택되지 않았습니다.');
            }

            const results = [];
            for (const station of dustStations) {
                const period = SharedUtils.getStationPeriod(station);
                const { startYear, endYear } = period;

                for (let year = startYear; year <= endYear; year++) {
                    const rawCounts = await this.getMonthlyCountsFromJson('dust', station.code, year);
                    const monthlyCounts = {};
                    for (let m = 1; m <= 12; m++) {
                        if (SharedUtils.isMonthInStationRange(station, year, m)) {
                            monthlyCounts[m] = rawCounts[m];
                        } else {
                            monthlyCounts[m] = '-';
                        }
                    }
                    results.push({
                        station: station.code,
                        stationName: station.name,
                        year,
                        monthlyCounts
                    });
                }
            }
            console.log('미세먼지 데이터 계산 완료:', results);
            return results;
        } catch (error) {
            console.error('미세먼지 데이터 계산 중 오류 발생:', error);
            throw error;
        }
    }

    // 기상관측소 데이터 계산 (통합)
    async calculateWeatherData(selectedStations) {
        try {
            console.log('기상관측소 데이터 계산 시작:', selectedStations);
            
            // 기상관측소만 필터링
            const weatherStations = selectedStations.filter(station => 
                station.category === '기상관측소'
            );

            if (weatherStations.length === 0) {
                throw new Error('기상관측소가 선택되지 않았습니다.');
            }

            // JSON 기반 데이터 처리
            const results = {
                tempHigh: [],
                tempLow: [],
                rain: [],
                snowSea: [],
                snowLand: [],
                wind: [],
                fog: []
            };

            for (const station of weatherStations) {
                const stationCode = station.code;
                const period = SharedUtils.getStationPeriod(station);
                const { startYear, endYear } = period;

                console.log(`기상 지점 ${stationCode} 처리 시작. 년도 범위: ${startYear} ~ ${endYear}`);

                for (let year = startYear; year <= endYear; year++) {
                    const tempHighRaw = await this.getMonthlyCountsFromJson('tempHigh', stationCode, year);
                    const tempLowRaw = await this.getMonthlyCountsFromJson('tempLow', stationCode, year);
                    const rainRaw = await this.getMonthlyCountsFromJson('rain', stationCode, year);
                    const snowSeaRaw = await this.getMonthlyCountsFromJson('snowSea', stationCode, year);
                    const snowLandRaw = await this.getMonthlyCountsFromJson('snowLand', stationCode, year);
                    const windRaw = await this.getMonthlyCountsFromJson('wind', stationCode, year);
                    const fogRaw = await this.getMonthlyCountsFromJson('fog', stationCode, year);

                    const filterByRange = (raw) => {
                        const mc = {};
                        for (let m = 1; m <= 12; m++) {
                            mc[m] = SharedUtils.isMonthInStationRange(station, year, m) ? raw[m] : '-';
                        }
                        return mc;
                    };

                    results.tempHigh.push({ station: stationCode, stationName: station.name, year, monthlyCounts: filterByRange(tempHighRaw) });
                    results.tempLow.push({ station: stationCode, stationName: station.name, year, monthlyCounts: filterByRange(tempLowRaw) });
                    results.rain.push({ station: stationCode, stationName: station.name, year, monthlyCounts: filterByRange(rainRaw) });
                    results.snowSea.push({ station: stationCode, stationName: station.name, year, monthlyCounts: filterByRange(snowSeaRaw) });
                    results.snowLand.push({ station: stationCode, stationName: station.name, year, monthlyCounts: filterByRange(snowLandRaw) });
                    results.wind.push({ station: stationCode, stationName: station.name, year, monthlyCounts: filterByRange(windRaw) });
                    results.fog.push({ station: stationCode, stationName: station.name, year, monthlyCounts: filterByRange(fogRaw) });
                }
            }

            console.log('기상관측소 데이터 계산 완료:', results);
            return results;
            
        } catch (error) {
            console.error('기상관측소 데이터 계산 중 오류 발생:', error);
            throw error;
        }
    }

    // 최고기온 데이터 계산
    async calculateTempHighData(selectedStations) {
        const weatherData = await this.calculateWeatherData(selectedStations);
        return weatherData.tempHigh || [];
    }

    // 최저기온 데이터 계산
    async calculateTempLowData(selectedStations) {
        const weatherData = await this.calculateWeatherData(selectedStations);
        return weatherData.tempLow || [];
    }

    // 강우 데이터 계산
    async calculateRainData(selectedStations) {
        const weatherData = await this.calculateWeatherData(selectedStations);
        return weatherData.rain || [];
    }

    // 강설(해상) 데이터 계산
    async calculateSnowSeaData(selectedStations) {
        const weatherData = await this.calculateWeatherData(selectedStations);
        return weatherData.snowSea || [];
    }

    // 강설(육상) 데이터 계산
    async calculateSnowLandData(selectedStations) {
        const weatherData = await this.calculateWeatherData(selectedStations);
        return weatherData.snowLand || [];
    }

    // 풍속 데이터 계산
    async calculateWindData(selectedStations) {
        const weatherData = await this.calculateWeatherData(selectedStations);
        return weatherData.wind || [];
    }

    // 안개 데이터 계산
    async calculateFogData(selectedStations) {
        const weatherData = await this.calculateWeatherData(selectedStations);
        return weatherData.fog || [];
    }

    // JSON 파일 로더 (data 폴더 기준, 캐시 + 지점/년도 인덱스)
    async loadJsonFileForType(typeKey) {
        const fileName = this.jsonFileMap[typeKey];
        if (!fileName) {
            throw new Error(`JSON 파일 매핑이 존재하지 않습니다: ${typeKey}`);
        }

        if (this.jsonCache.has(fileName)) {
            return this.jsonCache.get(fileName);
        }

        const response = await fetch(`data/${fileName}`);
        if (!response.ok) {
            throw new Error(`JSON 파일 로드 실패: ${fileName}`);
        }

        const jsonData = await response.json();

        // 지점-년도 기준 인덱스 생성
        const index = new Map();
        if (jsonData && Array.isArray(jsonData.data)) {
            jsonData.data.forEach(row => {
                const stn = row.STN;
                const yr = row.year;
                if (stn !== undefined && yr !== undefined) {
                    index.set(`${stn}-${yr}`, row);
                }
            });
        }

        const packaged = { raw: jsonData, index };
        this.jsonCache.set(fileName, packaged);
        return packaged;
    }

    // JSON에서 특정 지점/년도 월별 카운트 추출
    async getMonthlyCountsFromJson(typeKey, stationCode, year) {
        const { raw, index } = await this.loadJsonFileForType(typeKey);

        const key = `${stationCode}-${year}`;
        const record = index.get(key);

        const monthlyCounts = {};
        for (let month = 1; month <= 12; month++) {
            const k = `${month}월`;
            let value = 0;

            if (record && record[k] !== undefined && record[k] !== null && record[k] !== '') {
                const numeric = parseFloat(record[k]);
                if (!isNaN(numeric) && numeric >= 0) {
                    value = numeric;
                }
            }

            monthlyCounts[month] = value;
        }

        return monthlyCounts;
    }

    // 기상관측소 데이터 처리 (기존 스프레드시트 로직은 JSON 기반으로 대체됨 - 더 이상 사용하지 않음)
    async processWeatherData(weatherStations) {
        const results = {
            tempHigh: [],
            tempLow: [],
            rain: [],
            snowSea: [],
            snowLand: [],
            wind: [],
            fog: []
        };
        
        // 각 선택된 관측소별로 처리
        for (const station of weatherStations) {
            console.log('기상관측소 데이터 구조:', station);
            const stationCode = station.code;
            const startYear = station.customStartYear || station.str;
            const endYear = station.customEndYear || station.end
                || (typeof window !== 'undefined' && typeof window.DATA_COVERAGE_END_YEAR === 'number'
                    ? window.DATA_COVERAGE_END_YEAR
                    : new Date().getFullYear());
            
            console.log(`지점 ${stationCode} 처리 시작. 년도 범위: ${startYear} ~ ${endYear}`);
            
            // 년도별로 처리
            for (let year = startYear; year <= endYear; year++) {
                try {
                    // 해당 년도 시트에서 데이터 가져오기
                    const yearData = await this.fetchSpreadsheetData(this.spreadsheetIds.weather, year.toString());
                    
                    if (yearData && yearData.length > 1) {
                        // 헤더 제거 (첫 번째 행)
                        const dataRows = yearData.slice(1);
                        
                        // 해당 지점의 데이터만 필터링
                        const stationData = dataRows.filter(row => {
                            if (row.length < 9) return false;
                            return row[1] === stationCode; // STN 컬럼 (두 번째 컬럼)
                        });
                        
                        console.log(`${stationCode} ${year}년 데이터:`, stationData.length, '행');
                        
                        // 각 데이터 타입별로 처리 (생성자의 임계값 사용)
                        const tempHighData = this.processWeatherYearData(stationData, year, this.tempHighThreshold, 3); // TA_MAX 컬럼 (4번째 컬럼)
                        const tempLowData = this.processWeatherYearData(stationData, year, this.tempLowThreshold, 2, false, true); // TA_MIN 컬럼 (3번째 컬럼) - 이하 조건
                        const rainData = this.processWeatherYearData(stationData, year, this.rainThreshold, 4); // RN_DAY 컬럼 (5번째 컬럼)
                        const snowSeaData = this.processWeatherYearData(stationData, year, this.snowSeaThreshold, 6); // SD_NEW 컬럼 (7번째 컬럼)
                        const snowLandData = this.processWeatherYearData(stationData, year, this.snowLandThreshold, 6); // SD_NEW 컬럼 (7번째 컬럼)
                        const windData = this.processWeatherYearData(stationData, year, this.windThreshold, 5); // WS_MAX 컬럼 (6번째 컬럼)
                        const fogData = this.processWeatherYearData(stationData, year, this.fogThreshold, 8, true); // FG_DUR 컬럼 (9번째 컬럼) - 0초과 처리
                        
                        // 결과에 추가
                        results.tempHigh.push({ station: stationCode, year: year, monthlyCounts: tempHighData });
                        results.tempLow.push({ station: stationCode, year: year, monthlyCounts: tempLowData });
                        results.rain.push({ station: stationCode, year: year, monthlyCounts: rainData });
                        results.snowSea.push({ station: stationCode, year: year, monthlyCounts: snowSeaData });
                        results.snowLand.push({ station: stationCode, year: year, monthlyCounts: snowLandData });
                        results.wind.push({ station: stationCode, year: year, monthlyCounts: windData });
                        results.fog.push({ station: stationCode, year: year, monthlyCounts: fogData });
                        
                        console.log(`${stationCode} ${year}년 처리 완료`);
                    } else {
                        console.log(`${stationCode} ${year}년 데이터 없음`);
                    }
                } catch (error) {
                    console.log(`${stationCode} ${year}년 데이터 처리 실패:`, error.message);
                }
            }
        }
        
        console.log('최종 기상관측소 계산 결과:', results);
        return results;
    }

    // 기상관측소 년도 데이터 처리
    processWeatherYearData(stationData, targetYear, threshold, dataColumn, useGreaterThan = false, useLessThanOrEqual = false) {
        const monthlyCounts = {};
        
        // 월별 카운트 초기화
        for (let month = 1; month <= 12; month++) {
            monthlyCounts[month] = 0;
        }
        
        console.log(`${targetYear}년 기상관측소 데이터 처리 시작. 총 ${stationData.length}개 행 확인`);
        
        // 해당 년도의 데이터만 필터링하고 처리
        stationData.forEach((row, index) => {
            if (row.length < 9) return;
            
            const dateStr = row[0]; // TM 컬럼 (날짜)
            const dataValue = parseFloat(row[dataColumn]); // 데이터 값
            
            // 날짜 파싱 (yyyymmdd 형식)
            if (dateStr && dateStr.length === 8) {
                const year = parseInt(dateStr.substring(0, 4));
                const month = parseInt(dateStr.substring(4, 6));
                
                // 해당 년도이고 데이터가 임계값 조건을 만족하는 경우
                let meetsThreshold = false;
                if (useGreaterThan) {
                    // 0초과 조건 (안개용)
                    meetsThreshold = !isNaN(dataValue) && dataValue > threshold;
                } else if (useLessThanOrEqual) {
                    // 이하 조건 (최저기온용)
                    meetsThreshold = !isNaN(dataValue) && dataValue <= threshold;
                } else {
                    // 이상 조건 (다른 모든 데이터용)
                    meetsThreshold = !isNaN(dataValue) && dataValue >= threshold;
                }
                
                if (year === targetYear && meetsThreshold) {
                    monthlyCounts[month]++;
                }
            }
        });
        
        console.log(`${targetYear}년 월별 카운트 결과:`, monthlyCounts);
        return monthlyCounts;
    }

    // 파고 데이터 처리 및 월별 카운트 (기존 로직 유지)
    processWaveData(rawData, waveStations) {
        const results = [];
        
        // 헤더 제거 (첫 번째 행)
        const dataRows = rawData.slice(1);
        
        // 각 선택된 관측소별로 처리
        waveStations.forEach(station => {
            console.log('관측소 데이터 구조:', station);
            const stationCode = station.code;
            const startYear = station.customStartYear || station.startYear;
            const endYear = station.customEndYear || station.endYear;
            
            // 해당 지점의 데이터만 필터링
            const stationData = dataRows.filter(row => {
                if (row.length < 3) return false;
                return row[0] === stationCode; // 지점 코드 매칭
            });
            
            console.log(`지점 ${stationCode} 데이터:`, stationData.length, '행');
            console.log(`처리할 년도 범위: ${startYear} ~ ${endYear}`);
            
            // 년도별로 처리 (데이터가 없어도 모든 년도에 대해 결과 생성)
            for (let year = startYear; year <= endYear; year++) {
                const yearData = this.processYearData(stationData, year, this.waveThreshold, 2); // 컬럼 2: 최고유의파고
                results.push({
                    station: stationCode,
                    year: year,
                    monthlyCounts: yearData
                });
                console.log(`${stationCode} ${year}년 처리 완료:`, yearData);
            }
        });
        
        console.log('최종 파고 계산 결과:', results);
        return results;
    }

    // 미세먼지 데이터 처리 및 월별 카운트
    processDustData(rawData, dustStations) {
        const results = [];
        
        // 헤더 제거 (첫 번째 행)
        const dataRows = rawData.slice(1);
        
        // 각 선택된 관측소별로 처리
        dustStations.forEach(station => {
            console.log('황사관측소 데이터 구조:', station);
            const stationCode = station.code;
            const startYear = station.customStartYear || station.startYear;
            const endYear = station.customEndYear || station.endYear;
            
            // 해당 지점의 데이터만 필터링
            const stationData = dataRows.filter(row => {
                if (row.length < 3) return false;
                return row[0] === stationCode; // 지점 코드 매칭
            });
            
            console.log(`지점 ${stationCode} 데이터:`, stationData.length, '행');
            console.log(`처리할 년도 범위: ${startYear} ~ ${endYear}`);
            
            // 년도별로 처리 (데이터가 없어도 모든 년도에 대해 결과 생성)
            for (let year = startYear; year <= endYear; year++) {
                const yearData = this.processYearData(stationData, year, this.dustThreshold, 3); // 컬럼 3: 미세먼지농도
                results.push({
                    station: stationCode,
                    year: year,
                    monthlyCounts: yearData
                });
                console.log(`${stationCode} ${year}년 처리 완료:`, yearData);
            }
        });
        
        console.log('최종 미세먼지 계산 결과:', results);
        return results;
    }

    // 특정 년도의 데이터를 월별로 처리 (공통 메서드)
    processYearData(stationData, targetYear, threshold, dataColumn) {
        const monthlyCounts = {};
        
        // 월별 카운트 초기화
        for (let month = 1; month <= 12; month++) {
            monthlyCounts[month] = 0;
        }
        
        console.log(`${targetYear}년 데이터 처리 시작. 총 ${stationData.length}개 행 확인`);
        
        // 해당 년도의 데이터만 필터링하고 처리
        stationData.forEach((row, index) => {
            if (row.length < 3) return;
            
            const dateStr = row[1]; // 일시
            const dataValue = parseFloat(row[dataColumn]); // 데이터 값
            
            // 날짜 파싱
            const date = new Date(dateStr);
            const year = date.getFullYear();
            const month = date.getMonth() + 1; // 0부터 시작하므로 +1
            
            // 디버깅을 위한 로그 (처음 몇 개만)
            if (index < 5) {
                console.log(`데이터 샘플 ${index + 1}:`, {
                    dateStr,
                    parsedDate: date,
                    year,
                    month,
                    dataValue,
                    isTargetYear: year === targetYear,
                    isAboveThreshold: dataValue >= threshold
                });
            }
            
            // 해당 년도이고 데이터가 임계값 이상인 경우
            if (year === targetYear && dataValue >= threshold) {
                monthlyCounts[month]++;
            }
        });
        
        console.log(`${targetYear}년 월별 카운트 결과:`, monthlyCounts);
        return monthlyCounts;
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

    // 스프레드시트 ID 설정 메서드들
    setWaveSpreadsheetId(id) { this.spreadsheetIds.wave = id; }
    setDustSpreadsheetId(id) { this.spreadsheetIds.dust = id; }
    setTempHighSpreadsheetId(id) { this.spreadsheetIds.tempHigh = id; }
    setTempLowSpreadsheetId(id) { this.spreadsheetIds.tempLow = id; }
    setRainSpreadsheetId(id) { this.spreadsheetIds.rain = id; }
    setSnowSeaSpreadsheetId(id) { this.spreadsheetIds.snowSea = id; }
    setSnowLandSpreadsheetId(id) { this.spreadsheetIds.snowLand = id; }
    setWindSpreadsheetId(id) { this.spreadsheetIds.wind = id; }
    setFogSpreadsheetId(id) { this.spreadsheetIds.fog = id; }
}

// 전역 함수로 내보내기
window.WeatherDataCalculator = WeatherDataCalculator;
