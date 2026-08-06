from app.exceptions import internal_server_error


def analyze_text(text: str):
    try:
        return {
            "success": True,
            "message": "Analysis received successfully!",
            "received_text": text,
        }

    except Exception:
        internal_server_error()