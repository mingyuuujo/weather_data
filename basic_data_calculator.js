// 기초자료산정 전용 계산 클래스
class BasicDataCalculator {
    constructor() {
        this.utils = new SharedUtils();
        
        // 데이터 캐싱 시스템
        this.dataCache = new Map();
        this.cacheStats = {
            hits: 0,
            misses: 0,
            totalRequests: 0
        };
        
        // 기초자료산정 17개 탭 설정
        this.basicDataTypes = {
            '기온(평균)': {
                column: 3, // D행
                unit: '°C',
                description: '기온 평균값',
                decimalPlaces: 1
            },
            '기온(평균최저)': {
                column: 5, // F행
                unit: '°C',
                description: '기온 평균최저값',
                decimalPlaces: 1
            },
            '기온(평균최고)': {
                column: 4, // E행
                unit: '°C',
                description: '기온 평균최고값',
                decimalPlaces: 1
            },
            '기온(최저)': {
                column: 7, // H행
                unit: '°C',
                description: '기온 최저값',
                decimalPlaces: 1
            },
            '기온(최고)': {
                column: 6, // G행
                unit: '°C',
                description: '기온 최고값',
                decimalPlaces: 1
            },
            '기압(평균해면)': {
                column: 11, // L행
                unit: 'hPa',
                description: '기압 평균해면값',
                decimalPlaces: 1
            },
            '최저기압': {
                column: 13, // N행
                unit: 'hPa',
                description: '최저기압값',
                decimalPlaces: 1
            },
            '최고기압': {
                column: 12, // M행
                unit: 'hPa',
                description: '최고기압값',
                decimalPlaces: 1
            },
            '상대습도(평균상대습도)': {
                column: 22, // W행
                unit: '%',
                description: '상대습도 평균값',
                decimalPlaces: 1
            },
            '상대습도(최소)': {
                column: 23, // X행
                unit: '%',
                description: '상대습도 최소값',
                decimalPlaces: 1
            },
            '강수량(평균강수량)': {
                column: 25, // Z행
                unit: 'mm',
                description: '강수량 평균값',
                decimalPlaces: 1
            },
            '강수량(일최대)': {
                column: 26, // AA행
                unit: 'mm',
                description: '강수량 일최대값',
                decimalPlaces: 1
            },
            '강수량(시간최대)': {
                column: 27, // AB행
                unit: 'mm',
                description: '강수량 시간최대값',
                decimalPlaces: 1
            },
            '평균풍속': {
                column: 38, // AM행
                unit: 'm/s',
                description: '평균풍속값',
                decimalPlaces: 1
            }
        };
        
        // 풍속/풍향 관련 탭
        this.windDataTypes = {
            '최대풍속및풍향': {
                description: '최대풍속과 풍향',
                unit: 'm/s / 방위',
                windSpeedColumn: 39, // AN행 풍속
                windDirectionColumn: 41 // AP행 풍향
            },
            '순간최대풍속및풍향': {
                description: '순간최대풍속과 풍향',
                unit: 'm/s / 방위',
                windSpeedColumn: 40, // AO행 풍속
                windDirectionColumn: 42 // AQ행 풍향
            },
            '풍향별최대풍속': {
                description: '풍향별 최대풍속',
                unit: 'm/s'
            }
        };
        
        // 풍향 매핑 (숫자 -> 방위명)
        this.windDirectionMap = {
            20: "NNE", 50: "NE", 70: "ENE", 90: "E", 110: "ESE", 140: "SE",
            160: "SSE", 180: "S", 200: "SSW", 230: "SW", 250: "WSW", 270: "W",
            290: "WNW", 320: "NW", 340: "NNW", 360: "N"
        };
        
        // 풍향별 최대풍속용 풍향 매핑 (다른 형식)
        this.windDirectionMaxMap = {
            2: "NNE", 5: "NE", 7: "ENE", 9: "E", 11: "ESE", 14: "SE",
            16: "SSE", 18: "S", 20: "SSW", 23: "SW", 25: "WSW", 27: "W",
            29: "WNW", 32: "NW", 34: "NNW", 36: "N"
        };

        // JSON 파일 매핑 (data 폴더 기준)
        this.jsonFileMap = {
            // 기초 기온/강수/습도/기압
            '기온(평균)': '(기초)평균기온.json',
            '기온(평균최저)': '(기초)평균최저기온.json',
            '기온(평균최고)': '(기초)평균최고기온.json',
            '기온(최저)': '(기초)최저기온.json',
            '기온(최고)': '(기초)최고기온.json',
            '기압(평균해면)': '(기초)평균해면기압.json',
            '최저기압': '(기초)최저해면기압.json',
            '최고기압': '(기초)최고해면기압.json',
            '상대습도(평균상대습도)': '(기초)평균상대습도.json',
            '상대습도(최소)': '(기초)최소상대습도.json',
            '강수량(평균강수량)': '(기초)월평균강수량.json',
            '강수량(일최대)': '(기초)일최다강수량.json',
            '강수량(시간최대)': '(기초)1시간최다강수량.json',
            '평균풍속': '(기초)평균풍속.json',

            // 풍속/풍향 관련
            '최대풍속및풍향': '(기초)최대풍속_및_풍향.json',
            '순간최대풍속및풍향': '(기초)순간최대풍속_및_풍향.json',
            '풍향별최대풍속': '(기초)풍향별 최대풍속.json'
        };

        // JSON 파일 캐시 (파일 단위)
        this.jsonFileCache = new Map();

        // 통계 계산 방법
        this.statisticalMethods = {
            '평균값': 'calculateMean',
            '최대값': 'calculateMax',
            '최소값': 'calculateMin',
            '표준편차': 'calculateStdDev',
            '중간값': 'calculateMedian',
            '합계': 'calculateSum'
        };
    }

    // JSON 파일 로더 (data 폴더 기준, 파일 단위 캐시)
    async loadJsonFileForDataType(dataType) {
        const fileName = this.jsonFileMap[dataType];
        if (!fileName) {
            throw new Error(`JSON 파일 매핑이 존재하지 않습니다: ${dataType}`);
        }

        if (this.jsonFileCache.has(fileName)) {
            return this.jsonFileCache.get(fileName);
        }

        const response = await fetch(`data/${fileName}`);
        if (!response.ok) {
            throw new Error(`JSON 파일 로드 실패: ${fileName}`);
        }

        const jsonData = await response.json();
        this.jsonFileCache.set(fileName, jsonData);
        return jsonData;
    }

    // 캐시에서 데이터 가져오기
    async getCachedData(stationCode, year, dataType = 'basic') {
        const cacheKey = `${stationCode}-${year}-${dataType}`;
        this.cacheStats.totalRequests++;
        
        if (this.dataCache.has(cacheKey)) {
            this.cacheStats.hits++;
            console.log(`캐시 히트: ${cacheKey}`);
            return this.dataCache.get(cacheKey);
        }
        
        this.cacheStats.misses++;
        console.log(`캐시 미스: ${cacheKey}`);
        
        let data;
        if (dataType === 'windDirection') {
            // 풍향별최대풍속 데이터
            data = await this.fetchWindDirectionData(stationCode, year);
        } else {
            // 기본 데이터
            data = await this.fetchBasicData(stationCode, year);
        }
        
        // 캐시에 저장
        this.dataCache.set(cacheKey, data);
        return data;
    }

    // 기본 데이터 가져오기 (구글 스프레드시트 -> JSON 기반으로 변경됨)

    // 풍향별최대풍속 데이터 가져오기
    async fetchWindDirectionData(stationCode, year) {
        const spreadsheetId = this.windDirectionSpreadsheetIds[year];
        if (!spreadsheetId) {
            throw new Error(`${year}년 풍향별최대풍속 데이터가 없습니다.`);
        }
        
        const yearData = await this.utils.fetchSpreadsheetData(
            spreadsheetId, year.toString()
        );
        
        if (!yearData || yearData.length < 2) {
            throw new Error(`${year}년 풍향별최대풍속 데이터가 없습니다.`);
        }
        
        const dataRows = yearData.slice(1);
        return dataRows.filter(row => {
            if (row.length < 4) return false;
            const rowStationCode = row[1];
            return rowStationCode == stationCode;
        });
    }

    // 캐시 통계 출력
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
        console.log('데이터 캐시가 초기화되었습니다.');
    }

    // 기초자료산정 메인 함수
    async calculateBasicStatistics(stations) {
        try {
            console.log('기초자료산정 시작:', stations);
            
            // 기상관측소만 필터링
            const weatherStations = SharedUtils.filterWeatherStations(stations);
            
            if (weatherStations.length === 0) {
                throw new Error('기상관측소가 선택되지 않았습니다.');
            }
            
            const results = {
                stations: weatherStations,
                basicDataResults: {}
            };
            
            // 기본 데이터 탭들을 병렬로 처리
            console.log('기본 데이터 탭들 병렬 처리 시작...');
            const basicDataPromises = Object.entries(this.basicDataTypes).map(async ([dataType, config]) => {
                console.log(`${dataType} 기초자료 계산 시작`);
                const dataResults = await this.calculateBasicDataForType(
                    weatherStations, dataType, config
                );
                return { dataType, config, results: dataResults };
            });
            
            // 풍속/풍향 관련 탭들을 병렬로 처리
            console.log('풍속/풍향 데이터 탭들 병렬 처리 시작...');
            const windDataPromises = Object.entries(this.windDataTypes).map(async ([dataType, config]) => {
                console.log(`${dataType} 기초자료 계산 시작`);
                const dataResults = await this.calculateWindDataForType(
                    weatherStations, dataType, config
                );
                return { dataType, config, results: dataResults };
            });
            
            // 모든 탭들을 병렬로 실행
            const allPromises = [...basicDataPromises, ...windDataPromises];
            const allResults = await Promise.all(allPromises);
            
            // 결과를 results 객체에 저장
            allResults.forEach(({ dataType, config, results: dataResults }) => {
                results.basicDataResults[dataType] = {
                    config: config,
                    results: dataResults
                };
            });
            
            // 캐시 통계 출력
            this.logCacheStats();
            
            console.log('기초자료산정 완료:', results);
            return results;
            
        } catch (error) {
            console.error('기초자료산정 중 오류 발생:', error);
            throw error;
        }
    }

    // 특정 기초자료에 대한 통계 계산 (년월 기반)
    async calculateBasicDataForType(stations, dataType, config) {
        const results = [];
        
        for (const station of stations) {
            const stationCode = station.code;
            const stationName = station.name;
            const period = SharedUtils.getStationPeriod(station);
            const { startYear, endYear } = period;
            
            console.log(`${stationName}(${stationCode}) ${dataType} 기초자료 계산: ${startYear}년 ${period.startMonth}월 ~ ${endYear}년 ${period.endMonth}월`);
            
            const stationResults = {
                stationCode: stationCode,
                stationName: stationName,
                dataType: dataType,
                yearData: {}
            };
            
            for (let year = startYear; year <= endYear; year++) {
                try {
                    let yearData = await this.processBasicDataYearData(
                        stationCode, year, config, dataType
                    );
                    if (yearData && yearData.monthlyData) {
                        for (let m = 1; m <= 12; m++) {
                            if (!SharedUtils.isMonthInStationRange(station, year, m)) {
                                yearData.monthlyData[m] = { value: '-', mean: '-', count: 0 };
                            }
                        }
                    }
                    stationResults.yearData[year] = yearData;
                    console.log(`${stationCode} ${year}년 ${dataType} 처리 완료`);
                } catch (error) {
                    console.log(`${stationCode} ${year}년 ${dataType} 처리 실패:`, error.message);
                    stationResults.yearData[year] = {
                        statistics: {},
                        monthlyData: {},
                        error: error.message
                    };
                }
            }
            
            results.push(stationResults);
        }
        
        return results;
    }

    // JSON 기초자료에서 특정 지점/년도 데이터 추출
    async getBasicJsonYearData(stationCode, year, dataType, config) {
        const jsonData = await this.loadJsonFileForDataType(dataType);
        const rows = Array.isArray(jsonData.data) ? jsonData.data : [];

        const record = rows.find(row => row.STN == stationCode && row.year === year);
        if (!record) {
            throw new Error(`지점 ${stationCode}의 ${year}년 ${dataType} JSON 데이터가 없습니다.`);
        }

        const monthlyData = {};
        const values = [];

        for (let month = 1; month <= 12; month++) {
            const key = `${month}월`;
            const rawValue = record[key];

            if (typeof rawValue === 'number' && !isNaN(rawValue)) {
                monthlyData[month] = {
                    mean: rawValue,
                    value: rawValue,
                    count: 1
                };
                values.push(rawValue);
            } else {
                monthlyData[month] = {
                    mean: 0,
                    value: 0,
                    count: 0
                };
            }
        }

        let statistics = {
            mean: 0,
            max: 0,
            min: 0,
            stdDev: 0,
            median: 0,
            range: 0,
            count: values.length
        };

        if (values.length > 0) {
            const stats = SharedUtils.calculateStatistics(values);
            const median = this.calculateMedian(values);
            statistics = {
                mean: stats.mean,
                max: stats.max,
                min: stats.min,
                stdDev: stats.stdDev,
                median: median,
                range: stats.max - stats.min,
                count: values.length
            };
        }

        return {
            statistics,
            monthlyData,
            dataCount: values.length
        };
    }

    // 특정 년도의 기초자료 데이터 처리 (JSON 기반)
    async processBasicDataYearData(stationCode, year, config, dataType) {
        try {
            const yearData = await this.getBasicJsonYearData(
                stationCode,
                year,
                dataType,
                config
            );

            return yearData;
        } catch (error) {
            console.error(`${stationCode} ${year}년 기초자료 처리 중 오류:`, error);
            throw error;
        }
    }

    // 기초자료 통계 계산
    calculateBasicDataStatistics(stationData, targetYear, config) {
        const allValues = [];
        
        // 해당 년도의 모든 데이터 값 수집
        stationData.forEach(row => {
            if (row.length < 40) return;
            
            const dateStr = row[2]; // 일시 컬럼 (C행)
            const dataValue = parseFloat(row[config.column]); // 데이터 값
            
            // 날짜 파싱 (예: "1월-95" -> 1995, "10월-12" -> 2012)
            const year = this.parseYearFromDateString(dateStr);
            if (year !== null) {
                // 해당 년도이고 유효한 데이터인 경우
                if (year === targetYear && !isNaN(dataValue) && dataValue !== null) {
                    allValues.push(dataValue);
                }
            }
        });
        
        // 통계 계산
        const statistics = SharedUtils.calculateStatistics(allValues);
        
        // 추가 통계 계산
        statistics.median = this.calculateMedian(allValues);
        statistics.range = statistics.max - statistics.min;
        statistics.validCount = allValues.length;
        
        // 소수점 자리수 조정
        Object.keys(statistics).forEach(key => {
            if (typeof statistics[key] === 'number') {
                statistics[key] = Math.round(statistics[key] * Math.pow(10, config.decimalPlaces)) / Math.pow(10, config.decimalPlaces);
            }
        });
        
        console.log(`${targetYear}년 기초자료 통계 결과:`, statistics);
        return statistics;
    }

    // 월별 기초자료 데이터 집계
    aggregateMonthlyBasicData(stationData, targetYear, config) {
        const monthlyData = {};
        
        // 월별 초기화
        for (let month = 1; month <= 12; month++) {
            monthlyData[month] = [];
        }
        
        // 해당 년도의 데이터를 월별로 분류
        stationData.forEach(row => {
            if (row.length < 40) return;
            
            const dateStr = row[2]; // 일시 컬럼 (C행)
            const dataValue = parseFloat(row[config.column]); // 데이터 값
            
            // 날짜 파싱 (예: "1월-95" -> 1995, 1)
            const year = this.parseYearFromDateString(dateStr);
            const month = this.parseMonthFromDateString(dateStr);
            if (year !== null && month !== null) {
                
                // 해당 년도이고 유효한 데이터인 경우
                if (year === targetYear && !isNaN(dataValue) && dataValue !== null) {
                    monthlyData[month].push(dataValue);
                }
            }
        });
        
        // 월별 통계 계산
        const monthlyStatistics = {};
        for (let month = 1; month <= 12; month++) {
            const monthValues = monthlyData[month];
            if (monthValues.length > 0) {
                const stats = SharedUtils.calculateStatistics(monthValues);
                stats.median = this.calculateMedian(monthValues);
                stats.range = stats.max - stats.min;
                
                // 소수점 자리수 조정
                Object.keys(stats).forEach(key => {
                    if (typeof stats[key] === 'number') {
                        stats[key] = Math.round(stats[key] * Math.pow(10, config.decimalPlaces)) / Math.pow(10, config.decimalPlaces);
                    }
                });
                
                monthlyStatistics[month] = stats;
            } else {
                monthlyStatistics[month] = {
                    count: 0,
                    sum: 0,
                    mean: 0,
                    min: 0,
                    max: 0,
                    stdDev: 0,
                    median: 0,
                    range: 0
                };
            }
        }
        
        return monthlyStatistics;
    }

    // JSON 기반 풍속/풍향 데이터 (최대풍속및풍향, 순간최대풍속및풍향) 추출
    async getWindSpeedDirectionJsonYearData(stationCode, year, dataType) {
        const jsonData = await this.loadJsonFileForDataType(dataType);
        const stationKey = stationCode.toString();
        const stationObj = jsonData[stationKey];

        if (!stationObj) {
            throw new Error(`지점 ${stationCode}의 ${dataType} JSON 데이터가 없습니다.`);
        }

        const yearKey = year.toString();
        const yearObj = stationObj[yearKey];
        if (!yearObj) {
            throw new Error(`지점 ${stationCode}의 ${year}년 ${dataType} JSON 데이터가 없습니다.`);
        }

        const isInstant = dataType === '순간최대풍속및풍향';
        const speedKey = isInstant ? '순간최대풍속' : '최대풍속';
        const dirKey = isInstant ? '순간최대풍향' : '최대풍향';

        const monthlyData = {};
        const allSpeedValues = [];
        const yearlyDirectionCounts = {};

        for (let month = 1; month <= 12; month++) {
            const monthKey = `${month}월`;
            const monthEntry = yearObj[monthKey] || {};

            const speed = typeof monthEntry[speedKey] === 'number' ? monthEntry[speedKey] : 0;
            const direction = typeof monthEntry[dirKey] === 'string' ? monthEntry[dirKey] : 'N';

            let count = 0;
            if (speed !== null && !isNaN(speed) && speed !== 0) {
                allSpeedValues.push(speed);
                count = 1;
            }

            const windSpeedStats = {
                count: count,
                sum: speed,
                mean: speed,
                min: speed,
                max: speed,
                stdDev: 0,
                median: speed,
                range: 0
            };

            const directionCounts = {};
            if (count === 1) {
                directionCounts[direction] = 1;
                yearlyDirectionCounts[direction] = (yearlyDirectionCounts[direction] || 0) + 1;
            }

            monthlyData[month] = {
                windSpeed: windSpeedStats,
                windDirection: {
                    directionCounts: directionCounts,
                    mostFrequent: direction,
                    totalCount: count
                },
                validCount: count
            };
        }

        // 연간 풍속 통계
        let windSpeedStatsYear = {
            mean: 0,
            max: 0,
            min: 0,
            stdDev: 0,
            median: 0,
            range: 0,
            validCount: 0
        };

        if (allSpeedValues.length > 0) {
            const stats = SharedUtils.calculateStatistics(allSpeedValues);
            const median = this.calculateMedian(allSpeedValues);
            windSpeedStatsYear = {
                mean: stats.mean,
                max: stats.max,
                min: stats.min,
                stdDev: stats.stdDev,
                median: median,
                range: stats.max - stats.min,
                validCount: allSpeedValues.length
            };
        }

        // 연간 풍향 통계
        let mostFrequentDirection = 'N';
        let maxCount = 0;
        Object.entries(yearlyDirectionCounts).forEach(([dir, cnt]) => {
            if (cnt > maxCount) {
                maxCount = cnt;
                mostFrequentDirection = dir;
            }
        });

        const windDirectionStatsYear = {
            directionCounts: yearlyDirectionCounts,
            mostFrequent: mostFrequentDirection,
            totalCount: allSpeedValues.length
        };

        return {
            statistics: {
                windSpeed: windSpeedStatsYear,
                windDirection: windDirectionStatsYear,
                validCount: allSpeedValues.length
            },
            monthlyData: monthlyData,
            dataCount: allSpeedValues.length
        };
    }

    // JSON 기반 풍향별 최대풍속 데이터 추출
    async getWindDirectionMaxJsonYearData(stationCode, year) {
        const jsonData = await this.loadJsonFileForDataType('풍향별최대풍속');
        const rows = Array.isArray(jsonData.data) ? jsonData.data : [];

        const record = rows.find(row => row.STN == stationCode && row.year === year);
        if (!record) {
            throw new Error(`지점 ${stationCode}의 ${year}년 풍향별최대풍속 JSON 데이터가 없습니다.`);
        }

        const directionNames = Object.values(this.windDirectionMaxMap);
        const directionMaxSpeeds = {};

        directionNames.forEach(dir => {
            const value = typeof record[dir] === 'number' ? record[dir] : 0;
            directionMaxSpeeds[dir] = value;
        });

        const statistics = {
            directionMaxSpeeds: directionMaxSpeeds,
            totalCount: directionNames.length
        };

        // 월별 데이터는 연간 최대값을 그대로 채워 넣어, 기존 HTML 렌더링 로직(월별 중 최대값)을 그대로 사용할 수 있게 함
        const monthlyData = {};
        for (let month = 1; month <= 12; month++) {
            monthlyData[month] = {};
            directionNames.forEach(dir => {
                monthlyData[month][dir] = directionMaxSpeeds[dir];
            });
        }

        return {
            statistics: statistics,
            monthlyData: monthlyData,
            dataCount: 1
        };
    }

    // 풍속/풍향 관련 탭 계산
    async calculateWindDataForType(stations, dataType, config) {
        const results = [];
        
        for (const station of stations) {
            const stationCode = station.code;
            const stationName = station.name;
            const period = SharedUtils.getStationPeriod(station);
            const { startYear, endYear } = period;
            
            console.log(`${stationName}(${stationCode}) ${dataType} 기초자료 계산: ${startYear}년 ${period.startMonth}월 ~ ${endYear}년 ${period.endMonth}월`);
            
            const stationResults = {
                stationCode: stationCode,
                stationName: stationName,
                dataType: dataType,
                yearData: {}
            };
            
            for (let year = startYear; year <= endYear; year++) {
                try {
                    let yearData = await this.processWindDataYearData(
                        stationCode, year, dataType
                    );
                    if (yearData && yearData.monthlyData) {
                        for (let m = 1; m <= 12; m++) {
                            if (!SharedUtils.isMonthInStationRange(station, year, m)) {
                                yearData.monthlyData[m] = dataType === '풍향별최대풍속' 
                                    ? {} 
                                    : { windSpeed: { max: '-' }, windDirection: '-' };
                            }
                        }
                    }
                    stationResults.yearData[year] = yearData;
                    console.log(`${stationCode} ${year}년 ${dataType} 처리 완료`);
                } catch (error) {
                    console.log(`${stationCode} ${year}년 ${dataType} 처리 실패:`, error.message);
                    stationResults.yearData[year] = {
                        statistics: {},
                        monthlyData: {},
                        error: error.message
                    };
                }
            }
            
            results.push(stationResults);
        }
        
        return results;
    }

    // 풍속/풍향 데이터 처리
    async processWindDataYearData(stationCode, year, dataType) {
        try {
            if (dataType === '풍향별최대풍속') {
                // JSON 기반 풍향별 최대풍속 처리
                return await this.getWindDirectionMaxJsonYearData(stationCode, year);
            }
            // 최대풍속및풍향 / 순간최대풍속및풍향은 JSON 기반 처리
            return await this.getWindSpeedDirectionJsonYearData(stationCode, year, dataType);
            
        } catch (error) {
            console.error(`${stationCode} ${year}년 풍속/풍향 데이터 처리 중 오류:`, error);
            throw error;
        }
    }

    // 풍속/풍향 통계 계산
    calculateWindDataStatistics(stationData, targetYear, dataType) {
        const config = this.windDataTypes[dataType];
        const windSpeedValues = [];
        const windDirectionValues = [];
        
        // 해당 년도의 모든 데이터 값 수집
        stationData.forEach(row => {
            if (row.length < 41) return;
            
            const dateStr = row[2]; // 일시 컬럼 (C행)
            const windSpeed = parseFloat(row[config.windSpeedColumn]); // 풍속 값
            const windDirection = parseFloat(row[config.windDirectionColumn]); // 풍향 값
            
            // 날짜 파싱
            const year = this.parseYearFromDateString(dateStr);
            if (year !== null && year === targetYear) {
                if (!isNaN(windSpeed) && windSpeed !== null) {
                    windSpeedValues.push(windSpeed);
                }
                if (!isNaN(windDirection) && windDirection !== null) {
                    windDirectionValues.push(windDirection);
                }
            }
        });
        
        // 풍속 통계 계산
        const windSpeedStats = SharedUtils.calculateStatistics(windSpeedValues);
        windSpeedStats.median = this.calculateMedian(windSpeedValues);
        windSpeedStats.range = windSpeedStats.max - windSpeedStats.min;
        windSpeedStats.validCount = windSpeedValues.length;
        
        // 풍향 통계 계산 (방위명으로 변환)
        const windDirectionStats = this.calculateWindDirectionStatistics(windDirectionValues);
        
        return {
            windSpeed: windSpeedStats,
            windDirection: windDirectionStats,
            validCount: windSpeedValues.length
        };
    }

    // 풍향 통계 계산 (방위명으로 변환)
    calculateWindDirectionStatistics(windDirectionValues) {
        const directionCounts = {};
        const directionNames = Object.values(this.windDirectionMap);
        
        // 방위별 카운트 초기화
        directionNames.forEach(dir => {
            directionCounts[dir] = 0;
        });
        
        // 풍향 값들을 방위명으로 변환하여 카운트
        windDirectionValues.forEach(dirValue => {
            const directionName = this.windDirectionMap[dirValue];
            if (directionName) {
                directionCounts[directionName]++;
            }
        });
        
        // 가장 빈번한 풍향 찾기
        let mostFrequentDirection = "N";
        let maxCount = 0;
        Object.entries(directionCounts).forEach(([direction, count]) => {
            if (count > maxCount) {
                maxCount = count;
                mostFrequentDirection = direction;
            }
        });
        
        return {
            directionCounts: directionCounts,
            mostFrequent: mostFrequentDirection,
            totalCount: windDirectionValues.length
        };
    }

    // 월별 풍속/풍향 데이터 집계
    aggregateMonthlyWindData(stationData, targetYear, dataType) {
        const config = this.windDataTypes[dataType];
        const monthlyData = {};
        
        // 월별 초기화
        for (let month = 1; month <= 12; month++) {
            monthlyData[month] = {
                windSpeedValues: [],
                windDirectionValues: []
            };
        }
        
        // 해당 년도의 데이터를 월별로 분류
        stationData.forEach(row => {
            if (row.length < 41) return;
            
            const dateStr = row[2]; // 일시 컬럼 (C행)
            const windSpeed = parseFloat(row[config.windSpeedColumn]);
            const windDirection = parseFloat(row[config.windDirectionColumn]);
            
            // 날짜 파싱
            const year = this.parseYearFromDateString(dateStr);
            const month = this.parseMonthFromDateString(dateStr);
            
            if (year !== null && month !== null && year === targetYear) {
                if (!isNaN(windSpeed) && windSpeed !== null) {
                    monthlyData[month].windSpeedValues.push(windSpeed);
                }
                if (!isNaN(windDirection) && windDirection !== null) {
                    monthlyData[month].windDirectionValues.push(windDirection);
                }
            }
        });
        
        // 월별 통계 계산
        const monthlyStatistics = {};
        for (let month = 1; month <= 12; month++) {
            const monthData = monthlyData[month];
            
            if (monthData.windSpeedValues.length > 0) {
                const windSpeedStats = SharedUtils.calculateStatistics(monthData.windSpeedValues);
                windSpeedStats.median = this.calculateMedian(monthData.windSpeedValues);
                windSpeedStats.range = windSpeedStats.max - windSpeedStats.min;
                
                const windDirectionStats = this.calculateWindDirectionStatistics(monthData.windDirectionValues);
                
                monthlyStatistics[month] = {
                    windSpeed: windSpeedStats,
                    windDirection: windDirectionStats,
                    validCount: monthData.windSpeedValues.length
                };
            } else {
                monthlyStatistics[month] = {
                    windSpeed: { count: 0, sum: 0, mean: 0, min: 0, max: 0, stdDev: 0, median: 0, range: 0 },
                    windDirection: { directionCounts: {}, mostFrequent: "N", totalCount: 0 },
                    validCount: 0
                };
            }
        }
        
        return monthlyStatistics;
    }

    // 풍향별 최대풍속 관련 구글 스프레드시트 기반 로직은 사용하지 않음 (JSON 기반으로 대체됨)

    // 풍향별 최대풍속 날짜에서 월 추출
    parseMonthFromWindDirectionDate(dateStr) {
        if (!dateStr) return null;
        
        const dateString = dateStr.toString();
        // yyyymmddhh00 형식에서 월 추출
        if (dateString.length >= 6) {
            const month = parseInt(dateString.substring(4, 6));
            if (month >= 1 && month <= 12) {
                return month;
            }
        }
        
        return null;
    }

    // 날짜 문자열에서 년도 추출
    parseYearFromDateString(dateStr) {
        if (!dateStr) return null;
        
        const dateString = dateStr.toString();
        
        // "1월-95", "10월-12" 형식 파싱
        if (dateString.includes('월-')) {
            const parts = dateString.split('월-');
            if (parts.length === 2) {
                const yearPart = parts[1];
                const yearNum = parseInt(yearPart);
                
                // 95, 96, 97, 98, 99는 1995, 1996, 1997, 1998, 1999
                // 00, 01, 02, ..., 99는 2000, 2001, 2002, ..., 2099
                if (yearNum >= 95 && yearNum <= 99) {
                    return 1900 + yearNum;
                } else if (yearNum >= 0 && yearNum <= 94) {
                    return 2000 + yearNum;
                }
            }
        }
        
        // 기존 형식도 지원 (예: "1995.10.1")
        if (dateString.includes('.')) {
            return parseInt(dateString.split('.')[0]);
        }
        
        return null;
    }

    // 날짜 문자열에서 월 추출
    parseMonthFromDateString(dateStr) {
        if (!dateStr) return null;
        
        const dateString = dateStr.toString();
        
        // "1월-95", "10월-12" 형식 파싱
        if (dateString.includes('월-')) {
            const parts = dateString.split('월-');
            if (parts.length === 2) {
                const monthPart = parts[0];
                return parseInt(monthPart);
            }
        }
        
        // 기존 형식도 지원 (예: "1995.10.1")
        if (dateString.includes('.')) {
            const parts = dateString.split('.');
            if (parts.length >= 2) {
                return parseInt(parts[1]);
            }
        }
        
        return null;
    }

    // 중간값 계산
    calculateMedian(values) {
        if (values.length === 0) return 0;
        
        const sortedValues = [...values].sort((a, b) => a - b);
        const middle = Math.floor(sortedValues.length / 2);
        
        if (sortedValues.length % 2 === 0) {
            return (sortedValues[middle - 1] + sortedValues[middle]) / 2;
        } else {
            return sortedValues[middle];
        }
    }

    // 기초자료 통계 요약 계산
    calculateBasicDataSummary(basicDataResults) {
        const summary = {};
        
        for (const [dataType, data] of Object.entries(basicDataResults)) {
            const allStatistics = [];
            const yearlyAverages = {};
            
            // 모든 관측소의 모든 년도 통계 수집
            data.results.forEach(stationResult => {
                Object.entries(stationResult.yearData).forEach(([year, yearData]) => {
                    if (yearData.statistics && !yearData.error) {
                        allStatistics.push(yearData.statistics);
                        
                        if (!yearlyAverages[year]) {
                            yearlyAverages[year] = [];
                        }
                        yearlyAverages[year].push(yearData.statistics);
                    }
                });
            });
            
            // 전체 통계 요약
            const overallSummary = this.calculateOverallStatistics(allStatistics);
            
            // 년도별 통계 요약
            const yearlySummary = {};
            Object.entries(yearlyAverages).forEach(([year, yearStats]) => {
                yearlySummary[year] = this.calculateOverallStatistics(yearStats);
            });
            
            summary[dataType] = {
                overall: overallSummary,
                yearly: yearlySummary,
                config: data.config
            };
        }
        
        return summary;
    }

    // 전체 통계 요약 계산
    calculateOverallStatistics(statisticsArray) {
        if (statisticsArray.length === 0) {
            return {
                mean: 0,
                max: 0,
                min: 0,
                stdDev: 0,
                median: 0,
                range: 0,
                count: 0
            };
        }
        
        const means = statisticsArray.map(s => s.mean);
        const maxs = statisticsArray.map(s => s.max);
        const mins = statisticsArray.map(s => s.min);
        const medians = statisticsArray.map(s => s.median);
        
        return {
            mean: SharedUtils.calculateStatistics(means).mean,
            max: Math.max(...maxs),
            min: Math.min(...mins),
            stdDev: SharedUtils.calculateStatistics(means).stdDev,
            median: SharedUtils.calculateStatistics(medians).mean,
            range: Math.max(...maxs) - Math.min(...mins),
            count: statisticsArray.length
        };
    }

    // 기초자료 결과를 HTML로 변환
    generateBasicDataHTML(results, selectedStations = []) {
        const summary = this.calculateBasicDataSummary(results.basicDataResults);
        const periodHtml = selectedStations && selectedStations.length > 0 && typeof formatStationPeriod === 'function'
            ? `<div class="station-period-info" style="background:#f8f9fa; padding:12px 16px; margin:16px 0; border-radius:6px; border:1px solid #c7c7c7;">
                <strong>선택 관측소 기간:</strong>
                <ul style="margin:8px 0 0 0; padding-left:20px;">
                    ${selectedStations.map(s => `<li>${s.name}: ${formatStationPeriod(s)}</li>`).join('')}
                </ul>
            </div>` : '';
        
        let html = `
            <script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>
            <div class="basic-data-header">
                <h2><i class="fas fa-database"></i> 기초자료산정 결과</h2>
                <div class="summary-info">
                    <p><strong>분석 관측소:</strong> ${results.stations.length}개</p>
                    <p><strong>분석 항목:</strong> ${Object.keys(results.basicDataResults).length}개</p>
                </div>
            </div>
            ${periodHtml}
            
            <div style="text-align: right; margin: 20px 0;">
                <button onclick="exportBasicDataToExcel()" style="padding: 10px 20px; background: #217346; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 0.9rem;">
                    <i class="fas fa-file-excel"></i> 전체 엑셀 다운로드
                </button>
            </div>
            
            <div class="basic-data-tabs">
                <div class="tab-navigation">
        `;
        
        // 탭 네비게이션 생성
        Object.keys(results.basicDataResults).forEach((dataType, index) => {
            const activeClass = index === 0 ? 'active' : '';
            html += `
                <button class="tab-btn ${activeClass}" onclick="showBasicDataTab('${dataType}')">
                    ${dataType}
                </button>
            `;
        });
        
        html += `
                </div>
                
                <div class="tab-content">
        `;
        
        // 각 기초자료별 탭 콘텐츠 생성
        Object.entries(results.basicDataResults).forEach(([dataType, data], index) => {
            const displayClass = index === 0 ? 'active' : '';
            const dataSummary = summary[dataType];
            const isWindData = this.windDataTypes[dataType];
            
            html += `
                <div id="tab-${dataType}" class="tab-panel ${displayClass}">
                    
                    <div class="basic-data-info">
                        <p><strong>단위:</strong> ${data.config.unit}</p>
                        <p><strong>설명:</strong> ${data.config.description}</p>
                    </div>
                    
                    
                    <div class="detailed-results">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                            <h4 style="margin: 0;">상세 결과</h4>
                            <button class="copy-btn" onclick="copyBasicData('${dataType}')" style="padding: 8px 16px; background: #333333; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 0.9rem;">
                                <i class="fas fa-copy"></i> 데이터 복사
                            </button>
                        </div>
                        <div class="results-table-container">
                            <table class="results-table" id="basic-table-${dataType}">
                                <thead>
                                    <tr>
                                        <th>지점</th>
                                        <th>년도</th>
            `;
            
            // 풍속/풍향 데이터인 경우 헤더 생성
            if (isWindData) {
                if (dataType === '풍향별최대풍속') {
                    // 풍향별 최대풍속인 경우 방위별 헤더
                    const directionNames = Object.values(this.windDirectionMaxMap);
                    directionNames.forEach(dir => {
                        html += `<th>${dir}</th>`;
                    });
                } else {
                    // 최대풍속및풍향, 순간최대풍속및풍향인 경우 월별 헤더
                    html += `<th>구분</th>`;
                    for (let month = 1; month <= 12; month++) {
                        html += `<th>${month}월</th>`;
                    }
                }
            } else {
                // 일반 기초자료인 경우 월별 헤더
                for (let month = 1; month <= 12; month++) {
                    html += `<th>${month}월</th>`;
                }
            }
            
            html += `
                                    </tr>
                                </thead>
                                <tbody>
            `;
            
            // 각 관측소별 결과 행 생성
            data.results.forEach(stationResult => {
                const stationDisplay = stationResult.stationName || stationResult.stationCode;
                // 해당 관측소의 실제 데이터가 있는 년도들만 표시
                Object.keys(stationResult.yearData).forEach(year => {
                    const yearData = stationResult.yearData[year];
                
                    if (isWindData) {
                        if (dataType === '풍향별최대풍속') {
                            // 풍향별 최대풍속인 경우 1행으로 방위별 데이터 표시
                html += `
                    <tr>
                        <td>${stationDisplay}</td>
                                    <td>${year}</td>
                            `;
                            
                            const directionNames = Object.values(this.windDirectionMaxMap);
                            directionNames.forEach(dir => {
                                if (yearData && !yearData.error && yearData.monthlyData) {
                                    // 해당 방위의 최대값 찾기
                                    let maxValue = 0;
                                    for (let month = 1; month <= 12; month++) {
                                        const monthData = yearData.monthlyData[month];
                                        if (monthData && monthData[dir] > maxValue) {
                                            maxValue = monthData[dir];
                                        }
                                    }
                                    html += `<td>${maxValue.toFixed(1)}</td>`;
                    } else {
                        html += `<td class="error">-</td>`;
                    }
                            });
                            html += `</tr>`;
                        } else {
                            // 최대풍속및풍향, 순간최대풍속및풍향인 경우 2행씩 생성 (풍속 행 + 풍향 행)
                            
                            // 풍속 행
                            html += `
                                <tr>
                                    <td rowspan="2">${stationDisplay}</td>
                                    <td rowspan="2">${year}</td>
                                    <td><strong>풍속</strong></td>
                            `;
                            
                            // 풍속 월별 데이터
                            for (let month = 1; month <= 12; month++) {
                                if (yearData && !yearData.error && yearData.monthlyData && yearData.monthlyData[month]) {
                                    const monthData = yearData.monthlyData[month];
                                    const windSpeed = monthData.windSpeed ? monthData.windSpeed.max : null;
                                    if (windSpeed === '-' || windSpeed === undefined || windSpeed === null) {
                                        html += `<td class="error">-</td>`;
                                    } else {
                                        html += `<td>${typeof windSpeed === 'number' ? windSpeed.toFixed(1) : windSpeed}</td>`;
                                    }
                                } else {
                                    html += `<td class="error">-</td>`;
                                }
                            }
                            html += `</tr>`;
                            
                            // 풍향 행
                            html += `
                                <tr>
                                    <td><strong>풍향</strong></td>
                            `;
                            
                            // 풍향 월별 데이터
                            for (let month = 1; month <= 12; month++) {
                                if (yearData && !yearData.error && yearData.monthlyData && yearData.monthlyData[month]) {
                                    const monthData = yearData.monthlyData[month];
                                    const windDirection = monthData.windDirection;
                                    const dirVal = windDirection && (windDirection.mostFrequent || windDirection.mostFrequent === 0) 
                                        ? windDirection.mostFrequent : (typeof windDirection === 'string' ? windDirection : null);
                                    if (dirVal === '-' || dirVal === undefined || dirVal === null) {
                                        html += `<td class="error">-</td>`;
                                    } else {
                                        html += `<td>${dirVal}</td>`;
                                    }
                                } else {
                                    html += `<td class="error">-</td>`;
                                }
                            }
                            html += `</tr>`;
                        }
                    } else {
                        // 일반 기초자료인 경우 1행씩 생성
                        html += `
                            <tr>
                                <td>${stationDisplay}</td>
                                <td>${year}</td>
                        `;
                        
                        // 월별 데이터
                        for (let month = 1; month <= 12; month++) {
                            if (yearData && !yearData.error && yearData.monthlyData && yearData.monthlyData[month]) {
                                const monthData = yearData.monthlyData[month];
                                const value = monthData.mean ?? monthData.value;
                                if (value === '-' || value === undefined || value === null) {
                                    html += `<td class="error">-</td>`;
                                } else {
                                    html += `<td>${typeof value === 'number' ? value.toFixed(data.config.decimalPlaces) : value}</td>`;
                                }
                            } else {
                                html += `<td class="error">-</td>`;
                            }
                        }
                        html += `</tr>`;
                    }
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
                function showBasicDataTab(dataType) {
                    // 모든 탭 버튼과 패널 비활성화
                    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
                    document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.remove('active'));
                    
                    // 선택된 탭 활성화
                    document.querySelector(\`[onclick="showBasicDataTab('\${dataType}')"]\`).classList.add('active');
                    document.getElementById(\`tab-\${dataType}\`).classList.add('active');
                }
                
                function copyBasicData(dataType) {
                    const table = document.getElementById(\`basic-table-\${dataType}\`);
                    if (!table) return;
                    
                    const rows = table.querySelectorAll('tbody tr');
                    const isWindDirection = dataType === '풍향별최대풍속';
                    
                    let copyText = '';
                    
                    if (isWindDirection) {
                        // 풍향별 최대풍속인 경우: 년도 + 풍향별 데이터
                        const headerRow = table.querySelector('thead tr');
                        const headers = [];
                        headerRow.querySelectorAll('th').forEach((th, index) => {
                            if (index >= 2) { // 지점, 년도 제외
                                headers.push(th.textContent.trim());
                            }
                        });
                        copyText = '년도\\t' + headers.join('\\t') + '\\n';
                        
                        rows.forEach(row => {
                            const cells = row.querySelectorAll('td');
                            if (cells.length >= 2) {
                                const year = cells[1].textContent.trim();
                                const directions = [];
                                for (let i = 2; i < cells.length; i++) {
                                    const value = cells[i].textContent.trim();
                                    directions.push(value === '-' ? '' : value);
                                }
                                copyText += year + '\\t' + directions.join('\\t') + '\\n';
                            }
                        });
                    } else {
                        // 일반 기초자료 또는 풍속/풍향 데이터인 경우: 년도 + 월별 데이터
                        const isWindSpeedDirection = dataType === '최대풍속및풍향' || dataType === '순간최대풍속및풍향';
                        
                        if (isWindSpeedDirection) {
                            // 풍속/풍향 데이터인 경우: 헤더는 한 번만
                            copyText = '년도\\t01월\\t02월\\t03월\\t04월\\t05월\\t06월\\t07월\\t08월\\t09월\\t10월\\t11월\\t12월\\n';
                            
                            // 모든 행을 순회하면서 풍속 행과 풍향 행을 찾아서 복사
                            const rowArray = Array.from(rows);
                            for (let i = 0; i < rowArray.length; i++) {
                                const row = rowArray[i];
                                const cells = row.querySelectorAll('td');
                                const rowText = row.textContent.trim();
                                
                                // rowspan이 있는 행은 풍속 행
                                const hasRowspan = row.querySelector('td[rowspan]');
                                if (hasRowspan && rowText.includes('풍속')) {
                                    const yearCell = cells[1]; // rowspan이 있는 년도 셀
                                    if (yearCell) {
                                        const year = yearCell.textContent.trim();
                                        
                                        // 풍속 데이터 복사
                                        const speedMonths = [];
                                        for (let j = 3; j < cells.length; j++) {
                                            const value = cells[j].textContent.trim();
                                            speedMonths.push(value === '-' ? '' : value);
                                        }
                                        if (year && speedMonths.length > 0) {
                                            copyText += year + '\\t' + speedMonths.join('\\t') + '\\n';
                                        }
                                        
                                        // 다음 행이 풍향 행인지 확인
                                        if (i + 1 < rowArray.length) {
                                            const nextRow = rowArray[i + 1];
                                            const nextRowText = nextRow.textContent.trim();
                                            if (nextRowText.includes('풍향')) {
                                                const nextCells = nextRow.querySelectorAll('td');
                                                const directionMonths = [];
                                                // "풍향" 텍스트는 첫 번째 셀(cells[0]), 그 다음부터 월별 데이터 (인덱스 1부터)
                                                for (let j = 1; j < nextCells.length; j++) {
                                                    const value = nextCells[j].textContent.trim();
                                                    directionMonths.push(value === '-' ? '' : value);
                                                }
                                                if (directionMonths.length > 0) {
                                                    copyText += year + '\\t' + directionMonths.join('\\t') + '\\n';
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        } else {
                            // 일반 기초자료인 경우
                            copyText = '년도\\t01월\\t02월\\t03월\\t04월\\t05월\\t06월\\t07월\\t08월\\t09월\\t10월\\t11월\\t12월\\n';
                            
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
                        }
                    }
                    
                    navigator.clipboard.writeText(copyText).then(() => {
                        alert('데이터가 클립보드에 복사되었습니다.');
                    }).catch(err => {
                        console.error('복사 실패:', err);
                        alert('복사에 실패했습니다.');
                    });
                }
                
                function exportBasicDataToExcel() {
                    if (typeof window.basicProcessedData === 'undefined') {
                        alert('데이터를 찾을 수 없습니다.');
                        return;
                    }
                    
                    const stations = window.basicStations || [];
                    if (stations.length === 0) {
                        alert('관측소 정보를 찾을 수 없습니다.');
                        return;
                    }
                    
                    if (typeof ExcelExporter === 'undefined') {
                        alert('엑셀 내보내기 기능을 사용할 수 없습니다. 페이지를 새로고침해주세요.');
                        return;
                    }
                    
                    ExcelExporter.exportBasicData(window.basicProcessedData, stations);
                }
            </script>
        `;
        
        return html;
    }
}

// 전역 함수로 내보내기
window.BasicDataCalculator = BasicDataCalculator;
