// 운영기간 포맷 표시 (시작년도-시작달 ~ 종료년도-종료달). end 없음 → data_coverage_config.js 말일
function formatPeriodDisplay(station) {
    const strY = station.str;
    const strM = (station.strMonth || '01').padStart(2, '0');
    if (!station.end || station.end === '') {
        const ey = SharedUtils.getDataCoverageEndYear();
        const em = String(SharedUtils.getDataCoverageEndMonth()).padStart(2, '0');
        return `${strY}년 ${strM}월 ~ ${ey}년 ${em}월`;
    }
    const endM = (station.endMonth || '12').padStart(2, '0');
    return `${strY}년 ${strM}월 ~ ${station.end}년 ${endM}월`;
}

// 선택 관측소 기간 포맷 (카탈로그 end 없으면 자료 수록 말일)
function formatStationPeriod(station) {
    const sy = station.customStartYear || station.str;
    const sm = String(station.customStartMonth || station.strMonth || 1).padStart(2, '0');
    const hasCatalogEnd = SharedUtils.stationHasCatalogEnd(station);
    const ey = station.customEndYear || (hasCatalogEnd ? station.end : SharedUtils.getDataCoverageEndYear());
    const emRaw = station.customEndMonth != null && station.customEndMonth !== ''
        ? station.customEndMonth
        : (hasCatalogEnd ? parseInt(station.endMonth || '12', 10) : SharedUtils.getDataCoverageEndMonth());
    const emStr = String(emRaw).padStart(2, '0');
    return `${sy}년 ${sm}월 ~ ${ey}년 ${emStr}월`;
}

// 관측소 데이터
const stations = [
    { id: 1, name: "속초", code: "90", lat: 38.2509, lng: 128.5647, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 2, name: "북춘천", code: "93", lat: 37.9474, lng: 127.7544, category: "기상관측소", str: 2016, strMonth: "01", end: "", endMonth: "" },
    { id: 3, name: "철원", code: "95", lat: 38.1479, lng: 127.3042, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 4, name: "동두천", code: "98", lat: 37.9019, lng: 127.0607, category: "기상관측소", str: 1998, strMonth: "01", end: "", endMonth: "" },
    { id: 5, name: "파주", code: "99", lat: 37.8859, lng: 126.7665, category: "기상관측소", str: 2001, strMonth: "01", end: "", endMonth: "" },
    { id: 6, name: "대관령", code: "100", lat: 37.6771, lng: 128.7183, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 7, name: "춘천", code: "101", lat: 37.9026, lng: 127.7357, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 8, name: "백령도", code: "102", lat: 37.974, lng: 124.7124, category: "기상관측소", str: 2000, strMonth: "01", end: "", endMonth: "" },
    { id: 9, name: "북강릉", code: "104", lat: 37.8046, lng: 128.8554, category: "기상관측소", str: 2008, strMonth: "01", end: "", endMonth: "" },
    { id: 10, name: "강릉", code: "105", lat: 37.7515, lng: 128.891, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 11, name: "동해", code: "106", lat: 37.5071, lng: 129.1243, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 12, name: "서울", code: "108", lat: 37.5714, lng: 126.9658, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 13, name: "인천", code: "112", lat: 37.4777, lng: 126.6249, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 14, name: "원주", code: "114", lat: 37.3375, lng: 127.9466, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 15, name: "울릉도", code: "115", lat: 37.4813, lng: 130.8986, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 16, name: "관악산", code: "116", lat: 37.4442, lng: 126.9639, category: "기상관측소", str: 1984, strMonth: "01", end: 1990, endMonth: "12" },
    { id: 17, name: "수원", code: "119", lat: 37.2575, lng: 126.983, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 18, name: "영월", code: "121", lat: 37.1813, lng: 128.4574, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 19, name: "충주", code: "127", lat: 36.9705, lng: 127.9525, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 20, name: "서산", code: "129", lat: 36.7766, lng: 126.4939, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 21, name: "울진", code: "130", lat: 36.9918, lng: 129.4128, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 22, name: "청주", code: "131", lat: 36.6392, lng: 127.4407, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 23, name: "대전", code: "133", lat: 36.372, lng: 127.3721, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 24, name: "추풍령", code: "135", lat: 36.2203, lng: 127.9946, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 25, name: "안동", code: "136", lat: 36.5729, lng: 128.7073, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 26, name: "상주", code: "137", lat: 36.4084, lng: 128.1574, category: "기상관측소", str: 2002, strMonth: "01", end: "", endMonth: "" },
    { id: 27, name: "포항", code: "138", lat: 36.032, lng: 129.38, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 28, name: "군산", code: "140", lat: 36.0053, lng: 126.7614, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 29, name: "대구", code: "143", lat: 35.878, lng: 128.653, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 30, name: "전주", code: "146", lat: 35.8409, lng: 127.1172, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 31, name: "울산", code: "152", lat: 35.5824, lng: 129.3347, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 32, name: "창원", code: "155", lat: 35.1702, lng: 128.5728, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 33, name: "광주", code: "156", lat: 35.1729, lng: 126.8916, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 34, name: "부산", code: "159", lat: 35.1047, lng: 129.032, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 35, name: "통영", code: "162", lat: 34.8454, lng: 128.4356, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 36, name: "무안", code: "164", lat: 35.0938, lng: 126.2851, category: "기상관측소", str: 1995, strMonth: "01", end: 1999, endMonth: "12" },
    { id: 37, name: "목포", code: "165", lat: 34.8173, lng: 126.3815, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 38, name: "여수", code: "168", lat: 34.7393, lng: 127.7406, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 39, name: "흑산도", code: "169", lat: 34.6872, lng: 125.4511, category: "기상관측소", str: 1997, strMonth: "01", end: "", endMonth: "" },
    { id: 40, name: "완도", code: "170", lat: 34.3959, lng: 126.7018, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 41, name: "고창", code: "172", lat: 35.3482, lng: 126.599, category: "기상관측소", str: 2010, strMonth: "01", end: "", endMonth: "" },
    { id: 42, name: "순천", code: "174", lat: 35.0204, lng: 127.3694, category: "기상관측소", str: 2011, strMonth: "01", end: "", endMonth: "" },
    { id: 43, name: "진도(첨찰산)", code: "175", lat: 34.4721, lng: 126.3238, category: "기상관측소", str: 2001, strMonth: "01", end: 2018, endMonth: "12" },
    { id: 44, name: "대구(기)", code: "176", lat: 35.8782, lng: 128.6522, category: "기상관측소", str: 2013, strMonth: "01", end: 2014, endMonth: "12" },
    { id: 45, name: "홍성", code: "177", lat: 36.6576, lng: 126.6877, category: "기상관측소", str: 2015, strMonth: "01", end: "", endMonth: "" },
    { id: 46, name: "서청주", code: "181", lat: 36.6399, lng: 127.3846, category: "기상관측소", str: 2023, strMonth: "01", end: "", endMonth: "" },
    { id: 47, name: "제주", code: "184", lat: 33.5141, lng: 126.5297, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 48, name: "고산", code: "185", lat: 33.2938, lng: 126.1628, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 49, name: "성산", code: "187", lat: 33.3868, lng: 126.8804, category: "기상관측소", str: 1995, strMonth: "01", end: 2007, endMonth: "12" },
    { id: 50, name: "성산", code: "188", lat: 33.3868, lng: 126.8802, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 51, name: "서귀포", code: "189", lat: 33.2462, lng: 126.5653, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 52, name: "진주", code: "192", lat: 35.1638, lng: 128.04, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 53, name: "강화", code: "201", lat: 37.7074, lng: 126.4463, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 54, name: "양평", code: "202", lat: 37.4886, lng: 127.4945, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 55, name: "이천", code: "203", lat: 37.264, lng: 127.4842, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 56, name: "인제", code: "211", lat: 38.0599, lng: 128.1681, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 57, name: "홍천", code: "212", lat: 37.6836, lng: 127.8804, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 58, name: "삼척", code: "214", lat: 37.3667, lng: 129.2167, category: "기상관측소", str: 1995, strMonth: "01", end: 1995, endMonth: "12" },
    { id: 59, name: "태백", code: "216", lat: 37.1704, lng: 128.9893, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 60, name: "정선군", code: "217", lat: 37.3773, lng: 128.6735, category: "기상관측소", str: 2010, strMonth: "01", end: "", endMonth: "" },
    { id: 61, name: "제천", code: "221", lat: 37.1593, lng: 128.1943, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 62, name: "보은", code: "226", lat: 36.4876, lng: 127.7342, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 63, name: "천안", code: "232", lat: 36.7622, lng: 127.2928, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 64, name: "보령", code: "235", lat: 36.3272, lng: 126.5574, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 65, name: "부여", code: "236", lat: 36.2724, lng: 126.9208, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 66, name: "금산", code: "238", lat: 36.1056, lng: 127.4818, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 67, name: "세종", code: "239", lat: 36.4852, lng: 127.2444, category: "기상관측소", str: 2019, strMonth: "01", end: "", endMonth: "" },
    { id: 68, name: "부안", code: "243", lat: 35.7296, lng: 126.7166, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 69, name: "임실", code: "244", lat: 35.612, lng: 127.2856, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 70, name: "정읍", code: "245", lat: 35.5634, lng: 126.839, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 71, name: "남원", code: "247", lat: 35.4213, lng: 127.3965, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 72, name: "장수", code: "248", lat: 35.657, lng: 127.5203, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 73, name: "고창군", code: "251", lat: 35.4266, lng: 126.697, category: "기상관측소", str: 2007, strMonth: "01", end: "", endMonth: "" },
    { id: 74, name: "영광군", code: "252", lat: 35.2837, lng: 126.4778, category: "기상관측소", str: 2007, strMonth: "01", end: "", endMonth: "" },
    { id: 75, name: "김해시", code: "253", lat: 35.2298, lng: 128.8908, category: "기상관측소", str: 2008, strMonth: "01", end: "", endMonth: "" },
    { id: 76, name: "순창군", code: "254", lat: 35.3713, lng: 127.1286, category: "기상관측소", str: 2008, strMonth: "01", end: "", endMonth: "" },
    { id: 77, name: "북창원", code: "255", lat: 35.2266, lng: 128.6726, category: "기상관측소", str: 2009, strMonth: "01", end: "", endMonth: "" },
    { id: 78, name: "주암", code: "256", lat: 35.075, lng: 127.2391, category: "기상관측소", str: 1995, strMonth: "01", end: 2011, endMonth: "12" },
    { id: 79, name: "양산시", code: "257", lat: 35.3074, lng: 129.0201, category: "기상관측소", str: 2009, strMonth: "01", end: "", endMonth: "" },
    { id: 80, name: "보성군", code: "258", lat: 34.7634, lng: 127.2123, category: "기상관측소", str: 2010, strMonth: "01", end: "", endMonth: "" },
    { id: 81, name: "강진군", code: "259", lat: 34.6446, lng: 126.7841, category: "기상관측소", str: 2009, strMonth: "01", end: "", endMonth: "" },
    { id: 82, name: "장흥", code: "260", lat: 34.6889, lng: 126.9195, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 83, name: "해남", code: "261", lat: 34.5538, lng: 126.5691, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 84, name: "고흥", code: "262", lat: 34.6183, lng: 127.2757, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 85, name: "의령군", code: "263", lat: 35.3226, lng: 128.2881, category: "기상관측소", str: 2010, strMonth: "01", end: "", endMonth: "" },
    { id: 86, name: "함양군", code: "264", lat: 35.5114, lng: 127.7454, category: "기상관측소", str: 2010, strMonth: "01", end: "", endMonth: "" },
    { id: 87, name: "성산포", code: "265", lat: 33.3868, lng: 126.8804, category: "기상관측소", str: 1995, strMonth: "01", end: 2006, endMonth: "12" },
    { id: 88, name: "광양시", code: "266", lat: 34.9434, lng: 127.6914, category: "기상관측소", str: 2011, strMonth: "01", end: "", endMonth: "" },
    { id: 89, name: "진도군", code: "268", lat: 34.473, lng: 126.2585, category: "기상관측소", str: 2014, strMonth: "01", end: "", endMonth: "" },
    { id: 90, name: "봉화", code: "271", lat: 36.9436, lng: 128.9145, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 91, name: "영주", code: "272", lat: 36.8718, lng: 128.5169, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 92, name: "문경", code: "273", lat: 36.6273, lng: 128.1488, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 93, name: "청송군", code: "276", lat: 36.4351, lng: 129.0401, category: "기상관측소", str: 2010, strMonth: "01", end: "", endMonth: "" },
    { id: 94, name: "영덕", code: "277", lat: 36.5334, lng: 129.4093, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 95, name: "의성", code: "278", lat: 36.3561, lng: 128.6886, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 96, name: "구미", code: "279", lat: 36.1306, lng: 128.3206, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 97, name: "영천", code: "281", lat: 35.9774, lng: 128.9514, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 98, name: "경주시", code: "283", lat: 35.8174, lng: 129.2009, category: "기상관측소", str: 2010, strMonth: "01", end: "", endMonth: "" },
    { id: 99, name: "거창", code: "284", lat: 35.6674, lng: 127.9099, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 100, name: "합천", code: "285", lat: 35.5651, lng: 128.1699, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 101, name: "밀양", code: "288", lat: 35.4915, lng: 128.7441, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 102, name: "산청", code: "289", lat: 35.413, lng: 127.8791, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 103, name: "거제", code: "294", lat: 34.8882, lng: 128.6046, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 104, name: "남해", code: "295", lat: 34.8166, lng: 127.9264, category: "기상관측소", str: 1995, strMonth: "01", end: "", endMonth: "" },
    { id: 105, name: "북부산", code: "296", lat: 35.2178, lng: 128.9602, category: "기상관측소", str: 2023, strMonth: "01", end: "", endMonth: "" }
];



// 파고부이관측소 데이터 추가
const waveStations = [
    { id: 1, name: "독도", code: "22441", lat: 37.2386, lng: 131.8714, category: "파고부이관측소", str:2011, strMonth: "01", end: "", endMonth: "" },
    { id: 2, name: "혈암", code: "22442", lat: 37.5414, lng: 130.8542, category: "파고부이관측소", str:2010, strMonth: "01", end: "", endMonth: "" },
    { id: 3, name: "구암", code: "22443", lat: 37.4789, lng: 130.8044, category: "파고부이관측소", str:2010, strMonth: "01", end: "", endMonth: "" },
    { id: 4, name: "신진도", code: "22444", lat: 36.6068, lng: 126.1261, category: "파고부이관측소", str:2010, strMonth: "01", end: "", endMonth: "" },
    { id: 5, name: "삽시도", code: "22445", lat: 36.37, lng: 126.335, category: "파고부이관측소", str:2010, strMonth: "01", end: "", endMonth: "" },
    { id: 6, name: "말도", code: "22446", lat: 35.8559, lng: 126.3126, category: "파고부이관측소", str:2010, strMonth: "01", end:2015, endMonth: "12" },
    { id: 7, name: "옥도", code: "22447", lat: 34.6928, lng: 126.0556, category: "파고부이관측소", str:2010, strMonth: "01", end:2019, endMonth: "12" },
    { id: 8, name: "하납덕도", code: "22448", lat: 34.7667, lng: 126.2078, category: "파고부이관측소", str:2010, strMonth: "01", end:2015, endMonth: "12" },
    { id: 9, name: "진도", code: "22449", lat: 34.4425, lng: 126.0569, category: "파고부이관측소", str:2010, strMonth: "01", end: "", endMonth: "" },
    { id: 10, name: "두미도", code: "22450", lat: 34.7444, lng: 128.175, category: "파고부이관측소", str:2010, strMonth: "01", end: "", endMonth: "" },
    { id: 11, name: "연곡", code: "22451", lat: 37.8674, lng: 128.8856, category: "파고부이관측소", str:2011, strMonth: "01", end: "", endMonth: "" },
    { id: 12, name: "죽변", code: "22452", lat: 37.1041, lng: 129.3893, category: "파고부이관측소", str:2011, strMonth: "01", end:2019, endMonth: "12" },
    { id: 13, name: "구룡포", code: "22453", lat: 35.9978, lng: 129.5861, category: "파고부이관측소", str:2011, strMonth: "01", end:2019, endMonth: "12" },
    { id: 14, name: "장안", code: "22454", lat: 35.2958, lng: 129.2883, category: "파고부이관측소", str:2011, strMonth: "01", end: "", endMonth: "" },
    { id: 15, name: "해금강", code: "22455", lat: 34.7358, lng: 128.6908, category: "파고부이관측소", str:2011, strMonth: "01", end: "", endMonth: "" },
    { id: 16, name: "청산도", code: "22456", lat: 34.1381, lng: 126.7442, category: "파고부이관측소", str:2011, strMonth: "01", end: "", endMonth: "" },
    { id: 17, name: "제주항", code: "22457", lat: 33.5253, lng: 126.4939, category: "파고부이관측소", str:2011, strMonth: "01", end: "", endMonth: "" },
    { id: 18, name: "중문", code: "22458", lat: 33.2254, lng: 126.3931, category: "파고부이관측소", str:2011, strMonth: "01", end: "", endMonth: "" },
    { id: 19, name: "오륙도", code: "22459", lat: 35.095, lng: 129.1283, category: "파고부이관측소", str:2011, strMonth: "01", end: "", endMonth: "" },
    { id: 20, name: "다대포", code: "22460", lat: 35.0224, lng: 128.9561, category: "파고부이관측소", str:2011, strMonth: "01", end: "", endMonth: "" },
    { id: 21, name: "이작도", code: "22461", lat: 37.1551, lng: 126.2007, category: "파고부이관측소", str:2012, strMonth: "01", end: "", endMonth: "" },
    { id: 22, name: "안마도", code: "22462", lat: 35.3477, lng: 126.0142, category: "파고부이관측소", str:2012, strMonth: "01", end:2015, endMonth: "12" },
    { id: 23, name: "고성", code: "22463", lat: 38.2582, lng: 128.5917, category: "파고부이관측소", str:2012, strMonth: "01", end:2012, endMonth: "12" },
    { id: 24, name: "울릉읍", code: "22464", lat: 37.4714, lng: 130.9003, category: "파고부이관측소", str:2012, strMonth: "01", end: "", endMonth: "" },
    { id: 25, name: "후포", code: "22465", lat: 36.7192, lng: 129.4881, category: "파고부이관측소", str:2012, strMonth: "01", end: "", endMonth: "" },
    { id: 26, name: "금오도", code: "22466", lat: 34.5667, lng: 127.7767, category: "파고부이관측소", str:2012, strMonth: "01", end: "", endMonth: "" },
    { id: 27, name: "한산도", code: "22467", lat: 34.7022, lng: 128.4961, category: "파고부이관측소", str:2012, strMonth: "01", end: "", endMonth: "" },
    { id: 28, name: "추자도", code: "22468", lat: 33.9731, lng: 126.2783, category: "파고부이관측소", str:2012, strMonth: "01", end: "", endMonth: "" },
    { id: 29, name: "우도", code: "22469", lat: 33.5222, lng: 126.9667, category: "파고부이관측소", str:2012, strMonth: "01", end: "", endMonth: "" },
    { id: 30, name: "풍도", code: "22470", lat: 37.1167, lng: 126.375, category: "파고부이관측소", str:2012, strMonth: "01", end:2020, endMonth: "12" },
    { id: 31, name: "토성", code: "22471", lat: 38.2773, lng: 128.5757, category: "파고부이관측소", str:2013, strMonth: "01", end: "", endMonth: "" },
    { id: 32, name: "자월도", code: "22472", lat: 37.3044, lng: 126.1581, category: "파고부이관측소", str:2013, strMonth: "01", end: "", endMonth: "" },
    { id: 33, name: "서천", code: "22473", lat: 36.1669, lng: 126.3328, category: "파고부이관측소", str:2013, strMonth: "01", end: "", endMonth: "" },
    { id: 34, name: "군산", code: "22474", lat: 35.8881, lng: 126.4256, category: "파고부이관측소", str:2013, strMonth: "01", end: "", endMonth: "" },
    { id: 35, name: "영광", code: "22475", lat: 35.4358, lng: 126.1764, category: "파고부이관측소", str:2013, strMonth: "01", end: "", endMonth: "" },
    { id: 36, name: "가파도", code: "22476", lat: 33.1626, lng: 126.2639, category: "파고부이관측소", str:2013, strMonth: "01", end: "", endMonth: "" },
    { id: 37, name: "노화도", code: "22477", lat: 34.2417, lng: 126.4917, category: "파고부이관측소", str:2013, strMonth: "01", end: "", endMonth: "" },
    { id: 38, name: "고흥", code: "22478", lat: 34.3753, lng: 127.1786, category: "파고부이관측소", str:2013, strMonth: "01", end: "", endMonth: "" },
    { id: 39, name: "맹방", code: "22479", lat: 37.4017, lng: 129.2292, category: "파고부이관측소", str:2013, strMonth: "01", end: "", endMonth: "" },
    { id: 40, name: "맹골수도", code: "22480", lat: 34.1234, lng: 125.563, category: "파고부이관측소", str:2014, strMonth: "01", end:2013, endMonth: "12" },
    { id: 41, name: "맹골수도", code: "22481", lat: 34.2093, lng: 125.9547, category: "파고부이관측소", str:2014, strMonth: "01", end: "", endMonth: "" },
    { id: 42, name: "간절곶", code: "22483", lat: 35.367, lng: 129.375, category: "파고부이관측소", str:2015, strMonth: "01", end: "", endMonth: "" },
    { id: 43, name: "잠도", code: "22484", lat: 35.058, lng: 128.681, category: "파고부이관측소", str:2015, strMonth: "01", end: "", endMonth: "" },
    { id: 44, name: "소매물도", code: "22485", lat: 34.621, lng: 128.538, category: "파고부이관측소", str:2015, strMonth: "01", end: "", endMonth: "" },
    { id: 45, name: "협재", code: "22486", lat: 33.4005, lng: 126.2091, category: "파고부이관측소", str:2015, strMonth: "01", end: "", endMonth: "" },
    { id: 46, name: "천수만", code: "22487", lat: 36.4672, lng: 126.4394, category: "파고부이관측소", str:2015, strMonth: "01", end: "", endMonth: "" },
    { id: 47, name: "안면도", code: "22488", lat: 36.5369, lng: 126.2981, category: "파고부이관측소", str:2015, strMonth: "01", end: "", endMonth: "" },
    { id: 48, name: "대치마도", code: "22489", lat: 35.0175, lng: 126.0319, category: "파고부이관측소", str:2015, strMonth: "01", end: "", endMonth: "" },
    { id: 49, name: "월포", code: "22490", lat: 36.2169, lng: 129.4017, category: "파고부이관측소", str:2015, strMonth: "01", end: "", endMonth: "" },
    { id: 50, name: "김녕", code: "22491", lat: 33.5817, lng: 126.7636, category: "파고부이관측소", str:2015, strMonth: "01", end: "", endMonth: "" },
    { id: 51, name: "비안도", code: "22492", lat: 35.7404, lng: 126.3523, category: "파고부이관측소", str:2016, strMonth: "01", end: "", endMonth: "" },
    { id: 52, name: "자은", code: "22493", lat: 34.9192, lng: 125.8681, category: "파고부이관측소", str:2016, strMonth: "01", end:2024, endMonth: "12" },
    { id: 53, name: "낙월", code: "22494", lat: 35.2006, lng: 126.2103, category: "파고부이관측소", str:2016, strMonth: "01", end: "", endMonth: "" },
    { id: 54, name: "신산", code: "22495", lat: 33.3778, lng: 126.9058, category: "파고부이관측소", str:2016, strMonth: "01", end: "", endMonth: "" },
    { id: 55, name: "장봉도", code: "22496", lat: 37.4914, lng: 126.3542, category: "파고부이관측소", str:2016, strMonth: "01", end: "", endMonth: "" },
    { id: 56, name: "변산", code: "22497", lat: 35.6592, lng: 126.4592, category: "파고부이관측소", str:2016, strMonth: "01", end: "", endMonth: "" },
    { id: 57, name: "남해", code: "22498", lat: 34.6964, lng: 127.9925, category: "파고부이관측소", str:2016, strMonth: "01", end: "", endMonth: "" },
    { id: 58, name: "연화도", code: "22499", lat: 34.6672, lng: 128.3847, category: "파고부이관측소", str:2016, strMonth: "01", end: "", endMonth: "" },
    { id: 59, name: "조도", code: "22500", lat: 34.2872, lng: 126.1153, category: "파고부이관측소", str:2016, strMonth: "01", end: "", endMonth: "" },
    { id: 60, name: "사량도", code: "22501", lat: 34.8608, lng: 128.1398, category: "파고부이관측소", str:2017, strMonth: "01", end: "", endMonth: "" },
    { id: 61, name: "나로도", code: "22502", lat: 34.4322, lng: 127.5894, category: "파고부이관측소", str:2017, strMonth: "01", end: "", endMonth: "" },
    { id: 62, name: "불무도", code: "22503", lat: 34.3178, lng: 126.1742, category: "파고부이관측소", str:2017, strMonth: "01", end: "", endMonth: "" },
    { id: 63, name: "위도", code: "22504", lat: 35.6584, lng: 126.261, category: "파고부이관측소", str:2017, strMonth: "01", end: "", endMonth: "" },
    { id: 64, name: "영락", code: "22505", lat: 33.2386, lng: 126.1947, category: "파고부이관측소", str:2017, strMonth: "01", end: "", endMonth: "" },
    { id: 65, name: "울릉서부", code: "22506", lat: 37.4424, lng: 130.5001, category: "파고부이관측소", str:2018, strMonth: "01", end:2024, endMonth: "12" },
    { id: 66, name: "초도", code: "22507", lat: 34.1511, lng: 127.2181, category: "파고부이관측소", str:2018, strMonth: "01", end: "", endMonth: "" },
    { id: 67, name: "장안퇴", code: "22509", lat: 37.0336, lng: 126.2831, category: "파고부이관측소", str:2019, strMonth: "01", end: "", endMonth: "" },
    { id: 68, name: "기장", code: "22511", lat: 35.2222, lng: 129.2833, category: "파고부이관측소", str:2021, strMonth: "01", end: "", endMonth: "" },
    { id: 69, name: "지심도", code: "22512", lat: 34.8278, lng: 128.775, category: "파고부이관측소", str:2021, strMonth: "01", end:2024, endMonth: "12" },
    { id: 70, name: "이수도", code: "22513", lat: 34.9717, lng: 128.7583, category: "파고부이관측소", str:2021, strMonth: "01", end:2024, endMonth: "12" },
    { id: 71, name: "구엄", code: "22514", lat: 33.521, lng: 126.3749, category: "파고부이관측소", str:2021, strMonth: "01", end:2024, endMonth: "12" },
    { id: 72, name: "위미", code: "22515", lat: 33.2237, lng: 126.7112, category: "파고부이관측소", str:2021, strMonth: "01", end: "", endMonth: "" },
    { id: 73, name: "신창", code: "22516", lat: 33.3669, lng: 126.1089, category: "파고부이관측소", str:2021, strMonth: "01", end: "", endMonth: "" },
    { id: 74, name: "하도", code: "22517", lat: 33.5608, lng: 126.9298, category: "파고부이관측소", str:2021, strMonth: "01", end: "", endMonth: "" },
    { id: 75, name: "당사", code: "22518", lat: 35.5778, lng: 129.5028, category: "파고부이관측소", str:2021, strMonth: "01", end: "", endMonth: "" },
    { id: 76, name: "고성", code: "22519", lat: 38.3172, lng: 128.6392, category: "파고부이관측소", str:2021, strMonth: "01", end: "", endMonth: "" },
    { id: 77, name: "강릉", code: "22520", lat: 37.7983, lng: 129.0608, category: "파고부이관측소", str:2021, strMonth: "01", end: "", endMonth: "" },
    { id: 78, name: "삼척", code: "22521", lat: 37.4017, lng: 129.4467, category: "파고부이관측소", str:2021, strMonth: "01", end: "", endMonth: "" },
    { id: 79, name: "연평도", code: "22522", lat: 37.6194, lng: 125.6483, category: "파고부이관측소", str:2021, strMonth: "01", end:2024, endMonth: "12" },
    { id: 80, name: "죽변", code: "22523", lat: 37.1028, lng: 129.4594, category: "파고부이관측소", str:2020, strMonth: "01", end:2024, endMonth: "12" },
    { id: 81, name: "구룡포", code: "22524", lat: 35.9678, lng: 129.5986, category: "파고부이관측소", str:2020, strMonth: "01", end: "", endMonth: "" },
    { id: 82, name: "녹도", code: "22526", lat: 36.2641, lng: 126.2075, category: "파고부이관측소", str:2021, strMonth: "01", end: "", endMonth: "" },
    { id: 83, name: "하납덕도", code: "22601", lat: 34.461, lng: 126.1248, category: "파고부이관측소", str:2009, strMonth: "01", end:2010, endMonth: "12" },
    { id: 84, name: "옥도", code: "22602", lat: 34.4156, lng: 126.0336, category: "파고부이관측소", str:2009, strMonth: "01", end:2010, endMonth: "12" }
];

// 황사관측소 데이터 추가
const dustStations = [
    { id: 1, name: "속초", code: "90", lat: 38.2509, lng: 128.5647, category: "황사관측소", str:2006, strMonth: "01", end: "", endMonth: "" },
    { id: 2, name: "북춘천", code: "93", lat: 37.9475, lng: 127.7547, category: "황사관측소", str:2016, strMonth: "01", end: "", endMonth: "" },
    { id: 3, name: "광덕산", code: "94", lat: 38.1172, lng: 127.4333, category: "황사관측소", str:2004, strMonth: "01", end: "", endMonth: "" },
    { id: 4, name: "대관령", code: "100", lat: 37.6771, lng: 128.7183, category: "황사관측소", str:2005, strMonth: "01", end: "", endMonth: "" },
    { id: 5, name: "춘천", code: "101", lat: 37.9026, lng: 127.7357, category: "황사관측소", str:2006, strMonth: "01", end:2015, endMonth: "12" },
    { id: 6, name: "백령도", code: "102", lat: 37.9661, lng: 124.6305, category: "황사관측소", str:2003, strMonth: "01", end: "", endMonth: "" },
    { id: 7, name: "서울", code: "108", lat: 37.5714, lng: 126.9658, category: "황사관측소", str:2008, strMonth: "01", end: "", endMonth: "" },
    { id: 8, name: "울릉도독도(감)", code: "115", lat: 37.4813, lng: 130.8986, category: "황사관측소", str:2004, strMonth: "01", end: "", endMonth: "" },
    { id: 9, name: "관악산", code: "116", lat: 37.4442, lng: 126.9639, category: "황사관측소", str:2003, strMonth: "01", end: "", endMonth: "" },
    { id: 10, name: "수원", code: "119", lat: 37.2723, lng: 126.9853, category: "황사관측소", str:2008, strMonth: "01", end: "", endMonth: "" },
    { id: 11, name: "영월", code: "121", lat: 37.1813, lng: 128.4574, category: "황사관측소", str:2007, strMonth: "01", end: "", endMonth: "" },
    { id: 12, name: "울진", code: "130", lat: 36.9918, lng: 129.4128, category: "황사관측소", str:2010, strMonth: "01", end: "", endMonth: "" },
    { id: 13, name: "안면도(감)", code: "132", lat: 36.5383, lng: 126.33, category: "황사관측소", str:2003, strMonth: "01", end: "", endMonth: "" },
    { id: 14, name: "추풍령", code: "135", lat: 36.2202, lng: 127.9946, category: "황사관측소", str:2004, strMonth: "01", end: "", endMonth: "" },
    { id: 15, name: "안동", code: "136", lat: 36.5729, lng: 128.7073, category: "황사관측소", str:2007, strMonth: "01", end: "", endMonth: "" },
    { id: 16, name: "군산", code: "140", lat: 36.0053, lng: 126.7614, category: "황사관측소", str:2007, strMonth: "01", end: "", endMonth: "" },
    { id: 17, name: "대구", code: "143", lat: 35.8852, lng: 128.619, category: "황사관측소", str:2007, strMonth: "01", end: "", endMonth: "" },
    { id: 18, name: "오성산", code: "144", lat: 36.0127, lng: 126.7839, category: "황사관측소", str:2003, strMonth: "01", end:2006, endMonth: "12" },
    { id: 19, name: "전주", code: "146", lat: 35.8215, lng: 127.155, category: "황사관측소", str:2008, strMonth: "01", end: "", endMonth: "" },
    { id: 20, name: "울산", code: "152", lat: 35.5601, lng: 129.3203, category: "황사관측소", str:2008, strMonth: "01", end: "", endMonth: "" },
    { id: 21, name: "광주", code: "156", lat: 35.1729, lng: 126.8916, category: "황사관측소", str:2004, strMonth: "01", end: "", endMonth: "" },
    { id: 22, name: "구덕산", code: "160", lat: 35.1188, lng: 129, category: "황사관측소", str:2005, strMonth: "01", end: "", endMonth: "" },
    { id: 23, name: "흑산도", code: "169", lat: 34.6872, lng: 125.451, category: "황사관측소", str:2003, strMonth: "01", end: "", endMonth: "" },
    { id: 24, name: "진도(첨찰산)", code: "175", lat: 34.4721, lng: 126.3238, category: "황사관측소", str:2008, strMonth: "01", end:2014, endMonth: "12" },
    { id: 25, name: "고산", code: "185", lat: 33.2938, lng: 126.1628, category: "황사관측소", str:2003, strMonth: "01", end: "", endMonth: "" },
    { id: 26, name: "진주", code: "192", lat: 35.1638, lng: 128.04, category: "황사관측소", str:2007, strMonth: "01", end: "", endMonth: "" },
    { id: 27, name: "강화", code: "201", lat: 37.7074, lng: 126.4463, category: "황사관측소", str:2004, strMonth: "01", end: "", endMonth: "" },
    { id: 28, name: "북격렬비도", code: "229", lat: 36.6254, lng: 125.5595, category: "황사관측소", str:2005, strMonth: "01", end: "", endMonth: "" },
    { id: 29, name: "천안", code: "232", lat: 36.7796, lng: 127.1191, category: "황사관측소", str:2004, strMonth: "01", end: "", endMonth: "" },
    { id: 30, name: "문경", code: "273", lat: 36.6273, lng: 128.1488, category: "황사관측소", str:2015, strMonth: "01", end: "", endMonth: "" },
    { id: 31, name: "영덕", code: "277", lat: 36.5304, lng: 129.4117, category: "황사관측소", str:2005, strMonth: "01", end:2009, endMonth: "12" },
    { id: 32, name: "연평도", code: "501", lat: 37.666, lng: 125.702, category: "황사관측소", str:2015, strMonth: "01", end: "", endMonth: "" },
    { id: 33, name: "진도군", code: "268", lat: 34.47296, lng: 126.25846, category: "황사관측소", str:2014, strMonth: "01", end: "", endMonth: "" }
];

// 모든 관측소 데이터 통합
const allStations = [...stations, ...waveStations, ...dustStations];

// 전역 변수
let map;
let markers = [];
/** 분석 종류별 선택 (최신작업일수 1곳 이상 + 현상/기초 공통 1곳 이상이면 통합 산정 실행) */
let selectedStationsLatest = [];           // 최신작업일수 (기상·파고·황사)
let selectedStationsWeatherShared = [];    // 현상일수·기초자료 공통 (기상관측소만, 동일 기간)
const maxSelectionsPerCategory = 3; // 목록·카테고리별 최대 선택 개수

// 범례 필터링 상태 (기본: 모두 활성화)
let activeCategories = new Set(['기상관측소', '파고부이관측소', '황사관측소']);

// 어항 단일 마커 (fishing_ports_station.js 데이터 사용)
let fishingPortMarker = null;
const FISHING_PORT_ZOOM = 11; // 반경 약 20km 수준 확대

// 마커 스타일 설정
const markerStyles = {
    '기상관측소': {
        color: '#1E1E1E',
        icon: 'fas fa-thermometer-half' //온도계 아이콘
    },
    '파고부이관측소': {
        color: '#00668c',
        icon: 'fas fa-water' // 물,파도 아이콘
    },
    '황사관측소': {
        color: '#8B5D33',
        icon: 'fas fa-wind' // 바람 아이콘
    }
};

// 지도 초기화
function initMap() {
    // 지도 생성 (한국 중심) - 스크롤 확대/축소 명시적 활성화
    map = L.map('map', {
        center: [36.5, 128.0],
        zoom: 7,
        scrollWheelZoom: true,  // 마우스 휠로 확대/축소 활성화
        doubleClickZoom: true,  // 더블클릭으로 확대 활성화
        touchZoom: true,        // 터치로 확대/축소 활성화
        boxZoom: true,          // 박스 선택으로 확대 활성화
        keyboard: true,         // 키보드로 확대/축소 활성화
        dragging: true          // 드래그로 이동 활성화
    });
    
    // OpenStreetMap 타일 레이어 추가
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18
    }).addTo(map);

    // 관측소 마커 추가
    addStationMarkers();
    
    // 지도 로드 완료 후 스크롤 기능 활성화
    map.whenReady(function() {
        // 스크롤 확대/축소 기능 강제 활성화
        map.scrollWheelZoom.enable();
        map.doubleClickZoom.enable();
        map.touchZoom.enable();
        map.boxZoom.enable();
        map.keyboard.enable();
        map.dragging.enable();
        
        console.log('지도 로드 완료 - 스크롤 확대/축소 활성화됨');
    });
}

// 관측소 마커 추가
function addStationMarkers() {
    allStations.forEach(station => {
        const isActive = !station.end || station.end === "";
        const markerColor = markerStyles[station.category].color;
        
        // 커스텀 아이콘 생성
        const customIcon = L.divIcon({
            className: 'custom-marker',
            html: `<div style="
                background-color: ${markerColor};
                width: 15px;
                height: 15px;
                border-radius: 50%;
                border: 2px solid white;
                box-shadow: 0 2px 4px rgba(0,0,0,0.3);
                opacity: ${isActive ? '1' : '0.7'};
            "></div>`,
            iconSize: [16, 16],
            iconAnchor: [8, 8]
        });
        
        // 마커 생성
        const marker = L.marker([station.lat, station.lng], {
            icon: customIcon
        }).addTo(map);
        
        // 마커에 station 정보 저장
        marker.station = station;
        
        // 팝업 내용 생성
        const popupContent = createPopupContent(station);
        marker.bindPopup(popupContent);
        
        // 마커 클릭 이벤트
        marker.on('click', function() {
            updateStationInfo(station);
        });
        
        markers.push(marker);
    });
}

function stationInList(list, station) {
    return list.some(s => s.id === station.id && s.category === station.category);
}

function canAddToAnalysisList(list, station) {
    const categoryCount = list.filter(s => s.category === station.category).length;
    return categoryCount < maxSelectionsPerCategory;
}

// 팝업 내용 생성 (분석 종류별 추가)
function createPopupContent(station) {
    const isActive = !station.end || station.end === "";
    const statusText = isActive ? '운영중' : `운영종료 (${station.end})`;
    const statusClass = isActive ? 'active' : 'inactive';
    const isWeather = station.category === '기상관측소';

    const inLatest = stationInList(selectedStationsLatest, station);
    const inWeatherShared = stationInList(selectedStationsWeatherShared, station);
    const canLatest = canAddToAnalysisList(selectedStationsLatest, station);
    const canWeatherShared = isWeather && canAddToAnalysisList(selectedStationsWeatherShared, station);

    const esc = (c) => String(c).replace(/\\/g, '\\\\').replace(/'/g, "\\'");

    return `
        <div class="station-popup">
            <h3><i class="${markerStyles[station.category].icon}"></i> ${station.name}</h3>
            <div class="popup-item">
                <i class="fas fa-tag"></i>
                <span><strong>코드:</strong> ${station.code}</span>
            </div>
            <div class="popup-item">
                <i class="fas fa-map-marker-alt"></i>
                <span><strong>위치:</strong> ${station.lat.toFixed(4)}, ${station.lng.toFixed(4)}</span>
            </div>
            <div class="popup-item">
                <i class="fas fa-calendar-alt"></i>
                <span><strong>운영기간:</strong> ${formatPeriodDisplay(station)}</span>
            </div>
            <div class="popup-item">
                <i class="fas fa-info-circle"></i>
                <span><strong>구분:</strong> ${station.category}</span>
            </div>
            <span class="status ${statusClass}">${statusText}</span>
            <div class="popup-analysis-rows">
                <div class="popup-analysis-row">
                    <span class="popup-analysis-label"><i class="fas fa-chart-line"></i> 최신작업일수</span>
                    ${inLatest
                        ? `<button type="button" class="btn btn-remove btn-popup-mini" onclick="removeFromAnalysisList('latest','${station.id}','${esc(station.category)}')"><i class="fas fa-times"></i> 제거</button>`
                        : `<button type="button" class="btn btn-select btn-popup-mini" onclick="addToAnalysisList('latest','${station.id}','${esc(station.category)}')" ${!canLatest ? 'disabled' : ''}><i class="fas fa-plus"></i> 추가</button>`}
                </div>
                <div class="popup-analysis-row">
                    <span class="popup-analysis-label"><i class="fas fa-cloud-rain"></i> 현상일수 · 기초자료</span>
                    ${!isWeather
                        ? `<span class="popup-analysis-na">기상관측소만</span>`
                        : inWeatherShared
                            ? `<button type="button" class="btn btn-remove btn-popup-mini" onclick="removeFromAnalysisList('weatherShared','${station.id}','${esc(station.category)}')"><i class="fas fa-times"></i> 제거</button>`
                            : `<button type="button" class="btn btn-select btn-popup-mini" onclick="addToAnalysisList('weatherShared','${station.id}','${esc(station.category)}')" ${!canWeatherShared ? 'disabled' : ''}><i class="fas fa-plus"></i> 추가</button>`}
                </div>
            </div>
        </div>
    `;
}

// 관측소 정보 업데이트 (구 레이아웃용; #station-info 가 없으면 스킵)
function updateStationInfo(station) {
    const infoDiv = document.getElementById('station-info');
    if (!infoDiv) return;
    const isActive = !station.end || station.end === "";
    
    infoDiv.innerHTML = `
        <h4><i class="${markerStyles[station.category].icon}"></i> ${station.name}</h4>
        <p><strong>코드:</strong> ${station.code}</p>
        <p><strong>위치:</strong> ${station.lat.toFixed(4)}, ${station.lng.toFixed(4)}</p>
        <p><strong>구분:</strong> ${station.category}</p>
        <p><strong>운영기간:</strong> ${formatPeriodDisplay(station)}</p>
        <p><strong>상태:</strong> ${isActive ? '운영중' : '운영종료'}</p>
    `;
}

function buildStationEntryForList(station) {
    const hasCatalogEnd = SharedUtils.stationHasCatalogEnd(station);
    const endYear = hasCatalogEnd ? station.end : SharedUtils.getDataCoverageEndYear();
    const endMonth = hasCatalogEnd ? parseInt(station.endMonth || '12', 10) : SharedUtils.getDataCoverageEndMonth();
    return {
        ...station,
        customStartYear: station.str,
        customStartMonth: parseInt(station.strMonth || '1', 10),
        customEndYear: endYear,
        customEndMonth: endMonth
    };
}

function getListByKey(key) {
    if (key === 'latest') return selectedStationsLatest;
    if (key === 'weatherShared') return selectedStationsWeatherShared;
    return [];
}

function setListByKey(key, arr) {
    if (key === 'latest') selectedStationsLatest = arr;
    else if (key === 'weatherShared') selectedStationsWeatherShared = arr;
}

// 팝업에서 분석 목록에 추가
function addToAnalysisList(listKey, stationId, category) {
    const station = allStations.find(s => s.id == stationId && s.category === category);
    if (!station) return;
    if (listKey === 'weatherShared') {
        if (station.category !== '기상관측소') return;
    }
    const list = getListByKey(listKey);
    if (stationInList(list, station)) return;
    if (!canAddToAnalysisList(list, station)) return;
    list.push(buildStationEntryForList(station));
    updateSelectedStationsList();
    refreshMarkers();
}

function removeFromAnalysisList(listKey, stationId, category) {
    const list = getListByKey(listKey).filter(s => !(s.id == stationId && s.category === category));
    setListByKey(listKey, list);
    updateSelectedStationsList();
    refreshMarkers();
}

// 마커 새로고침
function refreshMarkers() {
    markers.forEach(marker => {
        marker.setPopupContent(createPopupContent(marker.station));
    });
}

function renderStationPeriodCard(station, listKey) {
    const maxYear = SharedUtils.getDataCoverageEndYear();
    const catEsc = String(station.category).replace(/'/g, "\\'");
    return `
        <div class="selected-station-item">
            <div class="station-info">
                <span class="station-name">${station.name}</span>
                <span class="station-code">(${station.code})</span>
                <span class="station-cat-badge">${station.category}</span>
            </div>
            <div class="period-inputs">
                <div class="period-row">
                    <span class="period-label">시작일:</span>
                    <div class="period-fields">
                        <input type="number" class="period-year" value="${station.customStartYear}" min="${station.str}" max="${maxYear}"
                               onchange="updateStationPeriod('${listKey}','${station.id}','${catEsc}','startYear',this.value)" placeholder="년도">
                        <span class="period-unit">년</span>
                        <select class="period-month" onchange="updateStationPeriod('${listKey}','${station.id}','${catEsc}','startMonth',this.value)">
                            ${[1,2,3,4,5,6,7,8,9,10,11,12].map(m =>
                                `<option value="${m}" ${(station.customStartMonth || 1) == m ? 'selected' : ''}>${String(m).padStart(2,'0')}월</option>`
                            ).join('')}
                        </select>
                    </div>
                </div>
                <div class="period-row">
                    <span class="period-label">종료일:</span>
                    <div class="period-fields">
                        <input type="number" class="period-year" value="${station.customEndYear}" min="${station.str}" max="${maxYear}"
                               onchange="updateStationPeriod('${listKey}','${station.id}','${catEsc}','endYear',this.value)" placeholder="년도">
                        <span class="period-unit">년</span>
                        <select class="period-month" onchange="updateStationPeriod('${listKey}','${station.id}','${catEsc}','endMonth',this.value)">
                            ${[1,2,3,4,5,6,7,8,9,10,11,12].map(m =>
                                `<option value="${m}" ${(station.customEndMonth || 12) == m ? 'selected' : ''}>${String(m).padStart(2,'0')}월</option>`
                            ).join('')}
                        </select>
                    </div>
                </div>
            </div>
            <button type="button" class="btn-remove-item" onclick="removeFromAnalysisList('${listKey}','${station.id}','${catEsc}')">
                <i class="fas fa-times"></i>
            </button>
        </div>`;
}

function renderAnalysisBlock(listKey, title, icon, description, list) {
    let inner = '';
    if (list.length === 0) {
        inner = '<p class="analysis-pick-empty">지도에서 관측소를 연 뒤 위 항목에 「추가」하세요.</p>';
    } else {
        const grouped = {};
        list.forEach(station => {
            if (!grouped[station.category]) grouped[station.category] = [];
            grouped[station.category].push(station);
        });
        Object.keys(grouped).forEach(category => {
            inner += `<div class="category-group"><h5><i class="${markerStyles[category].icon}"></i> ${category}</h5>`;
            grouped[category].forEach(station => {
                inner += renderStationPeriodCard(station, listKey);
            });
            inner += '</div>';
        });
    }
    return `
        <div class="analysis-pick-section" data-analysis-list="${listKey}">
            <h4 class="analysis-pick-title"><i class="${icon}"></i> ${title}</h4>
            <p class="analysis-pick-desc">${description}</p>
            ${inner}
        </div>`;
}

// 선택된 관측소 목록 업데이트
function updateSelectedStationsList() {
    const listContainer = document.getElementById('selected-stations');
    
    const nL = selectedStationsLatest.length;
    const nW = selectedStationsWeatherShared.length;
    const canRun = nL > 0 && nW > 0;

    let html = '<p class="selection-hint"><i class="fas fa-info-circle"></i> 최신작업일수용과 현상일수·기초자료(공통)용에 각각 관측소를 한 곳 이상 추가한 뒤 통합 산정을 실행하세요.</p>';
    html += renderAnalysisBlock(
        'latest',
        '최신작업일수 산정용',
        'fas fa-chart-line',
        '기상·파고부이·황사 관측소를 구분별 최대 ' + maxSelectionsPerCategory + '곳까지 추가할 수 있습니다.',
        selectedStationsLatest
    );
    html += renderAnalysisBlock(
        'weatherShared',
        '현상일수 · 기초자료 산정용',
        'fas fa-cloud-rain',
        '기상관측소만 추가할 수 있습니다. 현상일수와 기초자료 산정에 동일한 관측소·기간이 사용됩니다.',
        selectedStationsWeatherShared
    );
    html += `<p class="selection-status">선택 현황: 최신작업일수 ${nL}곳 · 현상일수·기초자료(공통) ${nW}곳</p>`;
    html += `
        <div class="export-section">
            <button type="button" class="btn btn-export" onclick="exportSelectedStations()">
                <i class="fas fa-download"></i> 데이터보내기
            </button>
            <button type="button" class="btn btn-unified-analysis" onclick="runUnifiedAnalysis()" ${canRun ? '' : 'disabled'} title="${canRun ? '' : '최신작업일수와 현상·기초(공통)에 관측소를 추가하세요'}">
                <i class="fas fa-layer-group"></i> 통합 산정 실행 (최신작업일수·현상일수·기초자료)
            </button>
        </div>
    `;
    listContainer.innerHTML = html;
}
// 관측소 기간(년/월) 업데이트
function updateStationPeriod(listKey, stationId, category, type, value) {
    const list = getListByKey(listKey);
    const station = list.find(s => s.id == stationId && s.category === category);
    if (!station) return;
    const v = parseInt(value, 10);
    if (type === 'startYear') station.customStartYear = v;
    else if (type === 'startMonth') station.customStartMonth = v;
    else if (type === 'endYear') station.customEndYear = v;
    else if (type === 'endMonth') station.customEndMonth = v;
}

function mapStationExport(station) {
    return {
        id: station.id,
        name: station.name,
        code: station.code,
        category: station.category,
        startYear: station.customStartYear,
        startMonth: station.customStartMonth,
        endYear: station.customEndYear,
        endMonth: station.customEndMonth,
        lat: station.lat,
        lng: station.lng
    };
}

// 선택된 관측소 데이터 내보내기
function exportSelectedStations() {
    const weatherShared = selectedStationsWeatherShared.map(mapStationExport);
    const exportData = {
        latestWorkdays: selectedStationsLatest.map(mapStationExport),
        phenomenonAndBasic: weatherShared
    };

    console.log('선택된 관측소 데이터:', exportData);

    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'selected_stations.json';
    link.click();
    URL.revokeObjectURL(url);

    const n = exportData.latestWorkdays.length + weatherShared.length;
    alert(`보내기 완료 (최신작업일수 ${exportData.latestWorkdays.length}곳, 현상·기초 공통 ${weatherShared.length}곳 · 합계 ${n}건)`);
}

function validateAnalysisPeriods(list, analysisLabel) {
    const invalid = list.filter(s =>
        !s.customStartYear || !s.customEndYear || !s.customStartMonth || !s.customEndMonth
    );
    if (invalid.length > 0) {
        alert(`${analysisLabel}: 시작/종료 년·월이 모두 설정된 관측소만 산정할 수 있습니다.`);
        return false;
    }
    return true;
}

/**
 * 통합 산정 결과 팝업은 document.write 후 URL이 about:blank 인 경우가 많아,
 * 팝업 내부 인라인 스크립트가 실행되지 않거나 클릭 핸들러가 누락될 수 있음 → 부모 창에서 연결.
 * 엑셀 API URL도 메인 탭의 origin을 쓰면 포트(8000/6154 등) 불일치를 피할 수 있음.
 */
function switchUnifiedResultTab(resultWin, tabId) {
    if (!resultWin || resultWin.closed || !tabId) return;
    const doc = resultWin.document;
    const tabs = doc.querySelectorAll('.unified-tab');
    const panels = doc.querySelectorAll('.unified-panel');
    tabs.forEach(function (x) { x.classList.remove('active'); });
    panels.forEach(function (p) { p.classList.remove('active'); });
    const tab = doc.querySelector('.unified-tab[data-tab="' + tabId + '"]');
    const panel = doc.getElementById('unified-panel-' + tabId);
    if (tab) tab.classList.add('active');
    if (panel) panel.classList.add('active');
}

function wireUnifiedResultWindow(resultWin) {
    if (!resultWin || resultWin.closed) return;
    try {
        const doc = resultWin.document;
        doc.querySelectorAll('.unified-tab').forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                const id = btn.getAttribute('data-tab');
                if (id) switchUnifiedResultTab(resultWin, id);
            });
        });
        const excelBtn = doc.getElementById('btn-unified-template-excel');
        if (excelBtn) {
            excelBtn.addEventListener('click', function (e) {
                e.preventDefault();
                runUnifiedTemplateExcelDownload(resultWin);
            });
        }
    } catch (err) {
        console.warn('wireUnifiedResultWindow', err);
    }
}

function setUnifiedExcelDownloadLoading(resultWin, show) {
    if (!resultWin || resultWin.closed) return;
    try {
        const doc = resultWin.document;
        const overlay = doc.getElementById('unified-download-overlay');
        if (overlay) {
            overlay.style.display = show ? 'flex' : 'none';
            overlay.setAttribute('aria-hidden', show ? 'false' : 'true');
        }
        const btn = doc.getElementById('btn-unified-template-excel');
        if (btn) btn.disabled = !!show;
    } catch (err) {
        console.warn('setUnifiedExcelDownloadLoading', err);
    }
}

function resolveUnifiedExcelApiBaseFromMain() {
    const raw = window.UNIFIED_EXCEL_API_BASE;
    if (raw && String(raw) !== 'auto') {
        return String(raw).trim().replace(/\/+$/, '');
    }
    try {
        if (/^https?:/i.test(window.location.protocol) && window.location.origin && window.location.origin !== 'null') {
            return window.location.origin.replace(/\/+$/, '');
        }
    } catch (e) { /* empty */ }
    return 'http://127.0.0.1:8000';
}

async function runUnifiedTemplateExcelDownload(resultWin) {
    const payload = resultWin && resultWin.__unifiedExportPayload;
    if (!payload || payload.weatherProcessedData == null || payload.phenomenonProcessedData == null || payload.basicProcessedData == null) {
        alert('통합 산정 데이터가 준비되지 않았습니다. 잠시 후 다시 시도하세요.');
        return;
    }
    const apiBase = resolveUnifiedExcelApiBaseFromMain();
    const url = apiBase + '/api/excel/unified-export';
    let body;
    try {
        body = JSON.stringify(payload);
    } catch (se) {
        alert('데이터 직렬화 실패: ' + (se && se.message ? se.message : String(se)));
        return;
    }
    setUnifiedExcelDownloadLoading(resultWin, true);
    try {
        const res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: body
        });
        if (!res.ok) {
            const errText = await res.text();
            throw new Error(errText || res.statusText);
        }
        const blob = await res.blob();
        const u = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = u;
        a.download = '기상자료_통합산정결과.xlsx';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(u);
    } catch (e) {
        let msg = e && e.message ? String(e.message) : String(e);
        if (/failed to fetch|networkerror|load failed/i.test(msg)) {
            msg += '\n\n[확인] 메인 페이지 주소(' + window.location.origin + ')와 같은 호스트·포트에서 uvicorn이 실행 중인지 확인하세요.';
            msg += '\n가상환경(venv)은 Python 패키지용이며, 브라우저 탭 전환·다운로드와는 무관합니다.';
        }
        alert('통합 템플릿 엑셀 다운로드 실패: ' + msg);
    } finally {
        setUnifiedExcelDownloadLoading(resultWin, false);
    }
}

/** 최신작업일수·현상일수·기초자료를 한 창(탭 전환)에서 표시 */
async function runUnifiedAnalysis() {
    if (selectedStationsLatest.length === 0 || selectedStationsWeatherShared.length === 0) {
        alert('최신작업일수용과 현상일수·기초자료(공통)용에 각각 관측소를 한 곳 이상 추가한 뒤 실행하세요.');
        return;
    }
    if (!validateAnalysisPeriods(selectedStationsLatest, '최신작업일수')) return;
    if (!validateAnalysisPeriods(selectedStationsWeatherShared, '현상일수·기초자료')) return;

    const phenWeather = SharedUtils.filterWeatherStations(selectedStationsWeatherShared);
    const basicWeather = SharedUtils.filterWeatherStations(selectedStationsWeatherShared);
    if (phenWeather.length === 0 || basicWeather.length === 0) {
        alert('현상일수·기초자료 산정은 기상관측소만 가능합니다. 공통 목록을 확인하세요.');
        return;
    }

    const utils = new SharedUtils();
    utils.showLoadingSpinner('통합 산정(최신작업일수·현상일수·기초자료)을 진행 중입니다...');

    try {
        const weatherExtractor = new WeatherDataExtractor();
        const phenExtractor = new PhenomenonDataExtractor();
        const basicExtractor = new BasicDataExtractor();

        const [allProcessedData, phenProcessed, basicProcessed] = await Promise.all([
            weatherExtractor.computeAllWeatherProcessedData(selectedStationsLatest),
            phenExtractor.calculator.calculatePhenomenonDays(phenWeather),
            basicExtractor.calculator.calculateBasicStatistics(basicWeather)
        ]);

        const baseHref = new URL('.', window.location.href).href;
        let weatherHtml = weatherExtractor.display.generateAllWeatherTabbedHTML(allProcessedData, selectedStationsLatest);
        weatherHtml = weatherHtml.replace(/<head>/i, '<head>\n<base href="' + baseHref.replace(/"/g, '&quot;') + '">');

        const phenBodyHtml = phenExtractor.calculator.generatePhenomenonHTML(phenProcessed, selectedStationsWeatherShared);
        const phenFullHtml = PhenomenonDataExtractor.buildIframeDocumentFromBodyHtml(phenBodyHtml, '현상일수산정 결과');

        const basicBodyHtml = basicExtractor.calculator.generateBasicDataHTML(basicProcessed, selectedStationsWeatherShared);
        const basicFullHtml = BasicDataExtractor.buildIframeDocumentFromBodyHtml(basicBodyHtml, '기초자료산정 결과');

        const blobLatest = URL.createObjectURL(new Blob([weatherHtml], { type: 'text/html;charset=utf-8' }));
        const blobPhen = URL.createObjectURL(new Blob([phenFullHtml], { type: 'text/html;charset=utf-8' }));
        const blobBasic = URL.createObjectURL(new Blob([basicFullHtml], { type: 'text/html;charset=utf-8' }));

        const resultWin = window.open('', '_blank', 'width=1280,height=840');
        if (!resultWin) {
            URL.revokeObjectURL(blobLatest);
            URL.revokeObjectURL(blobPhen);
            URL.revokeObjectURL(blobBasic);
            throw new Error('결과 창을 열 수 없습니다. 팝업 차단을 해제해 주세요.');
        }

        const shell = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<title>통합 산정 결과</title>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
<style>
html,body{height:100%;margin:0;overflow:hidden;}
body{display:flex;flex-direction:column;font-family:'Segoe UI',system-ui,sans-serif;background:#1a1a2e;}
.unified-toolbar,.unified-tabs{flex-shrink:0;position:relative;z-index:2;}
.unified-tabs{display:flex;gap:4px;padding:10px 12px;background:#16213e;flex-wrap:wrap;border-bottom:2px solid #0f3460;}
.unified-tab{padding:10px 18px;border:none;border-radius:8px 8px 0 0;background:#0f3460;color:#e8e8e8;cursor:pointer;font-size:14px;}
.unified-tab:hover{background:#1a4a7a;}
.unified-tab.active{background:#e94560;color:#fff;}
.unified-panels-root{flex:1;min-height:0;position:relative;z-index:1;overflow:hidden;}
.unified-panel{position:absolute;inset:0;display:none;flex-direction:column;box-sizing:border-box;}
.unified-panel.active{display:flex;}
.unified-panel iframe{flex:1;min-height:0;width:100%;border:0;background:#f5f5f5;}
.unified-toolbar{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:8px 12px;background:#0f3460;border-bottom:1px solid #16213e;}
.unified-excel-btn{padding:8px 16px;border:none;border-radius:8px;background:#217346;color:#fff;font-size:13px;cursor:pointer;font-weight:600;display:inline-flex;align-items:center;gap:8px;}
.unified-excel-btn:hover{filter:brightness(1.08);}
.unified-excel-hint{font-size:11px;color:#a8c0e0;max-width:520px;line-height:1.4;}
.unified-download-overlay{display:none;position:fixed;inset:0;z-index:10000;background:rgba(15,20,40,0.5);align-items:center;justify-content:center;flex-direction:column;}
.unified-download-modal{background:#fff;padding:22px 32px;border-radius:12px;box-shadow:0 12px 40px rgba(0,0,0,0.28);color:#333;font-size:15px;display:flex;align-items:center;gap:12px;max-width:90vw;}
.unified-download-modal .fa-spinner{color:#217346;font-size:1.25rem;}
.unified-excel-btn:disabled{opacity:0.65;cursor:not-allowed;filter:none;}
</style>
</head>
<body>
<div class="unified-toolbar">
<button type="button" id="btn-unified-template-excel" class="unified-excel-btn" title="FastAPI 서버(openpyxl) 필요">
<i class="fas fa-file-excel"></i> 통합 템플릿 엑셀 다운로드
</button>
<span class="unified-excel-hint">메인 페이지를 <strong>http로 같은 포트</strong>에서 연 뒤 통합 산정하세요(<code>uvicorn</code>). 서버는 openpyxl로 템플릿을 채웁니다. <code>file://</code> 열기는 제한될 수 있음.</span>
</div>
<div class="unified-tabs">
<button type="button" class="unified-tab active" data-tab="latest"><i class="fas fa-chart-line"></i> 최신작업일수</button>
<button type="button" class="unified-tab" data-tab="phenomenon"><i class="fas fa-cloud-rain"></i> 현상일수</button>
<button type="button" class="unified-tab" data-tab="basic"><i class="fas fa-database"></i> 기초자료</button>
</div>
<div class="unified-panels-root">
<div id="unified-panel-latest" class="unified-panel active"><iframe id="unified-if-latest" title="최신작업일수"></iframe></div>
<div id="unified-panel-phenomenon" class="unified-panel"><iframe id="unified-if-phenomenon" title="현상일수"></iframe></div>
<div id="unified-panel-basic" class="unified-panel"><iframe id="unified-if-basic" title="기초자료"></iframe></div>
</div>
<div id="unified-download-overlay" class="unified-download-overlay" aria-hidden="true">
<div class="unified-download-modal" role="status">
<i class="fas fa-spinner fa-spin" aria-hidden="true"></i>
<span>다운로드 중입니다...</span>
</div>
</div>
</body>
</html>`;

        resultWin.document.write(shell);
        resultWin.document.close();

        resultWin.__unifiedExportPayload = {
            weatherProcessedData: allProcessedData,
            stationsLatest: selectedStationsLatest,
            phenomenonProcessedData: phenProcessed,
            basicProcessedData: basicProcessed,
            stationsWeatherShared: selectedStationsWeatherShared
        };

        wireUnifiedResultWindow(resultWin);

        const frL = resultWin.document.getElementById('unified-if-latest');
        frL.onload = function () {
            try {
                frL.contentWindow.weatherProcessedData = allProcessedData;
                frL.contentWindow.weatherStations = selectedStationsLatest;
            } catch (e) { console.warn(e); }
        };
        frL.src = blobLatest;

        const frP = resultWin.document.getElementById('unified-if-phenomenon');
        frP.onload = function () {
            try {
                frP.contentWindow.phenomenonProcessedData = phenProcessed;
                frP.contentWindow.phenomenonStations = selectedStationsWeatherShared;
            } catch (e) { console.warn(e); }
        };
        frP.src = blobPhen;

        const frB = resultWin.document.getElementById('unified-if-basic');
        frB.onload = function () {
            try {
                frB.contentWindow.basicProcessedData = basicProcessed;
                frB.contentWindow.basicStations = selectedStationsWeatherShared;
            } catch (e) { console.warn(e); }
        };
        frB.src = blobBasic;

        utils.showSuccess('통합 산정이 완료되었습니다. 상단 탭으로 결과를 전환할 수 있습니다.');
    } catch (error) {
        console.error('통합 산정 오류:', error);
        utils.showError('통합 산정 중 오류가 발생했습니다: ' + (error && error.message ? error.message : String(error)));
    } finally {
        utils.hideLoadingSpinner();
    }
}

// 파고 데이터 분석 함수
// function analyzeWaveData() {
    //if (selectedStations.length === 0) {
        //alert('선택된 관측소가 없습니다.');
        //return;
    //}
    
    // 파고부이관측소만 필터링
    //const waveStations = selectedStations.filter(station => 
        //station.category === '파고부이관측소'
    //);
    
    //if (waveStations.length === 0) {
        //alert('파고부이관측소가 선택되지 않았습니다.');
      //  return;
    //}
    
    // 데이터 추출 실행
  //  extractWaveData(selectedStations);
// }

// 데이터 분석(다중 카테고리) 함수
async function analyzeWaveData() {
    const selectedStations = selectedStationsLatest;
    if (selectedStations.length === 0) {
        alert('선택된 관측소가 없습니다.');
        return;
    }
    
    const invalidStations = selectedStations.filter(s => 
        !s.customStartYear || !s.customEndYear || !s.customStartMonth || !s.customEndMonth
    );
    if (invalidStations.length > 0) {
        alert('선택된 관측소의 시작/종료 년월이 설정되지 않았습니다.');
        return;
    }
    
    // 로딩 스피너 표시
    const utils = new SharedUtils();
    utils.showLoadingSpinner('최신작업일수 산정을 진행중입니다...');
    
    try {
        // 카테고리별로 필터링
        const waveStations = selectedStations.filter(s => s.category === '파고부이관측소');
        const dustStations = selectedStations.filter(s => s.category === '황사관측소');
        const weatherStations = selectedStations.filter(s => s.category === '기상관측소');
        
        console.log('선택된 관측소 분석:', {
            total: selectedStations.length,
            waveStations: waveStations.length,
            dustStations: dustStations.length,
            weatherStations: weatherStations.length
        });
        
        // 카테고리별 처리 결정
        const hasWave = waveStations.length > 0;
        const hasDust = dustStations.length > 0;
        const hasWeather = weatherStations.length > 0;
        
        if (hasWave && hasDust && hasWeather) {
            // 세 카테고리 모두 있는 경우 - 통합 처리
            await extractAllWeatherData(selectedStations);
        } else if (hasWave && hasDust) {
            // 파고부이관측소 + 황사관측소
            await extractAllData(selectedStations);
        } else if (hasWeather && hasWave) {
            // 기상관측소 + 파고부이관측소
            await extractAllWeatherData(selectedStations);
        } else if (hasWeather && hasDust) {
            // 기상관측소 + 황사관측소
            await extractAllWeatherData(selectedStations);
        } else if (hasWeather) {
            // 기상관측소만 있는 경우
            await extractWeatherData(selectedStations);
        } else if (hasWave) {
            // 파고부이관측소만 있는 경우
            await extractWaveData(selectedStations);
        } else if (hasDust) {
            // 황사관측소만 있는 경우
            await extractDustData(selectedStations);
        } else {
            alert('파고부이관측소, 황사관측소 또는 기상관측소를 선택해주세요.');
        }
        
        // 성공 메시지
        utils.showSuccess('최신작업일수 산정이 완료되었습니다.');
        
    } catch (error) {
        console.error('최신작업일수 산정 중 오류 발생:', error);
        utils.showError('최신작업일수 산정 중 오류가 발생했습니다: ' + error.message);
    } finally {
        // 로딩 스피너 숨기기
        utils.hideLoadingSpinner();
    }
}

// 현상일수산정 함수
function analyzePhenomenonData() {
    const selectedStations = selectedStationsWeatherShared;
    if (selectedStations.length === 0) {
        alert('선택된 관측소가 없습니다.');
        return;
    }
    
    // 기상관측소만 필터링
    const weatherStations = selectedStations.filter(s => s.category === '기상관측소');
    
    if (weatherStations.length === 0) {
        alert('현상일수산정은 기상관측소만 가능합니다.');
        return;
    }
    
    // 각 기상관측소의 기간(년월) 유효성 검사
    const invalidStations = weatherStations.filter(s => 
        !s.customStartYear || !s.customEndYear || !s.customStartMonth || !s.customEndMonth
    );
    if (invalidStations.length > 0) {
        alert('선택된 기상관측소의 시작/종료 년월이 설정되지 않았습니다.');
        return;
    }
    
    console.log('현상일수산정 실행:', weatherStations.map(s => 
        `${s.name}(${s.code}): ${formatStationPeriod(s)}`
    ).join(', '));
    
    // 현상일수산정 실행 (각 관측소별 년도 사용)
    extractPhenomenonData(selectedStations);
}

// 기초자료산정 함수
function analyzeBasicData() {
    const selectedStations = selectedStationsWeatherShared;
    if (selectedStations.length === 0) {
        alert('선택된 관측소가 없습니다.');
        return;
    }
    
    // 기상관측소만 필터링
    const weatherStations = selectedStations.filter(s => s.category === '기상관측소');
    
    if (weatherStations.length === 0) {
        alert('기초자료산정은 기상관측소만 가능합니다.');
        return;
    }
    
    // 각 기상관측소의 기간(년월) 유효성 검사
    const invalidStations = weatherStations.filter(s => 
        !s.customStartYear || !s.customEndYear || !s.customStartMonth || !s.customEndMonth
    );
    if (invalidStations.length > 0) {
        alert('선택된 기상관측소의 시작/종료 년월이 설정되지 않았습니다.');
        return;
    }
    
    console.log('기초자료산정 실행:', weatherStations.map(s => 
        `${s.name}(${s.code}): ${formatStationPeriod(s)}`
    ).join(', '));
    
    // 기초자료산정 실행 (각 관측소별 년도 사용)
    extractBasicData(selectedStations);
}

// 범례 카테고리 토글 (클릭 시 필터링)
function toggleCategory(category) {
    if (activeCategories.has(category)) {
        // 최소 1개 이상의 카테고리는 활성화되어야 함
        if (activeCategories.size > 1) {
            activeCategories.delete(category);
        }
    } else {
        activeCategories.add(category);
    }
    
    updateLegendUI();
    updateMarkersVisibility();
}

// 범례 필터 초기화 (모든 카테고리 표시)
function resetCategoryFilter() {
    activeCategories = new Set(['기상관측소', '파고부이관측소', '황사관측소']);
    updateLegendUI();
    updateMarkersVisibility();
}

// 범례 UI 상태 업데이트
function updateLegendUI() {
    const legendItems = document.querySelectorAll('.legend-item.clickable');
    legendItems.forEach(item => {
        const category = item.getAttribute('data-category');
        if (activeCategories.has(category)) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// 마커 표시/숨기기 업데이트
function updateMarkersVisibility() {
    markers.forEach(marker => {
        const station = marker.station;
        if (activeCategories.has(station.category)) {
            // 마커 표시
            if (!map.hasLayer(marker)) {
                marker.addTo(map);
            }
        } else {
            // 마커 숨기기
            if (map.hasLayer(marker)) {
                map.removeLayer(marker);
            }
        }
    });
    
    console.log('마커 필터링 적용:', {
        activeCategories: Array.from(activeCategories),
        visibleMarkers: markers.filter(m => map.hasLayer(m)).length,
        totalMarkers: markers.length
    });
}

// ----- 어항 조회 (fishing_ports_station.js 데이터) -----
function getAllFishingPorts() {
    const national = typeof nationalFishingPorts !== 'undefined' ? nationalFishingPorts : [];
    const jeongju = typeof JeongjuFishingPorts !== 'undefined' ? JeongjuFishingPorts : [];
    const local = typeof localFishingPorts !== 'undefined' ? localFishingPorts : [];
    return [...national, ...jeongju, ...local];
}

function clearFishingPortMarker() {
    if (!map || !fishingPortMarker) return;
    map.removeLayer(fishingPortMarker);
    fishingPortMarker = null;
}

function showPortOnMap(port) {
    if (!port || !map) return;
    const lat = Number(port.lat);
    const lng = Number(port.lng);
    if (!lat || !lng || (lat === 0 && lng === 0)) {
        alert(`"${port.name}"의 위·경도 정보가 없습니다.`);
        return;
    }
    if (fishingPortMarker) {
        map.removeLayer(fishingPortMarker);
        fishingPortMarker = null;
    }
    const portIcon = L.divIcon({
        className: 'fishing-port-marker',
        html: `<div style="
            background-color: #0d47a1;
            width: 18px;
            height: 18px;
            border-radius: 20%;
            border: 2px solid white;
            box-shadow: 0 2px 6px rgba(0,0,0,0.4);
        "></div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10]
    });
    fishingPortMarker = L.marker([lat, lng], { icon: portIcon }).addTo(map);
    fishingPortMarker.bindPopup(`<strong><i class="fas fa-anchor"></i> ${port.name}</strong><br>${port.category || ''}`);
    map.setView([lat, lng], FISHING_PORT_ZOOM);
    fishingPortMarker.openPopup();
}

function searchFishingPort() {
    const input = document.getElementById('port-search-input');
    if (!input) return;
    const query = (input.value || '').trim();
    if (!query) {
        alert('항구명을 입력하세요.');
        return;
    }
    const all = getAllFishingPorts();
    const matched = all.filter(p => p.name && p.name.indexOf(query) !== -1);
    if (matched.length === 0) {
        alert(`"${query}"에 해당하는 항구를 찾을 수 없습니다.`);
        return;
    }
    if (matched.length === 1) {
        showPortOnMap(matched[0]);
        return;
    }
    const first = matched[0];
    showPortOnMap(first);
    if (matched.length > 1) {
        const names = matched.slice(0, 5).map(p => p.name).join(', ') + (matched.length > 5 ? ' 외 ' + (matched.length - 5) + '건' : '');
        console.log('검색 결과 여러 건:', names);
    }
}

function showPortListByCategory(category) {
    const all = getAllFishingPorts();
    const list = all.filter(p => p.category === category && p.lat && p.lng && !(p.lat === 0 && p.lng === 0));
    const container = document.getElementById('fishing-port-list');
    if (!container) return;
    document.querySelectorAll('.port-category-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-category') === category);
    });
    container.innerHTML = '';
    if (list.length === 0) {
        container.innerHTML = '<p class="port-list-hint">해당 구분의 어항이 없거나 좌표가 없습니다.</p>';
        return;
    }
    list.forEach(port => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'port-item-btn';
        btn.textContent = port.name;
        btn.onclick = () => showPortOnMap(port);
        container.appendChild(btn);
    });
}

// 페이지 로드 시 지도 초기화
document.addEventListener('DOMContentLoaded', function() {
    initMap();
    updateSelectedStationsList();
    const portSearchInput = document.getElementById('port-search-input');
    if (portSearchInput) {
        portSearchInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                searchFishingPort();
            }
        });
    }
});
