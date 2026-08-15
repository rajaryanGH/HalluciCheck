from app.services.search import search_web
from app.services.llm import ask_llm
import json


def verify_claim(claim: str):
    evidence = search_web(claim)

    # No useful evidence found
    if not evidence:
        return {
            "claim": claim,
            "verdict": "Not Enough Evidence",
            "confidence": 0,
            "reason": "No useful evidence was found to verify this claim.",
            "sources": []
        }

    clean_evidence = []

    for item in evidence:
        clean_evidence.append({
            "title": item["title"],
            "url": item["url"],
            "content": item["content"][:3000]
        })

    llm_response = ask_llm(claim, clean_evidence)

    try:
        result = json.loads(llm_response)
    except (json.JSONDecodeError, TypeError):
        return {
            "claim": claim,
            "verdict": "Not Enough Evidence",
            "confidence": 0,
            "reason": "The verification response could not be interpreted reliably.",
            "sources": [
                {
                    "title": item["title"],
                    "url": item["url"],
                    "content": item.get("content", "")[:3000]
                }
                for item in evidence
            ]
        }

    sources = []

    for item in evidence:
        sources.append({
            "title": item["title"],
            "url": item["url"],
            "content": item.get("content", "")[:3000]
        })

    verdict = result.get("verdict")
    confidence = result.get("confidence")
    reason = result.get("reason")

    if not verdict or confidence is None or not reason:
        return {
            "claim": claim,
            "verdict": "Not Enough Evidence",
            "confidence": 0,
            "reason": "The verification response was incomplete.",
            "sources": sources
        }

    return {
        "claim": claim,
        "verdict": verdict,
        "confidence": confidence,
        "reason": reason,
        "sources": sources
    }