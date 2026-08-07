from app.services.search import search_web
from app.services.llm import ask_llm


def analyze_text(text: str):
    evidence = search_web(text)

    analysis = ask_llm(text, evidence)

    return {
        "success": True,
        "message": "Analysis completed successfully",
        "received_text": analysis,
    }