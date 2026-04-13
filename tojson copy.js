const fs = require('fs');
const path = require('path');

// 구글 스프레드시트 ID 추출 함수
function extractSpreadsheetId(url) {
    const match = url.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
    return match ? match[1] : null;
}

// GID (시트 ID) 추출 함수
function extractGid(url) {
    const match = url.match(/[#&]gid=([0-9]+)/);
    return match ? match[1] : '0';
}

// 구글 스프레드시트의 모든 시트 데이터를 JSON으로 변환하는 함수
async function convertAllSheetsToJson(spreadsheetUrl, filename) {
    try {
        const spreadsheetId = extractSpreadsheetId(spreadsheetUrl);
        
        if (!spreadsheetId) {
            throw new Error('스프레드시트 URL에서 ID를 추출할 수 없습니다.');
        }

        console.log(`${filename} 데이터를 가져오는 중...`);
        console.log(`스프레드시트 ID: ${spreadsheetId}`);

        // 구글 스프레드시트 API 키
        const API_KEY = 'AIzaSyAs5BuOlFTMYqvorqFnX7njAsRo4cY6QVY';
        
        // 1단계: 스프레드시트 메타데이터 가져오기
        const metadataUrl = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}?key=${API_KEY}`;
        console.log(`메타데이터 요청 URL: ${metadataUrl}`);
        
        const metadataResponse = await fetch(metadataUrl);
        if (!metadataResponse.ok) {
            const errorText = await metadataResponse.text();
            throw new Error(`메타데이터 요청 실패: ${metadataResponse.status} - ${errorText}`); 
        }
        
        const metadata = await metadataResponse.json();
        console.log('✅ 스프레드시트 메타데이터를 성공적으로 가져왔습니다.');
        
        // 모든 시트 정보 가져오기
        const sheets = metadata.sheets || [];
        console.log(`📊 총 ${sheets.length}개의 시트를 발견했습니다.`);
        
        // 모든 시트의 데이터를 합칠 배열
        let allData = [];
        
        // 각 시트별로 데이터 가져오기
        for (let i = 0; i < sheets.length; i++) {
            const sheet = sheets[i];
            const sheetName = sheet.properties.title;
            const sheetId = sheet.properties.sheetId;
            
            console.log(`\n📅 시트 ${i + 1}/${sheets.length} 처리 중: ${sheetName} (ID: ${sheetId})`);
            
            try {
                // 시트 데이터 가져오기
                const dataUrl = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(sheetName)}?key=${API_KEY}`;
                
                const dataResponse = await fetch(dataUrl);
                if (!dataResponse.ok) {
                    console.log(`⚠️ 시트 '${sheetName}' 데이터 가져오기 실패: ${dataResponse.status}`);
                    continue;
                }
                
                const data = await dataResponse.json();
                
                if (data.values && data.values.length > 0) {
                    // 첫 번째 시트가 아닌 경우 헤더 제외하고 데이터만 추가
                    const sheetData = convertSheetDataToJson(data.values, i === 0);
                    allData = allData.concat(sheetData);
                    console.log(`✅ 시트 '${sheetName}': ${sheetData.length}개 행 추가`);
                } else {
                    console.log(`⚠️ 시트 '${sheetName}': 데이터가 비어있음`);
                }
                
            } catch (sheetError) {
                console.log(`❌ 시트 '${sheetName}' 처리 중 오류: ${sheetError.message}`);
                continue;
            }
        }
        
        // JSON 파일로 저장
        const outputPath = path.join(__dirname, `${filename}.json`);
        fs.writeFileSync(outputPath, JSON.stringify(allData, null, 2), 'utf8');
        
        console.log(`\n✅ ${filename}.json 파일이 성공적으로 생성되었습니다.`);
        console.log(`📊 총 ${allData.length}개의 행이 변환되었습니다.`);
        
        return allData;
        
    } catch (error) {
        console.error(`❌ ${filename} 변환 중 오류 발생:`, error.message);
        throw error;
    }
}

// 시트 데이터를 JSON 배열로 변환하는 함수
function convertSheetDataToJson(values, includeHeaders = true) {
    if (!values || values.length === 0) {
        return [];
    }
    
    // 첫 번째 줄을 헤더로 사용
    const headers = values[0];
    
    // 데이터 행들을 객체 배열로 변환
    const jsonData = [];
    
    // 헤더를 포함할지 결정
    const startIndex = includeHeaders ? 1 : 1; // 항상 헤더는 제외하고 데이터만
    
    for (let i = startIndex; i < values.length; i++) {
        const row = values[i];
        const rowObject = {};
        
        headers.forEach((header, index) => {
            rowObject[header] = row[index] || '';
        });
        
        jsonData.push(rowObject);
    }
    
    return jsonData;
}

// 메인 실행 함수
async function main() {
    console.log('🚀 구글 스프레드시트 API를 사용하여 JSON으로 변환 시작...\n');
    
    // 일자료 스프레드시트 URL
    const spreadsheet = {
        url: 'https://docs.google.com/spreadsheets/d/1He8rEkVK4bXwsNNTYZMFpBpxrgE80F9pNSjdnerKk9c/edit?gid=738288984#gid=738288984',
        filename: 'daily_data'
    };
    
    try {
        // 일자료 스프레드시트의 모든 시트 처리
        await convertAllSheetsToJson(spreadsheet.url, spreadsheet.filename);
        
        console.log('\n🎉 일자료 스프레드시트 변환이 완료되었습니다!');
        console.log('📁 생성된 파일:');
        console.log('   - daily_data.json (일자료 데이터 - 모든 년도 포함)');
        
    } catch (error) {
        console.error('💥 프로그램 실행 중 오류 발생:', error.message);
        process.exit(1);
    }
}

// 프로그램 실행
if (require.main === module) {
    main();
}

module.exports = {
    convertAllSheetsToJson,
    extractSpreadsheetId,
    extractGid,
    convertSheetDataToJson
};