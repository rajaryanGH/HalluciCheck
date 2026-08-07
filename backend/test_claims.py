from app.services.claim_extractor import extract_claims

text = """
Paris is the capital of France.
The Eiffel Tower is in Berlin.
India has 28 states.
I think pizza is the best food.
"""

claims = extract_claims(text)

print(claims)