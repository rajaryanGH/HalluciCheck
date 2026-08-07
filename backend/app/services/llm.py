from groq import Groq
from app.config import GROQ_API_KEY, LLM_MODEL

client = Groq(api_key=GROQ_API_KEY)


def ask_llm(claim: str, evidence: list):
    prompt = f"""
You are a fact-checking AI.

Claim:
{claim}

Evidence:
{evidence}

Based ONLY on the evidence above, respond in this JSON format.

{{
    "verdict": "True | False | Partially True | Not Enough Evidence",
    "confidence": 0-100,
    "reason": "short explanation"
}}

Return ONLY valid JSON.
"""

    response = client.chat.completions.create(
        model=LLM_MODEL,
        messages=[
            {
                "role": "user",
                "content": prompt,
            }
        ],
        temperature=0,
    )

    return response.choices[0].message.content