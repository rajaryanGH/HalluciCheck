from app.services.search import search_web
from app.services.llm import ask_llm
import json


def verify_claim(claim: str):
    evidence = search_web(claim)

    llm_response = ask_llm(claim, evidence)

    result = json.loads(llm_response)

    sources = []

    for item in evidence:
        sources.append({
        "title": item["title"],
        "url": item["url"]
        })

    return {
        "claim": claim,
        "verdict": result["verdict"],
        "confidence": result["confidence"],
        "reason": result["reason"],
        "sources": sources
    }