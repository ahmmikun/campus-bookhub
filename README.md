<div align="center">
  <img src="public/icons.svg" alt="Campus BookHub Logo" width="100" height="100" />
  <h1>📚 Campus BookHub</h1>
  <p><strong>A peer-to-peer textbook marketplace and exchange platform for university students.</strong></p>

  <!-- Badges -->
  <p>
    <img src="https://img.shields.io/badge/React-19-blue.svg?style=for-the-badge&logo=react" alt="React" />
    <img src="https://img.shields.io/badge/TypeScript-5.x-blue.svg?style=for-the-badge&logo=typescript" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Vite-8-purple.svg?style=for-the-badge&logo=vite" alt="Vite" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4.x-38B2AC.svg?style=for-the-badge&logo=tailwind-css" alt="Tailwind CSS" />
  </p>
</div>

---

## 📖 Table of Contents

- [Project Purpose](#-project-purpose)
- [Core Features](#-core-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [How It Works](#-how-it-works)
- [Data Storage & APIs](#-data-storage--apis)
- [Business Model](#-business-model)
- [Project Structure](#-project-structure)
- [Known Limitations](#-known-limitations)
- [Documentation](#-documentation)

---

## 🎯 Project Purpose

University students often buy expensive textbooks that are useful for only a single semester. After the term ends, these books are left to gather dust while a new batch of students struggles to afford the same materials.

**Campus BookHub** demonstrates a sustainable, student-to-student marketplace designed for a university **Entrepreneurship course demo**. It allows students to:
- **Search** for academic and general reading materials.
- **Sell, Rent, or Exchange** books through local marketplace listings.
- **Track** all transactions, reservations, and wishlist items in a personal dashboard.

> **Note:** This project is intentionally **frontend-only**. Book metadata is fetched from public APIs (Open Library), and marketplace data is persisted purely in the browser via `localStorage`.

---

## ✨ Core Features

### 🔍 Search & Discovery
- **Extensive Book Search:** Find books by title, author, or ISBN via the Open Library API.
- **Subject Browsing:** Filter by categories like Computer Science, Business, Mathematics, English, etc.
- **Smart Caching:** Repeated searches are cached in `localStorage` to minimize API latency and rate limits.
- **Rich Book Details:** View cover images, publication year, edition count, and more. Add favorites directly to a personal wishlist.

### 🛍️ The Marketplace
- **Create Listings:** Easily list a book for **Sale**, **Rental**, or **Exchange**.
- **Auto-Fill Data:** Select an Open Library book and let the app auto-fill title, author, and cover images.
- **Dynamic Filtering:** Sort and filter the local marketplace by book title, listing type, and book condition.
- **Reservation System:** Secure a book listing (reserving it) and convert it into a demo "order."

### 🔄 Exchange Hub
- **Dedicated Swap Area:** View listings created explicitly for swapping/exchanging.
- **Propose a Swap:** Users can suggest a swap by submitting the name of the book they are offering.
- **Zero-Value Orders:** Successful swap requests are seamlessly recorded as completed zero-value transactions.

### 📊 Personal Dashboard
- **Analytics:** Calculates key metrics—total listings, reserved/sold items, platform revenue, and total sales.
- **Order History:** Keep track of recent completed orders and wishlist items.
- **Inventory Overview:** Visualize sold-out books and current active listings.

### 💼 Business Strategy Integration
- **Pitch Ready:** Dedicated section showcasing the startup business model, target audience, revenue strategies, and marketing plan.
- **Financial Estimates:** Breakdowns of initial startup costs.
- **SWOT Analysis:** Strengths, Weaknesses, Opportunities, and Threats are outlined to support course grading requirements.

---

## 🛠️ Tech Stack

| Technology | Role | Version |
| :--- | :--- | :--- |
| **React** | UI Library | `v19` |
| **TypeScript** | Language / Type Safety | `v6.x` |
| **Vite** | Build Tool & Dev Server | `v8.x` |
| **React Router** | Client-Side Routing | `v7.x` |
| **Tailwind CSS** | Styling Engine | `v4.x` |
| **Lucide React** | Scalable SVG Icons | `v1.17` |

---

## 🚀 Getting Started

Follow these steps to set up the project locally. 

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### 1. Clone & Install Dependencies
Since the project includes a `package-lock.json`, the standard `npm install` command will install exact dependency versions.

```bash
# Clone the repository (if applicable)
# git clone <your-repo-url>
# cd campus-bookhub

# Install all required packages
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```
Vite will instantly launch the app. Open your browser and navigate to `http://localhost:5173/`.

### 3. Build for Production
To create an optimized production build (with TypeScript checks):
```bash
npm run build
```

### 4. Preview the Build
```bash
npm run preview
```

---

## 🧠 How It Works

1. **Bootstrapping (`src/main.tsx` & `src/utils/seedData.ts`):**
   Renders the React tree and triggers `seedDatabase()`. If your `localStorage` has fewer than 2 listings, it intelligently populates demo data (including pre-configured listings like *Clean Code* or *Design Patterns* and mock completed orders) to ensure the marketplace isn't empty upon your first visit.
2. **Routing (`src/App.tsx`):**
   Defines the application layout. A persistent `Navbar` and `Footer` wrap the dynamically routed page content.
3. **Data Fetching & Listing Flow (`src/pages/SellBook.tsx`):**
   Instead of a traditional backend, pages query the Open Library API for book metadata and read/write to `localStorage` for all marketplace activities. For example, listing a book uses a seamless 3-step React form with animated transitions.
4. **Business Logic (`src/utils/businessCalculations.ts`):**
   Handles the calculation of platform fees (e.g., 8% commission on sales) and aggregates dashboard statistics.

### Route Map
- `/` - **Home:** Hero banner, quick search, featured books.
- `/search` - **Search:** Global book search & subject browsing.
- `/book/:workId` - **Details:** Deep dive into specific book metadata.
- `/marketplace` - **Marketplace:** Browse student listings and reserve books.
- `/exchange` - **Exchange:** The dedicated hub for book swapping.
- `/sell` - **Sell/List:** The multi-step form to create a new book listing.
- `/dashboard` - **Dashboard:** Local analytics, sales, and order tracking.
- `/business` - **Business Info:** Course-required business plans and SWOT.
- `/about` - **About:** Technical summary and disclaimer.

---

## 💾 Data Storage & APIs

### Open Library API
We use **Open Library** as our sole source of truth for book data.
- **Search:** `https://openlibrary.org/search.json?q=QUERY&limit=20`
- **Subjects:** `https://openlibrary.org/subjects/SUBJECT.json?limit=20`
- **Details:** `https://openlibrary.org/works/WORK_ID.json`
- **Covers:** `https://covers.openlibrary.org/b/id/COVER_ID-M.jpg`

*(API wrapper located in: `src/api/openLibraryApi.ts`)*

**API Enhancements & Caching:**
- **Dynamic Pricing Algorithm:** Because Open Library does not provide market prices, the app dynamically generates a mock PKR price (between 400 and 2500 PKR) based on the string length of the book title.
- **Smart Caching (`localStorage`):** The app aggressively caches API responses using keys like `ol_search_${query}_${limit}` to prevent redundant network requests and avoid API rate limits.

### Local Storage Schema
The database is simulated using your browser's `localStorage`. All schema constants live in `src/utils/localStorage.ts`.

| Key | Purpose |
| :--- | :--- |
| `campus_bookhub_listings` | Array of listing objects (Sale, Rent, Exchange). |
| `campus_bookhub_orders` | Array of completed reservations & swaps. |
| `campus_bookhub_wishlist` | Array of user-saved books. |
| `ol_search_*` / `gutendex_*` | Cache strings to prevent redundant API calls. |

---

## 💼 Business Model

Designed as a **peer-to-peer commission-based platform**.

- **Revenue Generation:** The platform calculates an estimated **8% fee** on every completed paid order.
  ```typescript
  platformFee = Math.round(amountPkr * 0.08)
  ```
- **Exchange Fees:** Book swaps process as zero-value transactions (No commission).
- **Target Audience:** University students seeking affordable materials or attempting to declutter previous semesters' textbooks.

---

## 📁 Project Structure

```text
campus-bookhub/
├── public/                    # Static assets (favicons, svgs)
├── project-technical-docs/    # Original requirements & audit notes
├── src/
│   ├── api/                   # External API handlers (Open Library, Gutendex)
│   ├── assets/                # Local images (hero graphics, logos)
│   ├── components/            # Reusable React components (Cards, Spinners, Navbar)
│   ├── data/                  # Hardcoded data (Business models, SWOT)
│   ├── pages/                 # Routed Page components
│   ├── utils/                 # Helpers (LocalStorage, Seed Data, Calculations)
│   ├── App.tsx                # Main Router layout
│   ├── index.css              # Tailwind entry point
│   └── main.tsx               # App entry and data seeder
├── package.json
├── vite.config.ts
└── README.md                  # You are here!
```

---

## ⚠️ Known Limitations

Because this is an **educational frontend demo**, several simulated features have natural limitations:
1. **No Backend or Database:** Data lives in your browser. Clearing cookies/storage will reset the app.
2. **Mocked Workflows:** There is no real authentication (login/signup), payment gateway, or live chat.
3. **API Rate Limits:** Relying on public APIs means heavy, rapid usage could be temporarily throttled by the provider.
4. **Estimated Pricing:** Open Library does not return market prices. The app generates a mock PKR price based on title strings so books are listable in the demo. (e.g., price = 400 + (title length * 75) % 2100).

---

## 📚 Documentation

For an in-depth view into the project's original requirements, grading criteria, and technical audits, check the `./project-technical-docs/` folder:
- `Requirements_of_Business_Model_Website.md`
- `FOCUSED_BUSINESS_AUDIT.md`

---
*Built as a conceptual demonstration for University Entrepreneurship.*
