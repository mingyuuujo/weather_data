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

// 구글 스프레드시트 API를 사용하여 데이터를 JSON으로 변환하는 함수
async function convertSpreadsheetToJson(spreadsheetUrl, filename) {
    try {
        const spreadsheetId = extractSpreadsheetId(spreadsheetUrl);
        const gid = extractGid(spreadsheetUrl);
        
        if (!spreadsheetId) {
            throw new Error('스프레드시트 URL에서 ID를 추출할 수 없습니다.');
        }

        console.log(`${filename} 데이터를 가져오는 중...`);
        console.log(`스프레드시트 ID: ${spreadsheetId}`);
        console.log(`시트 ID (GID): ${gid}`);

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
        
        // 시트 이름 찾기 (GID로)
        let sheetName = 'Sheet1'; // 기본값
        if (metadata.sheets) {
            const targetSheet = metadata.sheets.find(sheet => sheet.properties.sheetId.toString() === gid);
            if (targetSheet) {
                sheetName = targetSheet.properties.title;
                console.log(`시트 이름: ${sheetName}`);
            }
        }
        
        // 2단계: 시트 데이터 가져오기
        const dataUrl = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(sheetName)}?key=${API_KEY}`;
        console.log(`데이터 요청 URL: ${dataUrl}`);
        
        const dataResponse = await fetch(dataUrl);
        if (!dataResponse.ok) {
            const errorText = await dataResponse.text();
            throw new Error(`데이터 요청 실패: ${dataResponse.status} - ${errorText}`);
        }
        
        const data = await dataResponse.json();
        console.log('✅ 시트 데이터를 성공적으로 가져왔습니다.');
        
        // 3단계: 데이터를 JSON 배열로 변환
        const jsonData = convertSheetDataToJson(data.values);
        
        // 4단계: JSON 파일로 저장
        const outputPath = path.join(__dirname, `${filename}.json`);
        fs.writeFileSync(outputPath, JSON.stringify(jsonData, null, 2), 'utf8');
        
        console.log(`✅ ${filename}.json 파일이 성공적으로 생성되었습니다.`);
        console.log(`📊 총 ${jsonData.length}개의 행이 변환되었습니다.`);
        
        return jsonData;
        
    } catch (error) {
        console.error(`❌ ${filename} 변환 중 오류 발생:`, error.message);
        throw error;
    }
}

// 시트 데이터를 JSON 배열로 변환하는 함수
function convertSheetDataToJson(values) {
    if (!values || values.length === 0) {
        return [];
    }
    
    // 첫 번째 줄을 헤더로 사용
    const headers = values[0];
    
    // 데이터 행들을 객체 배열로 변환
    const jsonData = [];
    
    for (let i = 1; i < values.length; i++) {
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
    
    // 스프레드시트 URL들
    const spreadsheets = [
        {
            url: 'https://docs.google.com/spreadsheets/d/1FrfSi53h-OQl6bAlHUoPNy6UXX1LHUevfbQoWi9EDbA/edit?gid=1642620557#gid=1642620557',
            filename: 'month_data'
        }
    ];
    
    try {
        // 각 스프레드시트를 순차적으로 처리
        for (const spreadsheet of spreadsheets) {
            await convertSpreadsheetToJson(spreadsheet.url, spreadsheet.filename);
            console.log(''); // 빈 줄 추가
        }
        
        console.log('🎉 모든 스프레드시트 변환이 완료되었습니다!');

        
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
    convertSpreadsheetToJson,
    extractSpreadsheetId,
    extractGid,
    convertSheetDataToJson
};