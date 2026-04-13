# -*- coding: utf-8 -*-
"""프론트 JSON → 템플릿용 2차원 배열 변환 (행: 시간 순 이어붙임, 열: 월 또는 방위)."""
from __future__ import annotations

import json
from concurrent.futures import ThreadPoolExecutor, as_completed
from typing import Any, Callable, List, Optional, Tuple


def _mc_get(mc: Any, m: int) -> Any:
    if not mc:
        return ""
    if isinstance(mc, dict):
        v = mc.get(m)
        if v is None:
            v = mc.get(str(m))
        return "" if v is None else v
    return ""


def _norm_cell(v: Any) -> Any:
    if v is None or v == "":
        return ""
    if v == "-":
        return ""
    return v


def flatten_weather_category(
    rows: Optional[List[dict]], stations_order: List[dict]
) -> List[List[Any]]:
    """최신작업일수: 관측소 선택 순 → 각 관측소 연도 오름차순, 행당 12개 월."""
    if not rows:
        return []
    out: List[List[Any]] = []
    codes_order = [str(s.get("code")) for s in stations_order]
    by_code: dict[str, List[dict]] = {c: [] for c in codes_order}
    for r in rows:
        c = str(r.get("station") or r.get("stationCode") or "")
        if c in by_code:
            by_code[c].append(r)
    for code in codes_order:
        chunk = by_code.get(code) or []
        chunk.sort(key=lambda x: int(x.get("year") or 0))
        for r in chunk:
            mc = r.get("monthlyCounts") or {}
            out.append([_norm_cell(_mc_get(mc, m)) for m in range(1, 13)])
    return out


def flatten_phenomenon_category(
    phenomenon_block: Optional[dict], stations_order: List[dict]
) -> List[List[Any]]:
    if not phenomenon_block:
        return []
    results = phenomenon_block.get("results") or []
    codes_order = [str(s.get("code")) for s in stations_order]
    by_station = {str(sr.get("stationCode")): sr for sr in results}
    out: List[List[Any]] = []
    for code in codes_order:
        sr = by_station.get(code)
        if not sr:
            continue
        yd = sr.get("yearData") or {}
        years = sorted(int(y) for y in yd.keys())
        for y in years:
            year_data = yd.get(str(y)) or yd.get(y) or {}
            if year_data.get("error"):
                out.append([""] * 12)
                continue
            mc = year_data.get("monthlyCounts") or {}
            out.append([_norm_cell(_mc_get(mc, m)) for m in range(1, 13)])
    return out


def flatten_basic_simple_monthly(
    basic_block: Optional[dict], stations_order: List[dict]
) -> List[List[Any]]:
    """기초자료 월별 value 한 줄."""
    if not basic_block:
        return []
    results = basic_block.get("results") or []
    codes_order = [str(s.get("code")) for s in stations_order]
    by_station = {str(sr.get("stationCode")): sr for sr in results}
    out: List[List[Any]] = []
    for code in codes_order:
        sr = by_station.get(code)
        if not sr:
            continue
        yd = sr.get("yearData") or {}
        years = sorted(int(y) for y in yd.keys())
        for y in years:
            year_data = yd.get(str(y)) or yd.get(y) or {}
            if year_data.get("error"):
                out.append([""] * 12)
                continue
            md = year_data.get("monthlyData") or {}
            row = []
            for m in range(1, 13):
                mo = md.get(m) or md.get(str(m)) or {}
                val = mo.get("value")
                row.append(_norm_cell(val if val is not None else mo.get("mean")))
            out.append(row)
    return out


def flatten_wind_16_directions(
    basic_block: Optional[dict], stations_order: List[dict]
) -> List[List[Any]]:
    """풍향별최대풍속: 연도당 1행, 16방위 (JS ExcelExporter와 동일 로직)."""
    dirs = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"]
    if not basic_block:
        return []
    results = basic_block.get("results") or []
    codes_order = [str(s.get("code")) for s in stations_order]
    by_station = {str(sr.get("stationCode")): sr for sr in results}
    out: List[List[Any]] = []
    for code in codes_order:
        sr = by_station.get(code)
        if not sr:
            continue
        yd = sr.get("yearData") or {}
        years = sorted(int(y) for y in yd.keys())
        for y in years:
            year_data = yd.get(str(y)) or yd.get(y) or {}
            row: List[Any] = []
            if year_data.get("error"):
                out.append([""] * 16)
                continue
            md_all = year_data.get("monthlyData") or {}
            for dname in dirs:
                best = 0.0
                for m in range(1, 13):
                    mo = md_all.get(m) or md_all.get(str(m)) or {}
                    if isinstance(mo, dict) and dname in mo:
                        try:
                            val = float(mo[dname])
                            if val > best:
                                best = val
                        except (TypeError, ValueError):
                            pass
                row.append(round(best, 1) if best else "")
            out.append(row)
    return out


def flatten_wind_speed_direction_pairs(
    basic_block: Optional[dict], stations_order: List[dict]
) -> List[List[Any]]:
    """최대풍속및풍향 / 순간최대: 연도당 풍속 행 + 풍향 행 (12열)."""
    if not basic_block:
        return []
    results = basic_block.get("results") or []
    codes_order = [str(s.get("code")) for s in stations_order]
    by_station = {str(sr.get("stationCode")): sr for sr in results}
    out: List[List[Any]] = []
    for code in codes_order:
        sr = by_station.get(code)
        if not sr:
            continue
        yd = sr.get("yearData") or {}
        years = sorted(int(y) for y in yd.keys())
        for y in years:
            year_data = yd.get(str(y)) or yd.get(y) or {}
            speed_row = []
            dir_row = []
            if year_data.get("error"):
                out.append([""] * 12)
                out.append([""] * 12)
                continue
            md_all = year_data.get("monthlyData") or {}
            for m in range(1, 13):
                mo = md_all.get(m) or md_all.get(str(m)) or {}
                if not isinstance(mo, dict):
                    speed_row.append("")
                    dir_row.append("")
                    continue
                ws = mo.get("windSpeed")
                if isinstance(ws, dict):
                    speed_row.append(_norm_cell(ws.get("max")))
                else:
                    speed_row.append("")
                wd = mo.get("windDirection")
                if isinstance(wd, dict):
                    d = wd.get("mostFrequent") or wd.get("direction") or ""
                    dir_row.append(d if d is not None else "")
                else:
                    dir_row.append(_norm_cell(wd) if wd is not None else "")
            out.append(speed_row)
            out.append(dir_row)
    return out


def build_all_matrices(
    payload: dict,
    mapping: dict,
    executor: Optional[ThreadPoolExecutor] = None,
) -> dict:
    """
    병렬로 각 시트 블록용 matrix 생성.
    반환: { 'weather': {k: matrix}, 'phenomenon': {...}, 'basic': {...} }
    """
    stations_latest = payload.get("stationsLatest") or []
    stations_weather = payload.get("stationsWeatherShared") or []

    weather = payload.get("weatherProcessedData") or {}
    phen = payload.get("phenomenonProcessedData") or {}
    basic = payload.get("basicProcessedData") or {}

    phen_data = phen.get("phenomenonData") if isinstance(phen, dict) else {}
    basic_results = basic.get("basicDataResults") if isinstance(basic, dict) else {}

    weather_keys = list(mapping.get("weather", {}).keys())
    phen_keys = list(mapping.get("phenomenon", {}).keys())
    basic_m_keys = list(mapping.get("basic_monthly", {}).keys())
    basic_w_keys = list(mapping.get("basic_wind_speed_dir", {}).keys())
    basic_d16_keys = list(mapping.get("basic_wind_dir16", {}).keys())

    def job_w(k: str) -> Tuple[str, str, List[List[Any]]]:
        rows = weather.get(k)
        if isinstance(rows, list):
            return "weather", k, flatten_weather_category(rows, stations_latest)
        return "weather", k, []

    def job_ph(k: str) -> Tuple[str, str, List[List[Any]]]:
        block = phen_data.get(k) if isinstance(phen_data, dict) else None
        return "phenomenon", k, flatten_phenomenon_category(block, stations_weather)

    def job_b(k: str) -> Tuple[str, str, List[List[Any]]]:
        block = (basic_results.get(k) or {}) if isinstance(basic_results, dict) else {}
        return "basic", k, flatten_basic_simple_monthly(block, stations_weather)

    def job_b16(k: str) -> Tuple[str, str, List[List[Any]]]:
        block = (basic_results.get(k) or {}) if isinstance(basic_results, dict) else {}
        return "basic", k, flatten_wind_16_directions(block, stations_weather)

    def job_bwd(k: str) -> Tuple[str, str, List[List[Any]]]:
        block = (basic_results.get(k) or {}) if isinstance(basic_results, dict) else {}
        return "basic", k, flatten_wind_speed_direction_pairs(block, stations_weather)

    futures = []
    ex = executor or ThreadPoolExecutor(max_workers=8)
    own_executor = executor is None
    try:
        for k in weather_keys:
            futures.append(ex.submit(job_w, k))
        for k in phen_keys:
            futures.append(ex.submit(job_ph, k))
        for k in basic_m_keys:
            futures.append(ex.submit(job_b, k))
        for k in basic_d16_keys:
            futures.append(ex.submit(job_b16, k))
        for k in basic_w_keys:
            futures.append(ex.submit(job_bwd, k))

        out_weather: dict = {}
        out_phen: dict = {}
        out_basic: dict = {}
        for fu in as_completed(futures):
            kind, key, matrix = fu.result()
            if kind == "weather":
                out_weather[key] = matrix
            elif kind == "phenomenon":
                out_phen[key] = matrix
            else:
                out_basic[key] = matrix
    finally:
        if own_executor:
            ex.shutdown(wait=True)

    return {"weather": out_weather, "phenomenon": out_phen, "basic": out_basic}
