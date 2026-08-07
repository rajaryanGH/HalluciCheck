from tavily import TavilyClient
from app.config import TAVILY_API_KEY

client = TavilyClient(api_key=TAVILY_API_KEY)


def search_web(query: str):
    try:
        response = client.search(
            query=query,
            search_depth="basic",
            max_results=3,
        )

    except Exception:
        raise Exception("Tavily search failed.")

    evidence = []

    for result in response["results"]:
        evidence.append({
            "title": result["title"],
            "url": result["url"],
            "content": result["content"],
        })

    return evidence