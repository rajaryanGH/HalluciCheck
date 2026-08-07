from app.services.risk_calculator import calculate_risk

claims = [
    {"verdict": "True"},
    {"verdict": "False"},
    {"verdict": "False"},
]

print(calculate_risk(claims))