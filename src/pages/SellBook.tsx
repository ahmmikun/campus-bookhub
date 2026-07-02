import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search, CheckCircle2, Trash2 } from 'lucide-react';
import { searchBooks, normalizeOpenLibraryBook } from '../api/openLibraryApi';
import { addLocalItem, KEYS } from '../utils/localStorage';

const SellBook: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const preSelectedId = searchParams.get('book');

  const [step, setStep] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedBook, setSelectedBook] = useState<any>(null);

  const [formData, setFormData] = useState({
    sellerName: '',
    sellerProgram: '',
    condition: 'Good',
    listingType: 'Sale',
    pricePkr: '',
    location: '',
  });

  useEffect(() => {
    if (preSelectedId) {
      const fetchPreSelected = async () => {
        setIsSearching(true);
        try {
          const response = await fetch(`https://openlibrary.org/works/${preSelectedId}.json`);
          if (response.ok) {
            const data = await response.json();
            setSelectedBook(normalizeOpenLibraryBook({ ...data, cover_i: data.covers?.[0] }));
            setStep(2);
          }
        } catch (err) {
          console.error(err);
        } finally {
          setIsSearching(false);
        }
      };
      fetchPreSelected();
    }
  }, [preSelectedId]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery) return;
    setIsSearching(true);
    try {
      const results = await searchBooks(searchQuery, 5);
      setSearchResults(results.map(normalizeOpenLibraryBook));
    } catch (err) {
      console.error(err);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSelectBook = (book: any) => {
    setSelectedBook(book);
    setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newListing = {
      id: `listing_${Date.now()}`,
      bookKey: selectedBook.key,
      title: selectedBook.title,
      author: selectedBook.author,
      coverUrl: selectedBook.coverUrl,
      ...formData,
      pricePkr: Number(formData.pricePkr),
      status: 'Available',
      createdAt: new Date().toISOString()
    };

    addLocalItem(KEYS.LISTINGS, newListing);
    setStep(3);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      {/* Stepper */}
      <div className="flex items-center justify-center mb-16">
        {[1, 2, 3].map((s) => (
          <React.Fragment key={s}>
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black transition-all ${
              step >= s ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 scale-110' : 'bg-gray-100 text-gray-400'
            }`}>
              {step > s ? <CheckCircle2 className="w-6 h-6" /> : s}
            </div>
            {s < 3 && <div className={`w-20 h-1 mx-2 rounded-full transition-all ${step > s ? 'bg-blue-600' : 'bg-gray-100'}`}></div>}
          </React.Fragment>
        ))}
      </div>

      {step === 1 && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-black text-gray-900 mb-4">What are you selling?</h1>
            <p className="text-gray-500">Search for the book to auto-fill the details.</p>
          </div>

          <form onSubmit={handleSearch} className="relative mb-12">
            <input
              type="text"
              placeholder="Enter book title, author or ISBN..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-5 pl-14 bg-white border border-gray-200 rounded-[2rem] shadow-sm focus:ring-4 focus:ring-blue-100 outline-none transition-all"
            />
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
            <button
              type="submit"
              disabled={isSearching}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-blue-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              {isSearching ? 'Searching...' : 'Find Book'}
            </button>
          </form>

          <div className="space-y-4">
            {searchResults.map((book) => (
              <div 
                key={book.key} 
                onClick={() => handleSelectBook(book)}
                className="bg-white p-4 rounded-3xl border border-gray-100 flex items-center gap-6 cursor-pointer hover:border-blue-300 hover:shadow-md transition-all group"
              >
                <div className="w-20 h-28 rounded-xl overflow-hidden bg-gray-50 shrink-0 shadow-sm">
                  <img src={book.coverUrl} alt={book.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{book.title}</h3>
                  <p className="text-sm text-gray-500">{book.author} • {book.firstPublishYear}</p>
                </div>
                <div className="px-6 py-2 bg-gray-50 text-gray-400 rounded-xl text-xs font-black uppercase group-hover:bg-blue-600 group-hover:text-white transition-all">
                  Select
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {step === 2 && selectedBook && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex flex-col md:flex-row gap-10">
            {/* Selected Book Preview */}
            <div className="md:w-1/3">
              <div className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm sticky top-24">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden mb-6 shadow-xl">
                  <img src={selectedBook.coverUrl} alt={selectedBook.title} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-bold text-gray-900 text-center mb-1">{selectedBook.title}</h3>
                <p className="text-sm text-gray-500 text-center mb-6">{selectedBook.author}</p>
                <button 
                  onClick={() => setStep(1)}
                  className="w-full py-3 rounded-xl border border-gray-100 text-xs font-black uppercase text-gray-400 hover:bg-red-50 hover:text-red-600 hover:border-red-100 transition-all flex items-center justify-center gap-2"
                >
                  <Trash2 className="w-3 h-3" />
                  Change Book
                </button>
              </div>
            </div>

            {/* Form */}
            <div className="md:w-2/3">
              <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm">
                <h2 className="text-2xl font-black text-gray-900 mb-8">Listing Details</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase text-gray-400 ml-1">Your Name</label>
                      <input 
                        required
                        type="text" 
                        value={formData.sellerName}
                        onChange={(e) => setFormData({...formData, sellerName: e.target.value})}
                        className="w-full px-5 py-3 bg-gray-50 rounded-xl border-transparent focus:bg-white focus:border-blue-500 focus:ring-0 outline-none transition-all"
                        placeholder="e.g. Ali Hamza"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase text-gray-400 ml-1">Degree Program</label>
                      <input 
                        required
                        type="text" 
                        value={formData.sellerProgram}
                        onChange={(e) => setFormData({...formData, sellerProgram: e.target.value})}
                        className="w-full px-5 py-3 bg-gray-50 rounded-xl border-transparent focus:bg-white focus:border-blue-500 focus:ring-0 outline-none transition-all"
                        placeholder="e.g. BSCS"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase text-gray-400 ml-1">Book Condition</label>
                      <select 
                        value={formData.condition}
                        onChange={(e) => setFormData({...formData, condition: e.target.value})}
                        className="w-full px-5 py-3 bg-gray-50 rounded-xl border-transparent focus:bg-white focus:border-blue-500 focus:ring-0 outline-none transition-all font-bold"
                      >
                        <option>Like New</option>
                        <option>Good</option>
                        <option>Fair</option>
                        <option>Used</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase text-gray-400 ml-1">Listing Type</label>
                      <select 
                        value={formData.listingType}
                        onChange={(e) => setFormData({...formData, listingType: e.target.value})}
                        className="w-full px-5 py-3 bg-gray-50 rounded-xl border-transparent focus:bg-white focus:border-blue-500 focus:ring-0 outline-none transition-all font-bold"
                      >
                        <option value="Sale">For Sale</option>
                        <option value="Rental">For Rent</option>
                        <option value="Exchange">Exchange (Swap)</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase text-gray-400 ml-1">Price (PKR)</label>
                    <div className="relative">
                      <input 
                        required
                        type="number" 
                        value={formData.pricePkr}
                        onChange={(e) => setFormData({...formData, pricePkr: e.target.value})}
                        className="w-full px-5 py-3 bg-gray-50 rounded-xl border-transparent focus:bg-white focus:border-blue-500 focus:ring-0 outline-none transition-all font-black text-blue-600 text-xl"
                        placeholder="2500"
                      />
                      <span className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 font-bold">Rs.</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase text-gray-400 ml-1">Pickup Location</label>
                    <input 
                      required
                      type="text" 
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                      className="w-full px-5 py-3 bg-gray-50 rounded-xl border-transparent focus:bg-white focus:border-blue-500 focus:ring-0 outline-none transition-all"
                      placeholder="e.g. CS Department Cafeteria"
                    />
                  </div>

                  <div className="pt-6">
                    <button 
                      type="submit"
                      className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-xl hover:bg-blue-700 shadow-xl shadow-blue-100 transition-all active:scale-95"
                    >
                      Publish Listing
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="max-w-md mx-auto text-center py-20 animate-in zoom-in duration-500">
          <div className="w-24 h-24 bg-green-100 rounded-[2rem] flex items-center justify-center mx-auto mb-8 animate-bounce">
            <CheckCircle2 className="w-12 h-12 text-green-600" />
          </div>
          <h1 className="text-4xl font-black text-gray-900 mb-4">Awesome!</h1>
          <p className="text-gray-500 text-lg mb-10 leading-relaxed">
            Your demo listing for <span className="font-bold text-gray-900">"{selectedBook.title}"</span> has been created successfully.
          </p>
          <div className="space-y-4">
            <button 
              onClick={() => navigate('/marketplace')}
              className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all"
            >
              View in Marketplace
            </button>
            <button 
              onClick={() => {setStep(1); setSelectedBook(null); setSearchResults([]);}}
              className="w-full bg-white border-2 border-gray-100 text-gray-600 py-4 rounded-2xl font-bold text-lg hover:bg-gray-50 transition-all"
            >
              List Another Book
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SellBook;
