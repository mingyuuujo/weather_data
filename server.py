"""
Vercel FastAPI 진입점.
로컬: backend 디렉터리에서 `uvicorn main:app --reload` (기존과 동일).
"""
from __future__ import annotations

import sys
from pathlib import Path

_backend_dir = Path(__file__).resolve().parent / "backend"
sys.path.insert(0, str(_backend_dir))

import main as _main

app = _main.app
