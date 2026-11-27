"""
Drop-in Dual-AI Client for Python (Groq Primary -> Gemini Fallback -> Ollama Local Fallback)
Uses the standard `openai` Python SDK with OpenAI-compatible base URLs.
Dependencies: pip install openai python-dotenv
"""

from __future__ import annotations

import os
import time
from dataclasses import dataclass
from typing import List, Dict, Optional

from openai import OpenAI


@dataclass
class AIResponse:
    reply: str
    provider: str
    model: str
    latency_ms: int
    fallback_used: bool


def _is_valid_key(key: Optional[str]) -> bool:
    if not key:
        return False
    cleaned = key.strip().lower()
    return len(cleaned) > 8 and not any(
        p in cleaned for p in ("your-api-key", "your_api_key", "isi_api_key", "changeme")
    )


class DualAIClient:
    """Automatic failover client: Groq (Primary) -> Google Gemini (Fallback) -> Ollama (Optional Local)."""

    def __init__(
        self,
        system_prompt: str = "You are a helpful assistant.",
        timeout_sec: float = 12.0,
        temperature: float = 0.2,
    ) -> None:
        self.system_prompt = system_prompt
        self.timeout_sec = timeout_sec
        self.temperature = temperature

        self.providers = []

        groq_key = os.getenv("GROQ_API_KEY")
        if _is_valid_key(groq_key):
            self.providers.append(
                {
                    "name": "groq",
                    "model": os.getenv("GROQ_MODEL", "llama-3.3-70b-versatile"),
                    "client": OpenAI(
                        api_key=groq_key,
                        base_url="https://api.groq.com/openai/v1",
                        timeout=timeout_sec,
                    ),
                }
            )

        gemini_key = os.getenv("GEMINI_API_KEY")
        if _is_valid_key(gemini_key):
            self.providers.append(
                {
                    "name": "gemini",
                    "model": os.getenv("GEMINI_MODEL", "gemini-2.5-flash"),
                    "client": OpenAI(
                        api_key=gemini_key,
                        base_url="https://generativelanguage.googleapis.com/v1beta/openai/",
                        timeout=timeout_sec,
                    ),
                }
            )

        if os.getenv("USE_OLLAMA_FALLBACK", "").lower() in ("1", "true", "yes"):
            self.providers.append(
                {
                    "name": "ollama",
                    "model": os.getenv("OLLAMA_MODEL", "qwen2.5-coder:7b"),
                    "client": OpenAI(
                        api_key="ollama",
                        base_url=os.getenv("OLLAMA_BASE_URL", "http://localhost:11434/v1"),
                        timeout=timeout_sec,
                    ),
                }
            )

    def chat(
        self,
        user_message: str,
        history: Optional[List[Dict[str, str]]] = None,
    ) -> AIResponse:
        start = time.perf_counter()
        messages: List[Dict[str, str]] = []
        if self.system_prompt:
            messages.append({"role": "system", "content": self.system_prompt})
        if history:
            messages.extend(history)
        messages.append({"role": "user", "content": user_message})

        errors: List[str] = []
        for idx, p in enumerate(self.providers):
            try:
                resp = p["client"].chat.completions.create(
                    model=p["model"],
                    messages=messages,
                    temperature=self.temperature,
                )
                text = (resp.choices[0].message.content or "").strip()
                if text:
                    elapsed = int((time.perf_counter() - start) * 1000)
                    return AIResponse(
                        reply=text,
                        provider=p["name"],
                        model=p["model"],
                        latency_ms=elapsed,
                        fallback_used=(idx > 0),
                    )
            except Exception as exc:
                errors.append(f"{p['name']}: {exc}")

        raise RuntimeError(
            f"All configured AI providers failed: {' | '.join(errors) or 'No API keys set'}"
        )
