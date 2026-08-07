def calculate_risk(claims):
    total = len(claims)

    if total == 0:
        return {
            "score": 0,
            "level": "Low"
        }

    false_claims = sum(
        1 for claim in claims
        if claim["verdict"].lower() == "false"
    )

    score = round((false_claims / total) * 100)

    if score < 30:
        level = "Low"
    elif score < 70:
        level = "Medium"
    else:
        level = "High"

    return {
        "score": score,
        "level": level
    }