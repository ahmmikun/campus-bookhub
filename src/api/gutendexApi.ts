const GUTENDEX_BASE_URL = "https://gutendex.com";

export async function searchFreeEbooks(query: string) {
  if (!query || query.trim() === "") return [];

  const cacheKey = `gutendex_search_${query}`;
  const cached = localStorage.getItem(cacheKey);

  if (cached) {
    return JSON.parse(cached);
  }

  try {
    const response = await fetch(
      `${GUTENDEX_BASE_URL}/books?search=${encodeURIComponent(query)}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch free ebooks");
    }

    const data = await response.json();
    const books = data.results || [];

    localStorage.setItem(cacheKey, JSON.stringify(books));
    return books;
  } catch (error) {
    console.error("Gutendex API error:", error);
    return [];
  }
}
