from contextlib import asynccontextmanager

from fastapi import FastAPI

from config import LLMSettings
from api.summarizer import router as summarizer_router
from llm.client import LLMClient


@asynccontextmanager
async def lifespan(app: FastAPI):
    settings = LLMSettings()
    app.state.llm_client = LLMClient(settings)
    try:
        yield
    finally:
        await app.state.llm_client.client.close()


app = FastAPI(lifespan=lifespan)

app.include_router(summarizer_router, prefix="/api/v1")


@app.get("/")
async def read_root():
    return {"Hello": "Robotsguild"}
