import os
from contextlib import asynccontextmanager

from dotenv import load_dotenv
from fastapi import FastAPI
from openai import AsyncOpenAI

from api.summarizer import router as summarizer_router

load_dotenv()


@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.openai_client = AsyncOpenAI(
        api_key=os.getenv("API_KEY", "your-api-key"),
        base_url=os.getenv("BASE_MODEL_URL", "https://api.openai.com/v1"),
    )
    yield
    await app.state.openai_client.close()


app = FastAPI(lifespan=lifespan)
app.include_router(summarizer_router, prefix="/api/v1")


@app.get("/")
async def read_root():
    return {"Hello": "Robotsguild"}
