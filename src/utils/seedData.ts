import { KEYS, getLocalData, setLocalData } from './localStorage';
import { calculatePlatformFee } from './businessCalculations';

const demoListings = [
  {
    id: 'listing_1',
    bookKey: 'works/OL12345W',
    title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
    author: 'Robert C. Martin',
    coverUrl: 'https://covers.openlibrary.org/b/id/8231846-M.jpg',
    sellerName: 'Hamza Ahmed',
    sellerProgram: 'BSCS',
    condition: 'Like New',
    listingType: 'Sale',
    pricePkr: 1200,
    location: 'Central Library',
    status: 'Available',
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'listing_2',
    bookKey: 'works/OL67890W',
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt',
    coverUrl: 'https://covers.openlibrary.org/b/id/10352206-M.jpg',
    sellerName: 'Sana Khan',
    sellerProgram: 'BSEE',
    condition: 'Good',
    listingType: 'Sale',
    pricePkr: 1500,
    location: 'EE Dept Cafeteria',
    status: 'Sold',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'listing_3',
    bookKey: 'works/OL11111W',
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen',
    coverUrl: 'https://covers.openlibrary.org/b/id/10100411-M.jpg',
    sellerName: 'Ali Raza',
    sellerProgram: 'BSCS',
    condition: 'Fair',
    listingType: 'Rental',
    pricePkr: 500,
    location: 'CS Ground Floor',
    status: 'Available',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'listing_4',
    bookKey: 'works/OL22222W',
    title: 'Cracking the Coding Interview',
    author: 'Gayle Laakmann McDowell',
    coverUrl: 'https://covers.openlibrary.org/b/id/8343715-M.jpg',
    sellerName: 'Bilal Hassan',
    sellerProgram: 'BSIT',
    condition: 'Good',
    listingType: 'Sale',
    pricePkr: 2000,
    location: 'Hostel 4 Reception',
    status: 'Sold',
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'listing_5',
    bookKey: 'works/OL33333W',
    title: 'Modern Operating Systems',
    author: 'Andrew S. Tanenbaum',
    coverUrl: 'https://covers.openlibrary.org/b/id/8100589-M.jpg',
    sellerName: 'Zainab Bibi',
    sellerProgram: 'BSCS',
    condition: 'Used',
    listingType: 'Sale',
    pricePkr: 800,
    location: 'CS Lab 2',
    status: 'Reserved',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'listing_6',
    bookKey: 'works/OL44444W',
    title: 'Design Patterns: Elements of Reusable Object-Oriented Software',
    author: 'Erich Gamma',
    coverUrl: 'https://covers.openlibrary.org/b/id/8231846-M.jpg',
    sellerName: 'Ahmed Ali',
    sellerProgram: 'BSSE',
    condition: 'Like New',
    listingType: 'Exchange',
    pricePkr: 0,
    location: 'Main Gate',
    status: 'Available',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const demoOrders = [
  {
    id: 'order_1',
    listingId: 'listing_2',
    buyerName: 'Fatima Zahra',
    sellerName: 'Sana Khan',
    title: 'The Pragmatic Programmer',
    orderType: 'Sale',
    amountPkr: 1500,
    platformFeePkr: calculatePlatformFee(1500),
    status: 'Completed',
    date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  },
  {
    id: 'order_2',
    listingId: 'listing_4',
    buyerName: 'Usman Ali',
    sellerName: 'Bilal Hassan',
    title: 'Cracking the Coding Interview',
    orderType: 'Sale',
    amountPkr: 2000,
    platformFeePkr: calculatePlatformFee(2000),
    status: 'Completed',
    date: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  }
];

const demoWishlist = [
  {
    id: 'wish_1',
    bookKey: 'works/OL44444W',
    title: 'Design Patterns',
    author: 'Erich Gamma',
    coverUrl: 'https://covers.openlibrary.org/b/id/8231846-M.jpg',
    addedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'wish_2',
    bookKey: 'works/OL55555W',
    title: 'Artificial Intelligence: A Modern Approach',
    author: 'Stuart Russell',
    coverUrl: 'https://covers.openlibrary.org/b/id/10200311-M.jpg',
    addedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  }
];

export function seedDatabase() {
  const existingListings = getLocalData(KEYS.LISTINGS);
  const existingOrders = getLocalData(KEYS.ORDERS);

  // Only seed if the database is empty or has very few items (to allow re-seeding if cleared)
  if (existingListings.length < 2 && existingOrders.length === 0) {
    setLocalData(KEYS.LISTINGS, demoListings);
    setLocalData(KEYS.ORDERS, demoOrders);
    setLocalData(KEYS.WISHLIST, demoWishlist);
    console.log('Database seeded with demo data.');
  }
}
