# -*- coding: utf-8 -*-
"""openpyxl로 템플릿 복사 후 값 영역만 기입 (서식 유지). Excel 설치 불필요."""
from __future__ import annotations

import copy
import json
import logging
import re
import shutil
import tempfile
import unicodedata
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

from openpyxl import load_workbook
from openpyxl.workbook.workbook import Workbook
from openpyxl.worksheet.worksheet import Worksheet

from data_transform import build_all_matrices
from metadata_line import format_kma_yearbook_line, select_stations_for_role

logger = logging.getLogger(__name__)


def resolve_template_path(template_dir: Path, project_root: Path, tmpl_name: str) -> Path:
    """template/ 우선, 없으면 프로젝트 루트에서 동일 파일명 검색 (배포 시 루트만 두는 경우 대비)."""
    candidates = [template_dir / tmpl_name, project_root / tmpl_name]
    for p in candidates:
        if p.is_file():
            return p
    raise FileNotFoundError(
        f"템플릿 파일 없음: {tmpl_name}\n"
        f"다음 중 한 곳에 두세요:\n  - {candidates[0]}\n  - {candidates[1]}"
    )


def _col_letters_to_num(col: str) -> int:
    n = 0
    for c in col.upper():
        n = n * 26 + (ord(c) - ord("A") + 1)
    return n


def parse_a1(a1: str) -> Tuple[int, int]:
    m = re.match(r"^([A-Za-z]+)(\d+)$", a1.strip().replace("$", ""))
    if not m:
        raise ValueError(f"bad A1: {a1}")
    return int(m.group(2)), _col_letters_to_num(m.group(1))


def _norm_sheet_title(s: str) -> str:
    return unicodedata.normalize("NFKC", (s or "").strip())


def find_sheet(wb: Workbook, name: str) -> Optional[Worksheet]:
    """탭 이름: NFKC 정규화 후 정확 일치 우선, 접미·포함은 모호하면 짧은 탭을 선택(예: 1)맑음 vs 11)맑음)."""
    raw = (name or "").strip()
    req = _norm_sheet_title(raw)
    if not req:
        return None
    pairs = [(_norm_sheet_title(sn), sn, wb[sn]) for sn in wb.sheetnames]
    for nn, sn, ws in pairs:
        if nn == req:
            return ws
    for nn, sn, ws in pairs:
        if sn.strip() == raw:
            return ws
    end_matches = [(len(nn), ws) for nn, sn, ws in pairs if nn.endswith(req)]
    if end_matches:
        return min(end_matches, key=lambda x: x[0])[1]
    start_matches = [(len(nn), ws) for nn, sn, ws in pairs if len(nn) >= 4 and req.endswith(nn)]
    if start_matches:
        return max(start_matches, key=lambda x: x[0])[1]
    sub_in = [ws for nn, sn, ws in pairs if req in nn]
    if len(sub_in) == 1:
        return sub_in[0]
    sub_rev = [ws for nn, sn, ws in pairs if len(nn) >= 4 and nn in req]
    if len(sub_rev) == 1:
        return sub_rev[0]
    return None


def write_matrix(ws: Worksheet, start_a1: str, matrix: List[List[Any]], max_rows: int = 5000) -> None:
    if not matrix:
        return
    row0, col0 = parse_a1(start_a1)
    nrows = min(len(matrix), max_rows)
    ncols = max(len(r) for r in matrix[:nrows]) if matrix else 0
    if ncols == 0:
        return
    trimmed: List[List[Any]] = []
    for r in matrix[:nrows]:
        row = list(r[:ncols]) if len(r) >= ncols else list(r) + [""] * (ncols - len(r))
        trimmed.append(row)
    h = len(trimmed)
    w = len(trimmed[0])
    for ri in range(h):
        for ci in range(w):
            val = trimmed[ri][ci]
            # 빈 값은 쓰지 않음 → 템플릿에 있는 위·아래첨자 등 서식이 있는 빈 칸을 덮어쓰지 않음
            if val is None or val == "":
                continue
            ws.cell(row=row0 + ri, column=col0 + ci, value=val)


def write_cell_value(ws: Worksheet, cell_a1: str, value: Any) -> None:
    """병합 범위면 좌상단 셀에 기록 (openpyxl은 병합의 대표 셀에만 값이 보임)."""
    row, col = parse_a1(cell_a1)
    for mrange in ws.merged_cells.ranges:
        if mrange.min_row <= row <= mrange.max_row and mrange.min_col <= col <= mrange.max_col:
            row, col = mrange.min_row, mrange.min_col
            break
    cell = ws.cell(row=row, column=col)
    # rich_text=True 로 연 뒤에도 단일 문자열 대입은 해당 셀의 복합 서식은 유지되지 않음.
    # 셀 단위 글꼴·맞춤·테두리·채우기는 유지해 템플릿과 최대한 맞춤.
    font = copy.copy(cell.font)
    alignment = copy.copy(cell.alignment)
    border = copy.copy(cell.border)
    fill = copy.copy(cell.fill)
    number_format = cell.number_format
    protection = copy.copy(cell.protection)
    cell.value = value
    cell.font = font
    cell.alignment = alignment
    cell.border = border
    cell.fill = fill
    cell.number_format = number_format
    cell.protection = protection


def fill_template(
    template_path: Path,
    mapping: dict,
    matrices: dict,
    output_path: Path,
    payload: dict,
) -> None:
    weather_m = matrices.get("weather") or {}
    phen_m = matrices.get("phenomenon") or {}
    basic_m = matrices.get("basic") or {}

    # rich_text=True: 위·아래첨자 등 인라인 서식이 저장 단계에서 크게 줄어드는 것을 완화 (openpyxl 3.1+)
    wb = load_workbook(
        filename=str(template_path),
        keep_vba=False,
        data_only=False,
        rich_text=True,
    )
    try:
        for item in mapping.get("metadata_cells") or []:
            role = item.get("role")
            cell_a1 = item.get("cell")
            if not role or not cell_a1:
                continue
            sheet_names: List[str] = []
            if item.get("sheets"):
                sheet_names = [str(x).strip() for x in item["sheets"] if x]
            elif item.get("sheet"):
                sheet_names = [str(item["sheet"]).strip()]
            if not sheet_names:
                continue
            stations = select_stations_for_role(payload, role)
            text = format_kma_yearbook_line(stations)
            sh = None
            for sn in sheet_names:
                sh = find_sheet(wb, sn)
                if sh:
                    break
            if not sh:
                logger.warning(
                    "metadata_cells: 시트를 찾지 못해 건너뜀 role=%s cell=%s 후보=%s",
                    role,
                    cell_a1,
                    sheet_names,
                )
                continue
            cell_ref = str(cell_a1).strip()
            write_cell_value(sh, cell_ref, text)
            if not text and stations:
                logger.warning(
                    "metadata_cells: 출처 문구가 비었음(기간·이름 파싱 실패 가능) role=%s cell=%s 시트=%s 관측소수=%s",
                    role,
                    cell_ref,
                    sh.title,
                    len(stations),
                )
            elif not text and not stations:
                logger.info(
                    "metadata_cells: 역할에 맞는 관측소 없음 role=%s cell=%s 시트=%s",
                    role,
                    cell_ref,
                    sh.title,
                )

        for key, spec in mapping.get("weather", {}).items():
            shn = spec.get("sheet")
            mat = weather_m.get(key) or []
            sh = find_sheet(wb, shn) if shn else None
            if not sh:
                continue
            write_matrix(sh, spec.get("start", "B4"), mat, int(spec.get("max_rows", 5000)))

        for key, spec in mapping.get("phenomenon", {}).items():
            shn = spec.get("sheet")
            mat = phen_m.get(key) or []
            sh = find_sheet(wb, shn) if shn else None
            if not sh:
                continue
            write_matrix(sh, spec.get("start", "B3"), mat, int(spec.get("max_rows", 5000)))

        for key, spec in mapping.get("basic_monthly", {}).items():
            shn = spec.get("sheet")
            mat = basic_m.get(key) or []
            sh = find_sheet(wb, shn) if shn else None
            if not sh:
                continue
            write_matrix(sh, spec.get("start", "B8"), mat, int(spec.get("max_rows", 5000)))

        for key, spec in mapping.get("basic_wind_dir16", {}).items():
            shn = spec.get("sheet")
            mat = basic_m.get(key) or []
            sh = find_sheet(wb, shn) if shn else None
            if not sh:
                continue
            write_matrix(sh, spec.get("start", "B8"), mat, int(spec.get("max_rows", 5000)))

        for key, spec in mapping.get("basic_wind_speed_dir", {}).items():
            shn = spec.get("sheet")
            mat = basic_m.get(key) or []
            sh = find_sheet(wb, shn) if shn else None
            if not sh:
                continue
            max_span = int(spec.get("max_row_span", 200))
            write_matrix(sh, spec.get("start", "B13"), mat[:max_span], max_span)

        wb.save(str(output_path.absolute()))
    finally:
        wb.close()


def run_export(
    payload: dict,
    mapping_path: Path,
    template_dir: Path,
    template_name: Optional[str],
) -> Path:
    mapping = json.loads(mapping_path.read_text(encoding="utf-8"))
    tmpl_name = template_name or mapping.get("template_filename", "기상자료(지역명).xlsx")
    project_root = template_dir.resolve().parent
    template_path = resolve_template_path(template_dir, project_root, tmpl_name)
    logger.info("엑셀 템플릿 사용: %s", template_path)

    matrices = build_all_matrices(payload, mapping)

    out_dir = Path(tempfile.mkdtemp(prefix="excel_out_"))
    out_file = out_dir / "기상자료_통합산정결과.xlsx"
    work_copy = out_dir / "_work_template.xlsx"
    shutil.copy2(template_path, work_copy)

    fill_template(work_copy, mapping, matrices, out_file, payload)
    try:
        work_copy.unlink(missing_ok=True)
    except OSError:
        pass
    return out_file
