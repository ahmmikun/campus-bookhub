# Campus BookHub

Campus BookHub is a React, Vite, and TypeScript demo web application for an Entrepreneurship course. It presents a second-hand book exchange, sale, and rental platform for university students.

The project is intentionally frontend-only. Book metadata comes from public APIs, while marketplace actions such as listings, reservations, wishlist items, and dashboard records are stored in the browser using `localStorage`.

## Table of Contents

- [Project Purpose](#project-purpose)
- [Core Features](#core-features)
- [Tech Stack](#tech-stack)
- [How the Application Works](#how-the-application-works)
- [Routes](#routes)
- [Data Sources and APIs](#data-sources-and-apis)
- [Local Storage Data](#local-storage-data)
- [Business Model](#business-model)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Important Implementation Details](#important-implementation-details)
- [Known Limitations](#known-limitations)
- [Project Documentation](#project-documentation)

## Project Purpose

University students often buy expensive textbooks that are useful for only one semester. After the semester ends, those books are left unused while other students need the same books at a lower price.

Campus BookHub demonstrates a student-to-student marketplace where students can:

- Search academic and general books.
- View book metadata and cover images.
- Create demo sale, rental, or exchange listings.
- Reserve or swap available books.
- Track marketplace activity through a simple dashboard.
- Present the business feasibility of the idea.

This is a university demo project, not a production marketplace.

## Core Features

### Book Search

- Search books by title, author, or ISBN using the Open Library API.
- Browse subject-based categories such as Computer Science, Business, Mathematics, English, and Education.
- View book cover images using Open Library cover URLs.
- Cache repeated searches in `localStorage` to reduce duplicate API calls.
- Normalize inconsistent API response fields into a consistent frontend book object.

### Book Details

- Fetch detailed book information from Open Library work endpoints.
- Fetch author data separately when available.
- Display title, author, estimated price, publish year, ISBN, edition count, subjects, cover image, and description.
- Allow users to add a book to the wishlist.
- Link directly into the listing creation flow with the selected book preloaded.

### Marketplace

- Display locally stored demo listings.
- Filter listings by title, author, listing type, and condition.
- Reserve available sale or rental listings.
- Convert completed reservations into demo orders.
- Mark purchased listings as sold.
- Calculate and display platform fee estimates.

### Sell, Rent, or Exchange Flow

- Search Open Library for a book before listing it.
- Select a book to auto-fill title, author, cover, and key fields.
- Enter seller name, degree program, condition, listing type, price, and pickup location.
- Save new listings to browser `localStorage`.
- Support listing types: `Sale`, `Rental`, and `Exchange`.

### Exchange Hub

- Shows only listings with `listingType` set to `Exchange`.
- Allows students to propose a swap by entering their name and the book they are offering.
- Records successful swap requests as completed zero-value orders.
- Marks the exchanged listing as sold after the request is submitted.

### Dashboard

- Reads listings, orders, and wishlist data from `localStorage`.
- Calculates total listings, available listings, reserved listings, sold listings, rental listings, total sales, platform revenue, and wishlist count.
- Shows recent completed orders.
- Displays sold-out books and inventory status.

### Business Information

- Presents the business idea, target customers, problem, solution, revenue model, and marketing plan.
- Includes startup cost estimates.
- Includes a SWOT analysis.
- Reinforces the project as an Entrepreneurship course demo.

## Tech Stack

| Area | Technology |
| --- | --- |
| Frontend | React 19 |
| Language | TypeScript |
| Build Tool | Vite |
| Routing | React Router DOM |
| Styling | Tailwind CSS via `@tailwindcss/vite` |
| Icons | Lucide React |
| Book Metadata | Open Library API |
| Optional eBook API Utility | Gutendex API |
| Persistence | Browser `localStorage` |
| Linting | ESLint with TypeScript, React Hooks, and React Refresh rules |

## How the Application Works

1. `src/main.tsx` imports global styles, seeds demo data, and renders the app.
2. `seedDatabase()` fills `localStorage` with sample listings, orders, and wishlist items when the local data is empty or nearly empty.
3. `src/App.tsx` defines the route layout with a persistent `Navbar`, routed page content, and `Footer`.
4. Pages call Open Library for book metadata or read/write marketplace data from `localStorage`.
5. Business calculations are centralized in `src/utils/businessCalculations.ts`.
6. Shared UI is implemented in reusable components such as `BookCard`, `ListingCard`, `SearchBar`, `StatCard`, `LoadingSpinner`, and `ErrorMessage`.

## Routes

| Route | Page | Purpose |
| --- | --- | --- |
| `/` | `Home` | Hero section, search entry, latest listings, featured books, and call to action |
| `/search` | `SearchBooks` | Book search and subject browsing |
| `/book/:workId` | `BookDetails` | Detailed Open Library book view |
| `/marketplace` | `Marketplace` | Student-created local listings and reservation flow |
| `/exchange` | `Exchange` | Book swap listings and exchange request flow |
| `/sell` | `SellBook` | Multi-step listing creation flow |
| `/dashboard` | `Dashboard` | Local analytics and transaction summary |
| `/business` | `BusinessInfo` | Business model canvas, startup cost, and SWOT |
| `/about` | `About` | Project overview, objectives, stack, and demo disclaimer |

## Data Sources and APIs

### Open Library

Open Library is the primary source for book data.

Search endpoint:

```txt
https://openlibrary.org/search.json?q=QUERY&limit=20
```

Subject endpoint:

```txt
https://openlibrary.org/subjects/SUBJECT.json?limit=20
```

Work details endpoint:

```txt
https://openlibrary.org/works/WORK_ID.json
```

Author details endpoint:

```txt
https://openlibrary.org/authors/AUTHOR_ID.json
```

Cover URLs:

```txt
https://covers.openlibrary.org/b/id/COVER_ID-M.jpg
https://covers.openlibrary.org/b/isbn/ISBN-M.jpg
```

The Open Library helper lives in:

```txt
src/api/openLibraryApi.ts
```

It provides:

- `searchBooks(query, limit)`
- `getBooksBySubject(subject, limit)`
- `getCoverUrl(book, size)`
- `normalizeOpenLibraryBook(book)`

### Gutendex

The project includes a Gutendex API utility for public-domain eBook search:

```txt
src/api/gutendexApi.ts
```

Endpoint:

```txt
https://gutendex.com/books?search=QUERY
```

Current status: the utility exists, but the current routed pages do not use Gutendex directly.

## Local Storage Data

The project does not use a backend, database server, Firebase, MongoDB, SQL, or CSV files. All demo marketplace data is stored in the browser.

Storage keys are defined in `src/utils/localStorage.ts`:

| Key Constant | Browser Key | Purpose |
| --- | --- | --- |
| `KEYS.LISTINGS` | `campus_bookhub_listings` | Sale, rental, and exchange listings |
| `KEYS.ORDERS` | `campus_bookhub_orders` | Completed reservation and exchange records |
| `KEYS.WISHLIST` | `campus_bookhub_wishlist` | Saved books |
| `KEYS.REVIEWS` | `campus_bookhub_reviews` | Reserved for review data |

### Listing Object

```ts
{
  id: string;
  bookKey: string;
  title: string;
  author: string;
  coverUrl: string;
  sellerName: string;
  sellerProgram: string;
  condition: "Like New" | "Good" | "Fair" | "Used" | string;
  listingType: "Sale" | "Rental" | "Exchange" | string;
  pricePkr: number;
  location: string;
  status: "Available" | "Reserved" | "Sold" | "Rented" | string;
  createdAt: string;
}
```

### Order Object

```ts
{
  id: string;
  listingId: string;
  buyerName: string;
  sellerName: string;
  title: string;
  orderType: string;
  amountPkr: number;
  platformFeePkr: number;
  status: "Completed" | string;
  date: string;
}
```

Exchange orders may also include:

```ts
{
  offeringBook: string;
}
```

### Wishlist Object

```ts
{
  id: string;
  bookKey: string;
  title: string;
  author: string;
  coverUrl: string;
  addedAt: string;
}
```

### API Cache Keys

Open Library and Gutendex results are also cached in `localStorage`.

Examples:

```txt
ol_search_clean code_20
ol_subject_education_4
gutendex_search_pride and prejudice
```

## Business Model

Campus BookHub is modeled as a commission-based peer-to-peer student marketplace.

### Target Customers

- Students who need affordable textbooks.
- Students who want to sell old books.
- Students who want to rent books temporarily.
- Students who prefer swapping books instead of paying.
- Course presenters who need to demonstrate business feasibility.

### Revenue Model

The platform fee is calculated as 8% of each completed paid order:

```ts
platformFee = Math.round(amountPkr * 0.08)
```

This logic is implemented in:

```txt
src/utils/businessCalculations.ts
```

Exchange orders have `amountPkr` set to `0` and `platformFeePkr` set to `0`.

### Startup Cost Estimate

The Business Info page presents a simple startup estimate:

| Item | Estimated Cost |
| --- | ---: |
| Domain and hosting for one year | Rs. 15,000 |
| Marketing materials and ads | Rs. 10,000 |
| Contingency fund | Rs. 5,000 |
| Total initial cost | Rs. 30,000 |

### Marketing Plan

The project documentation and UI mention:

- WhatsApp groups.
- Class representatives.
- Posters.
- Social media promotion.

## Project Structure

```txt
campus-bookhub/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── api/
│   │   ├── gutendexApi.ts
│   │   └── openLibraryApi.ts
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── BookCard.tsx
│   │   ├── ErrorMessage.tsx
│   │   ├── Footer.tsx
│   │   ├── ListingCard.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── Navbar.tsx
│   │   ├── SearchBar.tsx
│   │   └── StatCard.tsx
│   ├── data/
│   │   └── staticBusinessInfo.ts
│   ├── pages/
│   │   ├── About.tsx
│   │   ├── BookDetails.tsx
│   │   ├── BusinessInfo.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Exchange.tsx
│   │   ├── Home.tsx
│   │   ├── Marketplace.tsx
│   │   ├── SearchBooks.tsx
│   │   └── SellBook.tsx
│   ├── utils/
│   │   ├── businessCalculations.ts
│   │   ├── localStorage.ts
│   │   └── seedData.ts
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── project-technical-docs/
│   ├── FOCUSED_BUSINESS_AUDIT.md
│   └── Requirements_of_Business_Model_Website.md
├── .gitattributes
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

Generated folders such as `node_modules/` and `dist/` are not part of the source documentation and are ignored by Git.

## Getting Started

### Prerequisites

Install Node.js and npm.

This project already includes a `package-lock.json`, so `npm install` is the expected install command.

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Vite will print a local URL, usually:

```txt
http://localhost:5173/
```

### Build for Production

```bash
npm run build
```

This runs TypeScript build checks and then creates a production build with Vite.

### Preview Production Build

```bash
npm run preview
```

## Available Scripts

| Script | Command | Description |
| --- | --- | --- |
| `dev` | `vite` | Starts the local development server |
| `build` | `tsc -b && vite build` | Runs TypeScript build checks and generates production assets |
| `lint` | `eslint .` | Runs ESLint across the project |
| `preview` | `vite preview` | Serves the production build locally |

## Important Implementation Details

### Demo Data Seeding

`src/main.tsx` calls `seedDatabase()` before rendering the app.

The seeding logic lives in:

```txt
src/utils/seedData.ts
```

It inserts sample listings, completed orders, and wishlist items when:

- There are fewer than two existing listings.
- There are no existing orders.

This makes the dashboard and marketplace useful immediately after opening the app.

### Price Estimation

Open Library does not provide marketplace prices. The app generates a mock PKR price in `normalizeOpenLibraryBook()` based on the title length. This makes API books listable in the demo marketplace flow.

### Dashboard Calculations

Dashboard stats are derived from local data only. The main calculations are:

- Total listings.
- Available, reserved, and sold listings.
- Rental listings.
- Completed orders.
- Total sales.
- Platform revenue.
- Wishlist count.

Only orders with `status === "Completed"` contribute to sales and revenue.

### UI Styling

The active styling entry is:

```txt
src/index.css
```

It imports Tailwind CSS, defines base body styles, sets a shared `.container` max width, and customizes scrollbars.

`src/App.css` still contains starter-template CSS and is not imported by the current app entry.

### Navigation

The desktop navbar includes links for Home, Search, Marketplace, Exchange, Sell, Dashboard, and Business. A mobile menu button is present, but no mobile dropdown menu has been implemented yet.

## Known Limitations

- There is no real authentication.
- There is no backend server.
- There is no real database.
- There is no real payment gateway.
- There is no real chat implementation; the Chat button is visual only.
- Marketplace data is browser-specific because it is stored in `localStorage`.
- Clearing browser storage resets demo listings, orders, wishlist, API caches, and dashboard data.
- Gutendex support exists as a utility but is not currently connected to a page.
- Reviews have a reserved storage key but no complete review UI.
- The app references `/images/no-cover.png` as a fallback cover path, but the current `public/` folder does not include that image.
- The HTML title is currently `frontend`; update `index.html` if a production-ready browser title is needed.

## Project Documentation

Additional project notes are stored in:

```txt
project-technical-docs/
├── FOCUSED_BUSINESS_AUDIT.md
└── Requirements_of_Business_Model_Website.md
```

These files describe the original business requirements, API-only constraints, localStorage data expectations, acceptance criteria, and a focused readiness audit.

## Summary

Campus BookHub is a complete frontend demo for a campus-focused book marketplace business idea. It uses Open Library for real book metadata, localStorage for marketplace simulation, and React pages/components to demonstrate the full user journey from discovery to listing, reservation, exchange, and business analytics.
