# -*- coding: utf-8 -*-
"""통합 엑셀용 '※ 자료: 기상연보 …' 출처 문구 생성 (관측소별 기간·이름)."""
from __future__ import annotations

from typing import Any, Dict, List, Tuple


def _to_int(v: Any, default: int = 0) -> int:
    if v is None or v == "":
        return default
    if isinstance(v, bool):
        return int(v)
    if isinstance(v, int):
        return v
    if isinstance(v, float):
        return int(v)
    s = str(v).strip()
    if not s:
        return default
    try:
        return int(float(s))
    except (TypeError, ValueError):
        return default


def _period_tuple(station: Dict[str, Any]) -> Tuple[int, int, int, int]:
    sy = _to_int(
        station.get("customStartYear")
        if station.get("customStartYear") not in (None, "")
        else None,
        0,
    )
    if sy == 0:
        sy = _to_int(station.get("custom_start_year"), 0)
    if sy == 0:
        sy = _to_int(station.get("str"), 0)

    ey = _to_int(
        station.get("customEndYear")
        if station.get("customEndYear") not in (None, "")
        else None,
        0,
    )
    if ey == 0:
        ey = _to_int(station.get("custom_end_year"), 0)
    if ey == 0:
        ey = _to_int(station.get("end"), 0)

    sm = _to_int(
        station.get("customStartMonth")
        if station.get("customStartMonth") not in (None, "")
        else None,
        0,
    )
    if sm == 0:
        sm = _to_int(station.get("custom_start_month"), 0)
    if sm == 0:
        sm = _to_int(station.get("strMonth"), 1)
    sm = max(1, min(12, sm))

    em = _to_int(
        station.get("customEndMonth")
        if station.get("customEndMonth") not in (None, "")
        else None,
        0,
    )
    if em == 0:
        em = _to_int(station.get("custom_end_month"), 0)
    if em == 0:
        em = _to_int(station.get("endMonth"), 12)
    em = max(1, min(12, em))

    return sy, sm, ey, em


def format_kma_yearbook_line(stations: List[Dict[str, Any]]) -> str:
    """
    예:
    1개: ※ 자료: 기상연보 (기상청, 1996년 01월 ~ 2025년 12월, 서산)
    2개: ※ 자료: 기상연보 (기상청, 1996년 01월 ~ 2004년 05월, 서산 / 2004년 06월 ~ 2025년 12월, 영광)
    """
    if not stations:
        return ""
    parts: List[str] = []
    for s in stations:
        sy, sm, ey, em = _period_tuple(s)
        name = str(s.get("name") or s.get("stationName") or s.get("station_name") or "").strip()
        if sy == 0 or ey == 0 or not name:
            continue
        parts.append(f"{sy}년 {sm:02d}월 ~ {ey}년 {em:02d}월, {name}")
    if not parts:
        return ""
    inner = " / ".join(parts)
    return f"※ 자료: 기상연보 (기상청, {inner})"


def _cat(x: Dict[str, Any]) -> str:
    return str(x.get("category") or x.get("Category") or "").strip()


def select_stations_for_role(payload: Dict[str, Any], role: str) -> List[Dict[str, Any]]:
    """프론트에서 넘긴 관측소 목록에서 역할별로 필터(선택 순서 유지)."""
    latest = payload.get("stationsLatest")
    if latest is None:
        latest = payload.get("stations_latest")
    if latest is None:
        latest = []
    shared = payload.get("stationsWeatherShared")
    if shared is None:
        shared = payload.get("stations_weather_shared")
    if shared is None:
        shared = []

    if role == "weather_shared":
        return [x for x in shared if _cat(x) == "기상관측소"]
    if role == "latest_weather":
        return [x for x in latest if _cat(x) == "기상관측소"]
    if role == "latest_wave":
        return [x for x in latest if _cat(x) == "파고부이관측소"]
    if role == "latest_dust":
        return [x for x in latest if _cat(x) == "황사관측소"]
    return []
