from app.services.llm import ask_groq
import json


def extract_claims(text: str):
    prompt = f"""
You are an information extraction AI.

Extract EVERY factual claim from the text.

Rules:
- Do NOT verify whether a claim is true or false.
- Extract ALL factual statements, even if they are incorrect.
- Ignore opinions.
- Ignore greetings.
- Ignore questions.
- Return ONLY a JSON array of strings.
- Do NOT skip false claims.

Example:

Input:
Paris is the capital of France.
The Eiffel Tower is in Berlin.
I think pizza is delicious.

Output:
[
    "Paris is the capital of France.",
    "The Eiffel Tower is in Berlin."
]

Text:
{text}
"""

    response = ask_groq(prompt)

    try:
        return json.loads(response)
    except Exception:
        return []