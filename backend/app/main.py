from fastapi import FastAPI
from app.routes.analyze import router as analyze_router

app = FastAPI(title="HalluciCheck API")

app.include_router(analyze_router)