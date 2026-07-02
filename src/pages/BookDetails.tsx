import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { User, ShieldCheck, Heart, ShoppingCart, ArrowLeft, Share2 } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { normalizeOpenLibraryBook } from '../api/openLibraryApi';
import { addLocalItem, KEYS } from '../utils/localStorage';

const BookDetails: React.FC = () => {
  const { workId } = useParams<{ workId: string }>();
  const navigate = useNavigate();
  const [book, setBook] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBookDetails = async () => {
      setLoading(true);
      try {
        const response = await fetch(`https://openlibrary.org/works/${workId}.json`);
        if (!response.ok) throw new Error('Failed to fetch book details');
        const data = await response.json();
        
        // Fetch author name separately if needed
        let authorName = 'Unknown Author';
        if (data.authors?.[0]?.author?.key) {
          const authRes = await fetch(`https://openlibrary.org${data.authors[0].author.key}.json`);
          if (authRes.ok) {
            const authData = await authRes.json();
            authorName = authData.name;
          }
        }

        const normalized = normalizeOpenLibraryBook({
          ...data,
          author_name: [authorName],
          cover_i: data.covers?.[0]
        });

        setBook({
          ...normalized,
          description: typeof data.description === 'object' ? data.description.value : data.description || 'No description available for this book.',
          subjects: data.subjects?.slice(0, 5) || [],
          publisher: data.publishers?.[0] || 'N/A'
        });
      } catch (err) {
        setError('Failed to load book details.');
      } finally {
        setLoading(false);
      }
    };

    if (workId) fetchBookDetails();
  }, [workId]);

  const handleAddToWishlist = () => {
    addLocalItem(KEYS.WISHLIST, {
      id: `wish_${Date.now()}`,
      bookKey: book.key,
      title: book.title,
      author: book.author,
      coverUrl: book.coverUrl,
      addedAt: new Date().toISOString()
    });
    alert('Added to wishlist!');
  };

  if (loading) return <LoadingSpinner message="Fetching deep book details..." />;
  if (error) return <div className="py-20"><ErrorMessage message={error} onRetry={() => window.location.reload()} /></div>;
  if (!book) return null;

  return (
    <div className="container mx-auto px-4 py-12">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-8 font-semibold transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Search
      </button>

      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex flex-col lg:flex-row">
          {/* Left: Image */}
          <div className="lg:w-1/3 bg-gray-50 p-12 flex flex-col items-center">
            <div className="w-full max-w-sm aspect-[3/4] rounded-2xl shadow-2xl overflow-hidden relative">
              <img
                src={book.coverUrl.replace('-M.jpg', '-L.jpg')}
                alt={book.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/images/no-cover.png';
                }}
              />
            </div>
            
            <div className="mt-8 flex gap-4 w-full max-w-sm">
              <button 
                onClick={handleAddToWishlist}
                className="flex-1 flex items-center justify-center gap-2 border-2 border-gray-100 py-3 rounded-xl font-bold text-gray-600 hover:bg-gray-50 transition-colors"
              >
                <Heart className="w-5 h-5" />
                Wishlist
              </button>
              <button className="p-3 border-2 border-gray-100 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right: Info */}
          <div className="lg:w-2/3 p-12 lg:p-16">
            <div className="flex flex-wrap gap-2 mb-6">
              {book.subjects.map((sub: string) => (
                <span key={sub} className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-black uppercase rounded-full">
                  {sub}
                </span>
              ))}
            </div>

            <h1 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4 leading-tight">{book.title}</h1>
            
            <div className="flex flex-wrap items-center gap-6 mb-8">
              <div className="bg-blue-600 text-white px-6 py-3 rounded-2xl shadow-lg shadow-blue-100">
                <p className="text-[10px] font-black uppercase opacity-80">Estimated Price</p>
                <p className="text-2xl font-black">Rs. {book.pricePkr}</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Author</p>
                    <p className="font-bold text-gray-900">{book.author}</p>
                  </div>
                </div>
                <div className="w-px h-10 bg-gray-100"></div>
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Published</p>
                  <p className="font-bold text-gray-900">{book.firstPublishYear}</p>
                </div>
              </div>
            </div>

            <div className="prose prose-blue max-w-none text-gray-600 mb-10 leading-relaxed">
              <p>{book.description}</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 bg-gray-50 p-6 rounded-2xl border border-gray-100">
              <div className="space-y-1">
                <p className="text-[10px] text-gray-400 font-black uppercase">ISBN</p>
                <p className="text-sm font-bold text-gray-800">{book.isbn}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-gray-400 font-black uppercase">Editions</p>
                <p className="text-sm font-bold text-gray-800">{book.editionCount}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-gray-400 font-black uppercase">Format</p>
                <p className="text-sm font-bold text-gray-800">Hardcover</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-gray-400 font-black uppercase">Language</p>
                <p className="text-sm font-bold text-gray-800">English</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link 
                to={`/sell?book=${workId}`}
                className="flex-1 min-w-[200px] flex items-center justify-center gap-3 bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-95"
              >
                <ShoppingCart className="w-5 h-5" />
                Create Listing
              </Link>
              <Link 
                to="/marketplace"
                className="flex-1 min-w-[200px] flex items-center justify-center gap-3 bg-white border-2 border-gray-100 text-gray-700 py-4 rounded-2xl font-bold text-lg hover:bg-gray-50 transition-all"
              >
                <ShieldCheck className="w-5 h-5" />
                Check Marketplace
              </Link>
            </div>

            <p className="mt-8 text-sm text-gray-400 italic">
              * Book details provided by Open Library API. Marketplace listings are created by verified campus students.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
