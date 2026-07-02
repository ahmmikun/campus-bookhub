const OPEN_LIBRARY_BASE_URL = "https://openlibrary.org";

export async function searchBooks(query: string, limit: number = 20) {
  if (!query || query.trim() === "") return [];

  const cacheKey = `ol_search_${query}_${limit}`;
  const cached = localStorage.getItem(cacheKey);

  if (cached) {
    return JSON.parse(cached);
  }

  try {
    const response = await fetch(
      `${OPEN_LIBRARY_BASE_URL}/search.json?q=${encodeURIComponent(query)}&limit=${limit}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch books");
    }

    const data = await response.json();
    const books = data.docs || [];

    localStorage.setItem(cacheKey, JSON.stringify(books));
    return books;
  } catch (error) {
    console.error("Open Library search error:", error);
    return [];
  }
}

export async function getBooksBySubject(subject: string, limit: number = 20) {
  const cacheKey = `ol_subject_${subject}_${limit}`;
  const cached = localStorage.getItem(cacheKey);

  if (cached) {
    return JSON.parse(cached);
  }

  try {
    const response = await fetch(
      `${OPEN_LIBRARY_BASE_URL}/subjects/${subject}.json?limit=${limit}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch subject books");
    }

    const data = await response.json();
    const works = data.works || [];

    localStorage.setItem(cacheKey, JSON.stringify(works));
    return works;
  } catch (error) {
    console.error("Open Library subject error:", error);
    return [];
  }
}

export function getCoverUrl(book: any, size: string = "M") {
  if (book?.cover_i) {
    return `https://covers.openlibrary.org/b/id/${book.cover_i}-${size}.jpg`;
  }

  if (book?.cover_id) {
    return `https://covers.openlibrary.org/b/id/${book.cover_id}-${size}.jpg`;
  }

  if (book?.isbn?.[0]) {
    return `https://covers.openlibrary.org/b/isbn/${book.isbn[0]}-${size}.jpg`;
  }

  return "/images/no-cover.png";
}

export function normalizeOpenLibraryBook(book: any) {
  // Generate a mock price between 400 and 2500 PKR
  const basePrice = 400;
  const seed = book.title ? book.title.length : 10;
  const mockPrice = basePrice + (seed * 75) % 2100;

  return {
    key: book.key || "",
    title: book.title || "Untitled",
    author: book.author_name?.[0] || book.authors?.[0]?.name || "Unknown Author",
    firstPublishYear: book.first_publish_year || book.first_publish_date || "N/A",
    isbn: book.isbn?.[0] || "N/A",
    editionCount: book.edition_count || "N/A",
    coverUrl: getCoverUrl(book),
    pricePkr: mockPrice,
  };
}
