from app.services.claim_extractor import extract_claims
from app.services.verifier import verify_claim
from app.services.risk_calculator import calculate_risk
from app.utils.logger import logger
from fastapi import HTTPException


def analyze_text(text: str):
    logger.info("Starting analysis")

    try:
        claims = extract_claims(text)

        verified_claims = []

        for claim in claims:
            verified_claims.append(
                verify_claim(claim)
            )

        risk = calculate_risk(verified_claims)

        return {
            "success": True,
            "message": "Analysis completed successfully",
            "risk": risk,
            "total_claims": len(verified_claims),
            "false_claims": sum(
                1
                for claim in verified_claims
                if claim["verdict"].lower() == "false"
            ),
            "claims": verified_claims
        }

    except Exception as e:
        logger.exception("Analysis failed")

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )