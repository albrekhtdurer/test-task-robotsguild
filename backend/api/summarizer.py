import os

from dotenv import load_dotenv
from fastapi import APIRouter, Depends

from llm.get_client import get_openai_client
from models.transcript import Transcript

router = APIRouter(prefix="/summarizer")

load_dotenv()


@router.post("/")
async def extract_summarization(payload: Transcript,
                                client=Depends(get_openai_client)):

    text = payload.text
    reply = await client.chat.completions.create(
        model=os.getenv("MODEL", "gemini-3.1-flash-lite"),
        messages=[
            {
                "role": "user",
                "content":
                "Создай краткое резюме этой встречи и список задач.\n\n"
                + text,
            }
        ],
    )
    return {"data": reply.choices[0].message.content}
