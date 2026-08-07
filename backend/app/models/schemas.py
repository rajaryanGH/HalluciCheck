from pydantic import BaseModel


class AnalyzeRequest(BaseModel):
    text: str


class AnalysisResult(BaseModel):
    verdict: str
    confidence: int
    reason: str


class Source(BaseModel):
    title: str
    url: str


class AnalyzeResponse(BaseModel):
    success: bool
    message: str
    result: AnalysisResult
    sources: list[Source]