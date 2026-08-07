from pydantic import BaseModel, Field


class AnalyzeRequest(BaseModel):
    text: str = Field(
        min_length=5,
        max_length=1000,
        description="Text to analyze"
    )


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