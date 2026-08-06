from fastapi import HTTPException


def internal_server_error(message: str = "Internal Server Error"):
    raise HTTPException(
        status_code=500,
        detail=message
    )