import os
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from api.summarizer import router as summarizer_router
from config import LLMSettings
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

origins = [
    o.strip() for o in os.environ.get("ALLOWED_ORIGINS", "").split(",")
    if o.strip()
]
origins += ["http://localhost:5173", "http://127.0.0.1:5173"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(summarizer_router, prefix="/api/v1")


@app.get("/")
async def read_root():
    return {"Hello": "Robotsguild"}
