from groq import Groq
from app.config import GROQ_API_KEY, LLM_MODEL
from groq import RateLimitError

client = Groq(api_key=GROQ_API_KEY)

def ask_groq(prompt: str):
    response = client.chat.completions.create(
        model=LLM_MODEL,
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0
    )

    return response.choices[0].message.content

def ask_llm(claim: str, evidence: list):
    prompt = f"""
You are an AI fact-checking assistant.

Your task is to determine whether the claim is supported by the provided evidence.

Claim:
{claim}

Evidence:
{evidence}

Rules:
- Use ONLY the evidence provided.
- Do not use outside knowledge.
- If the evidence is insufficient, return "Not Enough Evidence".
- Confidence must be an integer between 0 and 100.
- Return ONLY valid JSON.
- Do not include markdown or code fences.

Response format:

{{
  "verdict": "True | False | Partially True | Not Enough Evidence",
  "confidence": 95,
  "reason": "A short explanation."
}}
"""
    try:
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

    except RateLimitError:
        raise Exception("Groq API rate limit exceeded.")