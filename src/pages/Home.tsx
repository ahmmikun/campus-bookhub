import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, ShoppingBag, PlusCircle, Star, Users, Zap } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import BookCard from '../components/BookCard';
import { getBooksBySubject, normalizeOpenLibraryBook } from '../api/openLibraryApi';
import { getLocalData, KEYS } from '../utils/localStorage';
import ListingCard from '../components/ListingCard';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [featuredBooks, setFeaturedBooks] = useState<any[]>([]);
  const [latestListings, setLatestListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      setLoading(true);
      try {
        const books = await getBooksBySubject('education', 4);
        setFeaturedBooks(books.map(normalizeOpenLibraryBook));

        const listings = getLocalData(KEYS.LISTINGS);
        setLatestListings(listings.slice(0, 3));
      } catch (error) {
        console.error('Error fetching home data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  const handleSearch = (query: string) => {
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative pt-16 pb-24 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100/50 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-orange-100/50 blur-[100px] rounded-full"></div>
        </div>

        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-bold mb-6 uppercase tracking-wider">
            <Zap className="w-3 h-3" />
            Empowering Students through Knowledge Exchange
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-6 leading-tight">
            Buy, Sell, and Rent Books <br />
            <span className="text-blue-600">Inside Your Campus</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Campus BookHub is the smartest way for university students to find affordable textbooks and earn from their used ones.
          </p>

          <SearchBar onSearch={handleSearch} />

          <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm font-semibold text-gray-500">
            <div className="flex items-center gap-2">
              <Users className="text-blue-500 w-5 h-5" />
              <span>5,000+ Students</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="text-orange-500 w-5 h-5" />
              <span>10,000+ Books</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="text-yellow-500 w-5 h-5" />
              <span>4.9/5 Rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
              <ShoppingBag className="text-blue-600 w-7 h-7 group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">Buy at Low Cost</h3>
            <p className="text-gray-600">Get second-hand books at up to 70% discount from fellow students right on your campus.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
            <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-orange-600 transition-colors">
              <PlusCircle className="text-orange-600 w-7 h-7 group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">Sell Your Old Books</h3>
            <p className="text-gray-600">Finished your semester? List your books in 60 seconds and earn extra cash instantly.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
            <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-600 transition-colors">
              <BookOpen className="text-green-600 w-7 h-7 group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">Rental Option</h3>
            <p className="text-gray-600">Need a book for just a week? Rent it for a fraction of the price and return it easily.</p>
          </div>
        </div>
      </section>

      {/* Latest Listings */}
      {latestListings.length > 0 && (
        <section className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-black text-gray-900 mb-2">New in Marketplace</h2>
              <p className="text-gray-500">Fresh listings from your campus colleagues</p>
            </div>
            <Link to="/marketplace" className="text-blue-600 font-bold flex items-center gap-1 hover:underline">
              View All Marketplace <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {latestListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </section>
      )}

      {/* Featured Books */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-black text-gray-900 mb-2">Trending Textbooks</h2>
              <p className="text-gray-500">Most searched books in academic categories</p>
            </div>
            <Link to="/search" className="text-blue-600 font-bold flex items-center gap-1 hover:underline">
              Explore More <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {loading ? (
              Array(4).fill(0).map((_, i) => (
                <div key={i} className="bg-white rounded-2xl h-[450px] animate-pulse"></div>
              ))
            ) : (
              featuredBooks.map((book) => (
                <BookCard key={book.key} book={book} />
              ))
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4">
        <div className="bg-blue-600 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[50%] h-full bg-blue-500/20 -skew-x-12 translate-x-1/2"></div>
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">Ready to declutter your bookshelf?</h2>
            <p className="text-xl text-blue-100 mb-10">Join thousands of students and start trading today. It's free, fast, and secure.</p>
            <div className="flex flex-wrap gap-4">
              <Link to="/sell" className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-blue-50 transition-colors">
                List a Book Now
              </Link>
              <Link to="/about" className="bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-blue-800 transition-colors">
                How it Works
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
