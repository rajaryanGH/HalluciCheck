from unittest.mock import patch

from app.services.detector import analyze_text


@patch("app.services.detector.search_web")
@patch("app.services.detector.ask_llm")
def test_detector(mock_ask_llm, mock_search_web):
    mock_search_web.return_value = [
        {
            "title": "Wikipedia",
            "url": "https://example.com",
            "content": "Paris is the capital of France."
        }
    ]

    mock_ask_llm.return_value = """
    {
        "verdict": "True",
        "confidence": 100,
        "reason": "Evidence confirms the claim."
    }
    """

    result = analyze_text("The capital of France is Paris.")

    assert result["success"] is True
    assert result["result"]["verdict"] == "True"
    assert result["result"]["confidence"] == 100
    assert len(result["sources"]) == 1