"""Settings load from environment (no live database required)."""

from __future__ import annotations

import sys
from pathlib import Path

import pytest

BACKEND = Path(__file__).resolve().parents[1] / "backend"
sys.path.insert(0, str(BACKEND))


@pytest.fixture
def configured_env(monkeypatch, tmp_path):
    monkeypatch.setenv(
        "DATABASE_URL",
        "postgresql+asyncpg://gameedge:gameedge@127.0.0.1:5432/gameedge",
    )
    monkeypatch.setenv(
        "DATABASE_SYNC_URL",
        "postgresql://gameedge:gameedge@127.0.0.1:5432/gameedge",
    )
    monkeypatch.setenv("SECRET_KEY", "test-secret")
    monkeypatch.setenv("JWT_SECRET", "test-jwt")
    monkeypatch.setenv("ML_MODEL_PATH", str(tmp_path / "models"))
    monkeypatch.setenv(
        "BACKEND_CORS_ORIGINS",
        '["http://localhost:3000","http://example.com"]',
    )
    for name in list(sys.modules):
        if name == "app" or name.startswith("app."):
            del sys.modules[name]
    return tmp_path


def test_settings_load_from_env(configured_env):
    from app.core.config import Settings, settings

    assert settings.JWT_ALGORITHM == "HS256"
    assert settings.BACKEND_CORS_ORIGINS == [
        "http://localhost:3000",
        "http://example.com",
    ]
    assert (configured_env / "models").is_dir()


def test_cors_validator_accepts_comma_separated(configured_env):
    from app.core.config import Settings

    loaded = Settings(BACKEND_CORS_ORIGINS="http://localhost:3000,http://example.com")
    assert loaded.BACKEND_CORS_ORIGINS == [
        "http://localhost:3000",
        "http://example.com",
    ]
