from tavily import TavilyClient
from app.config import TAVILY_API_KEY

client = TavilyClient(api_key=TAVILY_API_KEY)


def search_web(query: str):
    try:
        response = client.search(
            query=query,
            search_depth="basic",
            max_results=5,
        )

    except Exception as e:
        raise Exception(f"Tavily search failed: {str(e)}")

    evidence = []
    seen_urls = set()

    for result in response.get("results", []):
        title = result.get("title")
        url = result.get("url")
        content = result.get("content")

        # Ignore incomplete results
        if not title or not url or not content:
            continue

        # Remove duplicate sources
        if url in seen_urls:
            continue

        seen_urls.add(url)

        evidence.append({
            "title": title,
            "url": url,
            "content": content,
        })

    return evidence