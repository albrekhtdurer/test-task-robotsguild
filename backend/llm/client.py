from fastapi import Request
from openai import AsyncOpenAI
from pydantic import BaseModel

from config import LLMSettings


class LLMClient:
    def __init__(self, settings: LLMSettings):
        self.client = AsyncOpenAI(
            api_key=settings.api_key,
            base_url=settings.base_url,
        )
        self.settings = settings

    async def generate_structured(
        self, system: str, user: str, response_schema: BaseModel
    ) -> BaseModel:
        resp = await self.client.chat.completions.create(
            model=self.settings.model_name,
            messages=[
                {"role": "system", "content": system},
                {"role": "user", "content": user},
            ],
            response_format={
                "type": "json_object"
            },
            temperature=self.settings.temperature,
            top_p=self.settings.top_p,
            extra_body=self.settings.extra_body,
        )
        choice = resp.choices[0]
        if choice.finish_reason == "length":
            raise RuntimeError("LLM response truncated (finish_reason=length)")
        content = choice.message.content
        if not content or not content.strip():
            raise RuntimeError("LLM returned empty data")
        return response_schema.model_validate_json(content)

    async def generate_text(self, system: str, user: str) -> str:
        resp = await self.client.chat.completions.create(
            model=self.settings.model_name,
            messages=[
                {"role": "system", "content": system},
                {"role": "user", "content": user},
            ],
            temperature=self.settings.temperature,
            top_p=self.settings.top_p,
            extra_body=self.settings.extra_body,
        )
        choice = resp.choices[0]
        if choice.finish_reason == "length":
            raise RuntimeError("LLM response truncated (finish_reason=length)")
        content = choice.message.content
        if not content or not content.strip():
            raise RuntimeError("LLM returned empty summary")
        return content


def get_llm_client(request: Request) -> LLMClient:
    return request.app.state.llm_client
