from pydantic_settings import BaseSettings


class LLMSettings(BaseSettings):
    api_key: str
    base_url: str
    model_name: str = "deepseek-flash"
    temperature: float = 0.0
    top_p: float = 0.1
    extra_body: dict = {"thinking": {"type": "disabled"}}

    class Config:
        env_file = ".env"
