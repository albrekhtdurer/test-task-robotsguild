from pathlib import Path

PROMPTS_DIR = Path(__file__).resolve().parent.parent / "llm" / "prompts"


def load_prompt(name: str) -> str:
    """Load a prompt template by filename (without .md)."""
    return (PROMPTS_DIR / f"{name}.md").read_text(encoding="utf-8")
