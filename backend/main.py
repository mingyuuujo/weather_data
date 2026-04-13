# -*- coding: utf-8 -*-
"""FastAPI: 통합 산정 JSON → openpyxl 템플릿 엑셀 생성."""
from __future__ import annotations

import shutil
from pathlib import Path

from fastapi import BackgroundTasks, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, ConfigDict, Field
from typing import Any, Dict, List, Optional

BASE_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = BASE_DIR.parent
TEMPLATE_DIR = PROJECT_ROOT / "template"
MAPPING_PATH = BASE_DIR / "sheet_mapping.json"

app = FastAPI(title="기상자료 통합 엑셀 API", version="1.0.0")
# allow_credentials=True 와 allow_origins=["*"] 는 브라우저 규격상 함께 쓰면 안 됨 → fetch 기본 동작과 맞게 credentials 끔
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


class UnifiedExportBody(BaseModel):
    """프론트에서 보내는 통합 산정 페이로드 (필드는 선택 — 있는 항목만 채움)."""

    model_config = ConfigDict(extra="allow")

    weatherProcessedData: Optional[Dict[str, Any]] = None
    stationsLatest: List[Dict[str, Any]] = Field(default_factory=list)
    phenomenonProcessedData: Optional[Dict[str, Any]] = None
    basicProcessedData: Optional[Dict[str, Any]] = None
    stationsWeatherShared: List[Dict[str, Any]] = Field(default_factory=list)
    templateFilename: Optional[str] = None


def _cleanup_outfile(path: Path) -> None:
    try:
        parent = path.parent
        if parent.name.startswith("excel_out_") and parent.is_dir():
            shutil.rmtree(parent, ignore_errors=True)
    except OSError:
        pass


@app.get("/health")
def health():
    tmpl = "기상자료(지역명).xlsx"
    if MAPPING_PATH.is_file():
        try:
            import json

            tmpl = json.loads(MAPPING_PATH.read_text(encoding="utf-8")).get("template_filename", tmpl)
        except Exception:
            pass
    t1 = TEMPLATE_DIR / tmpl
    t2 = PROJECT_ROOT / tmpl
    resolved = None
    try:
        from excel_openpyxl import resolve_template_path

        resolved = str(resolve_template_path(TEMPLATE_DIR, PROJECT_ROOT, tmpl))
    except FileNotFoundError:
        pass
    return {
        "ok": True,
        "template_dir": str(TEMPLATE_DIR),
        "template_filename": tmpl,
        "template_resolved_path": resolved,
        "template_search_paths": [str(t1), str(t2)],
        "mapping": MAPPING_PATH.is_file(),
    }


@app.post("/api/excel/unified-export")
def unified_export(body: UnifiedExportBody, background_tasks: BackgroundTasks):
    if not MAPPING_PATH.is_file():
        raise HTTPException(500, "sheet_mapping.json 없음")
    # exclude_none=True 는 중첩 dict/list 안의 None 처리에서 클라이언트 페이로드가 달라질 수 있어 통합 내보내기는 전체 덤프 사용
    payload = body.model_dump(exclude_none=False, mode="python")
    if not payload.get("stationsLatest") and isinstance(payload.get("stations_latest"), list):
        payload["stationsLatest"] = payload["stations_latest"]
    if not payload.get("stationsWeatherShared") and isinstance(payload.get("stations_weather_shared"), list):
        payload["stationsWeatherShared"] = payload["stations_weather_shared"]
    try:
        from excel_openpyxl import run_export

        out_path = run_export(
            payload,
            MAPPING_PATH,
            TEMPLATE_DIR,
            body.templateFilename,
        )
    except FileNotFoundError as e:
        raise HTTPException(status_code=400, detail=str(e)) from e
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"엑셀 생성 실패: {e!s}") from e

    from fastapi.responses import FileResponse

    background_tasks.add_task(_cleanup_outfile, out_path)
    return FileResponse(
        path=str(out_path),
        filename="기상자료_통합산정결과.xlsx",
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    )


# API 라우트 등록 후 마지막에 마운트: 웹 루트는 http://127.0.0.1:8000/index.html 로 열어 같은 출처로 API 호출 가능
app.mount(
    "/",
    StaticFiles(directory=str(PROJECT_ROOT), html=True),
    name="site",
)


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
