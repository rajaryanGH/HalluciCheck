from app.services.llm import ask_llm


def analyze_text(text: str):
    answer = ask_llm(f"Reply with exactly one sentence: {text}")

    return {
        "success": True,
        "message": "LLM connected successfully",
        "received_text": answer,
    }