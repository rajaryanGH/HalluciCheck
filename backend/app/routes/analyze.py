from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()


class AnalyzeRequest(BaseModel):
    text: str


@router.post("/analyze")
def analyze(request: AnalyzeRequest):
    return {
        "success": True,
        "message": "Analysis received successfully!",
        "received_text": request.text,
    }