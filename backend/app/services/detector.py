import json

from app.services.search import search_web
from app.services.llm import ask_llm


def analyze_text(text: str):
    evidence = search_web(text)

    llm_response = ask_llm(text, evidence)

    result = json.loads(llm_response)

    sources = []

    for item in evidence:
        sources.append({
            "title": item["title"],
            "url": item["url"]
        })

    return {
        "success": True,
        "message": "Analysis completed successfully",
        "result": result,
        "sources": sources
    }