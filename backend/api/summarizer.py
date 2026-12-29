from fastapi import APIRouter, Depends

from llm.client import get_llm_client
from models.transcript import Transcript
from services.analyze_meeting import analyze_meeting

router = APIRouter(prefix="/summarizer")


@router.post("/")
async def extract_summarization(
    payload: Transcript,
    client=Depends(get_llm_client),
):
    return await analyze_meeting(client, payload.text)
