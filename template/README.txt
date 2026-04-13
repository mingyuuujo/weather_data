이 폴더에 엑셀 템플릿 파일을 두세요.
(없으면 서버는 같은 이름 파일을 프로젝트 루트(이 폴더의 상위)에서도 찾습니다.)

파일 이름: 기상자료(지역명).xlsx
(이름을 바꾸면 backend/sheet_mapping.json 의 "template_filename" 과 맞추세요.)

시트 탭 이름은 backend/sheet_mapping.json 에 정의한 이름과 일치해야 합니다.
실제 파일의 탭 이름이 다르면 sheet_mapping.json 만 수정하면 됩니다.

※ 통합 엑셀 생성은 서버에서 openpyxl로 처리합니다. Microsoft Excel 설치는 필요 없습니다.
