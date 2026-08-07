from fastapi import APIRouter
from app.models.schemas import AnalyzeRequest, AnalyzeResponse
from app.services.detector import analyze_text

router = APIRouter()


@router.post("/analyze")
def analyze(request: AnalyzeRequest):
    return analyze_text(request.text)