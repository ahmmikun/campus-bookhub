# Campus BookHub — API-Only Requirements.md

## 1. Project Title

**Campus BookHub — Second-Hand Book Exchange & Rental Website**

## 2. Important Decision

This project will **not use CSV files**.

The website will use **open/free book APIs** for book data and cover images.

For demo marketplace actions like:

- saving selected books
- adding a book to cart
- creating fake/demo listings
- reserving a book
- placing demo orders

use **browser localStorage** only.

Do not use CSV files.  
Do not create a database server.  
Do not create a backend unless absolutely necessary.

---

## 3. Project Context

This project is for an **Entrepreneurship** course.

Selected business idea:

> **Second-Hand Book Exchange / Rental for University Students**

The website should show how students can search books, view book details, see book cover images, and create demo buy/sell/rent actions.

This is a **university demo project**, not a real commercial marketplace.

---

## 4. Main Business Problem

University students often buy expensive books and use them for only one semester.

After the semester ends, many books remain unused.

New students often need the same books at a lower price.

---

## 5. Proposed Solution

Campus BookHub is a student-focused online platform where students can:

- search books
- view book details
- see book cover images
- create demo sale/rental listings
- reserve books
- view simple dashboard stats
- understand the entrepreneurship business model

---

## 6. Target Users

### 6.1 Buyers

Students who want affordable books.

### 6.2 Sellers

Students who want to sell old books.

### 6.3 Renters

Students who want to rent books for a semester or exam preparation.

### 6.4 Admin / Project Presenter

User who wants to show dashboard stats, project feasibility, and business model.

---

## 7. Recommended Tech Stack

Use this stack:

### Frontend

- React.js
- Vite
- Tailwind CSS
- JavaScript

### API Data

Use open/free APIs:

1. **Open Library API**  
   Primary API for book search, book metadata, authors, ISBN, and cover images.

2. **Gutendex API**  
   Optional API for public-domain books from Project Gutenberg.

### Storage

Use browser:

- `localStorage`

Use it for:

- demo user listings
- demo cart
- demo orders
- wishlist
- saved books
- simple dashboard data

### Do Not Use

- CSV files
- SQL database
- MongoDB
- Firebase
- real payment gateway
- real authentication

---

## 8. Main APIs

## 8.1 Open Library API

Use Open Library as the main API.

### 8.1.1 Book Search Endpoint

```txt
https://openlibrary.org/search.json?q=QUERY&limit=20
```

Example:

```js
const response = await fetch(
  `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=20`
);

const data = await response.json();
```

Important fields from response:

```js
{
  title,
  author_name,
  first_publish_year,
  isbn,
  cover_i,
  edition_count,
  key,
  language,
  publisher
}
```

Use these fields in the website:

- `title`
- `author_name`
- `first_publish_year`
- `isbn`
- `cover_i`
- `edition_count`

---

### 8.1.2 Subject Search Endpoint

Use this for category pages.

```txt
https://openlibrary.org/subjects/SUBJECT.json?limit=20
```

Examples:

```txt
https://openlibrary.org/subjects/computer_science.json?limit=20
https://openlibrary.org/subjects/business.json?limit=20
https://openlibrary.org/subjects/mathematics.json?limit=20
https://openlibrary.org/subjects/english_literature.json?limit=20
```

Categories to use:

```js
const categories = [
  {
    name: "Computer Science",
    subject: "computer_science"
  },
  {
    name: "Business",
    subject: "business"
  },
  {
    name: "Mathematics",
    subject: "mathematics"
  },
  {
    name: "English",
    subject: "english_literature"
  },
  {
    name: "Education",
    subject: "education"
  }
];
```

---

### 8.1.3 Cover Image API

If a book has `cover_i`, create image URL:

```js
const coverUrl = `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`;
```

Image sizes:

```txt
-S.jpg = small
-M.jpg = medium
-L.jpg = large
```

Fallback image:

```txt
/public/images/no-cover.png
```

---

### 8.1.4 ISBN Cover Image

If ISBN is available:

```js
const coverUrl = `https://covers.openlibrary.org/b/isbn/${isbn}-M.jpg`;
```

Use this only if `cover_i` is not available.

Recommended priority:

1. Use `cover_i`
2. Use ISBN cover URL
3. Use fallback image

---

## 8.2 Gutendex API

Gutendex is optional.

Use it only for public-domain/free eBook section.

### Search Endpoint

```txt
https://gutendex.com/books?search=QUERY
```

Example:

```js
const response = await fetch(
  `https://gutendex.com/books?search=${encodeURIComponent(query)}`
);

const data = await response.json();
```

Useful fields:

```js
{
  id,
  title,
  authors,
  subjects,
  languages,
  download_count,
  formats
}
```

Use Gutendex for:

- free books section
- public-domain books
- optional reading resources
- literature books

Do not depend on Gutendex for university textbook marketplace listings.

---

## 9. API Usage Rules

The website should not spam APIs.

Rules:

1. Call API only when needed.
2. Use loading states.
3. Use error handling.
4. Use fallback image when cover is missing.
5. Store recent search results in localStorage.
6. Do not call API repeatedly for the same search query.
7. If API fails, show a friendly error message.

Example localStorage cache:

```js
const cacheKey = `openlibrary-search-${query}`;

const cached = localStorage.getItem(cacheKey);

if (cached) {
  return JSON.parse(cached);
}

const response = await fetch(apiUrl);
const data = await response.json();

localStorage.setItem(cacheKey, JSON.stringify(data));
return data;
```

---

## 10. Important Project Logic

External APIs provide **book data**, but they do not provide your university marketplace data.

So:

### Book data

Comes from:

- Open Library API
- Gutendex API, optional

### Marketplace demo data

Stored in:

- localStorage

Marketplace demo data includes:

- student-created listings
- wishlist
- cart
- reservations
- demo orders
- reviews

---

## 11. LocalStorage Data Models

## 11.1 Demo Listing Object

When a user creates a listing, save it in localStorage.

```js
{
  id: "listing_001",
  bookKey: "/works/OL12345W",
  title: "C++ How to Program",
  author: "Paul Deitel",
  coverUrl: "https://covers.openlibrary.org/b/id/12345-M.jpg",
  sellerName: "Ali Hamza",
  sellerProgram: "BSCS",
  condition: "Good",
  listingType: "Sale",
  pricePkr: 2500,
  location: "CS Department",
  status: "Available",
  createdAt: "2026-06-05"
}
```

Allowed `condition` values:

```txt
Like New
Good
Fair
Used
```

Allowed `listingType` values:

```txt
Sale
Rental
```

Allowed `status` values:

```txt
Available
Reserved
Sold
Rented
```

---

## 11.2 Demo Order Object

```js
{
  id: "order_001",
  listingId: "listing_001",
  buyerName: "Ayesha Khan",
  sellerName: "Ali Hamza",
  title: "C++ How to Program",
  orderType: "Sale",
  amountPkr: 2500,
  platformFeePkr: 200,
  status: "Completed",
  date: "2026-06-05"
}
```

Platform fee formula:

```js
platformFee = amountPkr * 0.08;
```

---

## 11.3 Wishlist Object

```js
{
  id: "wish_001",
  bookKey: "/works/OL12345W",
  title: "Database System Concepts",
  author: "Abraham Silberschatz",
  coverUrl: "https://covers.openlibrary.org/b/id/12345-M.jpg",
  addedAt: "2026-06-05"
}
```

---

## 11.4 Review Object

```js
{
  id: "review_001",
  listingId: "listing_001",
  rating: 5,
  comment: "Book condition was good and price was fair.",
  reviewerName: "Ayesha Khan",
  date: "2026-06-05"
}
```

---

## 12. Project Folder Structure

Create this structure:

```txt
campus-bookhub/
│
├── public/
│   └── images/
│       └── no-cover.png
│
├── src/
│   ├── api/
│   │   ├── openLibraryApi.js
│   │   └── gutendexApi.js
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── BookCard.jsx
│   │   ├── ListingCard.jsx
│   │   ├── SearchBar.jsx
│   │   ├── StatCard.jsx
│   │   ├── LoadingSpinner.jsx
│   │   └── ErrorMessage.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── SearchBooks.jsx
│   │   ├── BookDetails.jsx
│   │   ├── Marketplace.jsx
│   │   ├── SellBook.jsx
│   │   ├── Dashboard.jsx
│   │   ├── BusinessInfo.jsx
│   │   └── About.jsx
│   │
│   ├── utils/
│   │   ├── localStorage.js
│   │   ├── formatters.js
│   │   └── businessCalculations.js
│   │
│   ├── data/
│   │   └── staticBusinessInfo.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── README.md
└── Requirements.md
```

---

## 13. Required Routes

Use React Router.

```txt
/                  -> Home
/search            -> Search Books
/book/:workId      -> Book Details
/marketplace       -> Marketplace Listings
/sell              -> Sell/Rent Book
/dashboard         -> Dashboard
/business          -> Business Info
/about             -> About
```

---

## 14. Main Website Pages

## 14.1 Home Page

Route:

```txt
/
```

Show:

- Hero section
- Website name: Campus BookHub
- Tagline: “Buy, sell, and rent books inside your campus”
- Search bar
- Popular categories
- Latest demo listings from localStorage
- Simple business stats

Buttons:

- Search Books
- Sell a Book
- View Marketplace

---

## 14.2 Search Books Page

Route:

```txt
/search
```

Use Open Library API.

Features:

- Search by title, author, or ISBN
- Show book cards
- Show cover images
- Show author name
- Show first publish year
- Show edition count
- Button: View Details
- Button: Add to Wishlist
- Button: Create Listing

Filters:

- Category buttons:
  - Computer Science
  - Business
  - Mathematics
  - English
  - Education

---

## 14.3 Book Details Page

Route:

```txt
/book/:workId
```

Show:

- Book title
- Author
- First publish year
- Cover image
- ISBN if available
- Publisher if available
- Subject/category if available
- Button: Add to Wishlist
- Button: Create Sale Listing
- Button: Create Rental Listing

If extra details are unavailable, show:

```txt
Some details are not available from the API.
```

---

## 14.4 Marketplace Page

Route:

```txt
/marketplace
```

Use localStorage listings.

Show:

- Student-created demo listings
- Book title
- Author
- Cover image
- Seller name
- Condition
- Sale/Rental type
- Price
- Location
- Status

Filters:

- Search by title
- Filter by Sale/Rental
- Filter by condition
- Filter by Available only

Buttons:

- Reserve Book
- Mark as Sold, for demo/admin
- Add Review

---

## 14.5 Sell/Rent Book Page

Route:

```txt
/sell
```

User can create a demo listing.

Form fields:

- Book title
- Author
- Cover image URL, optional
- Seller name
- Seller program
- Condition
- Listing type
- Price in PKR
- Pickup location

Better flow:

1. User searches a book using Open Library.
2. User selects book.
3. Website auto-fills title, author, cover image.
4. User adds price, condition, and location.
5. Listing is saved to localStorage.

Success message:

```txt
Your demo listing has been created successfully.
```

No CSV write operation.  
No backend database.

---

## 14.6 Dashboard Page

Route:

```txt
/dashboard
```

Use localStorage data.

Show stats:

- Total demo listings
- Available listings
- Reserved listings
- Sold listings
- Rental listings
- Total demo orders
- Total sales amount
- Platform revenue

Calculations:

```js
platformFee = amountPkr * 0.08;
```

Also show:

- Recent listings
- Recent demo orders
- Wishlist count

---

## 14.7 Business Info Page

Route:

```txt
/business
```

Use static JavaScript data, not CSV.

Create file:

```txt
src/data/staticBusinessInfo.js
```

Content:

```js
export const businessInfo = [
  {
    title: "Business Name",
    value: "Campus BookHub"
  },
  {
    title: "Business Idea",
    value: "Second-Hand Book Exchange and Rental Website"
  },
  {
    title: "Target Customers",
    value: "University students"
  },
  {
    title: "Problem",
    value: "Students buy expensive books but use them for only one semester."
  },
  {
    title: "Solution",
    value: "Students can buy, sell, and rent used books inside campus."
  },
  {
    title: "Revenue Model",
    value: "8% commission on every completed order."
  },
  {
    title: "Marketing Plan",
    value: "WhatsApp groups, class representatives, posters, and social media."
  }
];
```

Show these sections:

- Problem
- Solution
- Target Market
- Revenue Model
- Startup Cost Estimate
- Marketing Plan
- Competitive Advantage
- Future Scope

---

## 14.8 About Page

Route:

```txt
/about
```

Show:

- Project introduction
- Course: Entrepreneurship
- How platform works
- APIs used
- Note that this is a demo project

---

## 15. API Utility Files

## 15.1 openLibraryApi.js

Create:

```txt
src/api/openLibraryApi.js
```

Required functions:

```js
const OPEN_LIBRARY_BASE_URL = "https://openlibrary.org";

export async function searchBooks(query, limit = 20) {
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

export async function getBooksBySubject(subject, limit = 20) {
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

export function getCoverUrl(book, size = "M") {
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

export function normalizeOpenLibraryBook(book) {
  return {
    key: book.key || "",
    title: book.title || "Untitled",
    author: book.author_name?.[0] || book.authors?.[0]?.name || "Unknown Author",
    firstPublishYear: book.first_publish_year || book.first_publish_date || "N/A",
    isbn: book.isbn?.[0] || "N/A",
    editionCount: book.edition_count || "N/A",
    coverUrl: getCoverUrl(book),
  };
}
```

---

## 15.2 gutendexApi.js

Create:

```txt
src/api/gutendexApi.js
```

```js
const GUTENDEX_BASE_URL = "https://gutendex.com";

export async function searchFreeEbooks(query) {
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
```

---

## 16. LocalStorage Utility

Create:

```txt
src/utils/localStorage.js
```

Required functions:

```js
export function getLocalData(key, fallback = []) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
}

export function setLocalData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function addLocalItem(key, item) {
  const existing = getLocalData(key, []);
  const updated = [item, ...existing];
  setLocalData(key, updated);
  return updated;
}

export function removeLocalItem(key, itemId) {
  const existing = getLocalData(key, []);
  const updated = existing.filter((item) => item.id !== itemId);
  setLocalData(key, updated);
  return updated;
}
```

LocalStorage keys:

```txt
campus_bookhub_listings
campus_bookhub_orders
campus_bookhub_wishlist
campus_bookhub_reviews
```

---

## 17. Business Calculations

Create:

```txt
src/utils/businessCalculations.js
```

```js
export function calculatePlatformFee(amount) {
  return Math.round(Number(amount || 0) * 0.08);
}

export function calculateDashboardStats(listings = [], orders = [], wishlist = []) {
  const completedOrders = orders.filter((order) => order.status === "Completed");

  const totalSales = completedOrders.reduce(
    (sum, order) => sum + Number(order.amountPkr || 0),
    0
  );

  const platformRevenue = completedOrders.reduce(
    (sum, order) => sum + Number(order.platformFeePkr || 0),
    0
  );

  return {
    totalListings: listings.length,
    availableListings: listings.filter((item) => item.status === "Available").length,
    reservedListings: listings.filter((item) => item.status === "Reserved").length,
    soldListings: listings.filter((item) => item.status === "Sold").length,
    rentalListings: listings.filter((item) => item.listingType === "Rental").length,
    totalOrders: orders.length,
    completedOrders: completedOrders.length,
    totalSales,
    platformRevenue,
    wishlistCount: wishlist.length,
  };
}
```

---

## 18. UI Requirements

Design should be:

- simple
- modern
- responsive
- beginner-friendly
- presentation-friendly

Use:

- cards
- clean navbar
- search bar
- filter buttons
- loading spinner
- error messages
- empty state messages

Recommended colors:

- white background
- dark text
- blue or green accent
- soft shadows
- rounded cards

---

## 19. Functional Requirements

The website must:

1. Search books using Open Library API.
2. Show book cover images.
3. Show fallback image if cover is missing.
4. Show popular category books using subject endpoints.
5. Allow user to create demo sale/rental listings.
6. Store demo listings in localStorage.
7. Show marketplace listings from localStorage.
8. Allow wishlist using localStorage.
9. Allow demo order/reserve action using localStorage.
10. Show dashboard stats from localStorage.
11. Show entrepreneurship business info from JavaScript static data.
12. Work without CSV files.
13. Work without backend.
14. Handle API loading and errors.
15. Be responsive.

---

## 20. Non-Functional Requirements

The website should:

- load fast
- avoid unnecessary API calls
- cache repeated searches in localStorage
- be easy to present
- avoid complex features
- not require login
- not require payment
- not require database setup
- not crash if API returns missing fields

---

## 21. Acceptance Criteria

Project is complete when:

- Home page works.
- Search Books page fetches data from Open Library.
- Book cover images display.
- Fallback image displays when cover is missing.
- Category browsing works.
- User can create demo listing.
- Marketplace page shows demo listings.
- Wishlist works.
- Reserve/order demo action works.
- Dashboard stats update from localStorage.
- Business Info page explains the business model.
- No CSV files are used anywhere.
- No backend is required.
- Website runs with:

```bash
npm install
npm run dev
```

---

## 22. Things NOT To Build

Do not build:

- CSV database
- backend database
- real login/signup
- real payment gateway
- real chat system
- admin approval system
- AI assistant
- mobile app
- overly complex dashboard

Keep the project simple.

---

## 23. Package Requirements

Install:

```bash
npm install react-router-dom
```

Optional:

```bash
npm install lucide-react
```

No PapaParse is needed because CSV files are not used.

---

## 24. Development Commands

```bash
npm create vite@latest campus-bookhub -- --template react
cd campus-bookhub
npm install
npm install react-router-dom
npm run dev
```

---

## 25. Gemini CLI Instruction

Use these instructions strictly:

1. Create a React + Vite project.
2. Do not use CSV files.
3. Use Open Library API as the main book data source.
4. Use Gutendex API only as optional free eBook source.
5. Use localStorage for demo listings, orders, wishlist, and reviews.
6. Do not create a backend.
7. Do not create a database.
8. Do not add authentication.
9. Do not add payment gateway.
10. Keep UI simple, clean, responsive, and student-friendly.
11. Add loading states and error states.
12. Add fallback image for missing book covers.
13. Make sure the project runs using:

```bash
npm install
npm run dev
```

---

## 26. Final Deliverable

Final deliverable:

```txt
Campus BookHub
```

A working API-based React website with:

- Home
- Search Books
- Book Details
- Marketplace
- Sell Book
- Dashboard
- Business Info
- About

The project should use open/free APIs and localStorage only.

No CSV files.
No backend.
No real payment system.
