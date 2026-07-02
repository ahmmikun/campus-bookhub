import React, { useState, useEffect } from 'react';
import { Repeat, Search, Info, ArrowRightLeft } from 'lucide-react';
import ListingCard from '../components/ListingCard';
import { getLocalData, setLocalData, addLocalItem, KEYS } from '../utils/localStorage';

const Exchange: React.FC = () => {
  const [listings, setListings] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedListing, setSelectedListing] = useState<any>(null);
  const [swapForm, setSwapForm] = useState({ name: '', offeringBook: '' });

  useEffect(() => {
    const data = getLocalData<any>(KEYS.LISTINGS);
    // Filter specifically for Exchange type
    setListings(data.filter((l: any) => l.listingType === 'Exchange'));
  }, []);

  const handleOpenSwapModal = (listingId: string) => {
    const listing = listings.find(l => l.id === listingId);
    setSelectedListing(listing);
    setShowModal(true);
  };

  const handleExchange = (e: React.FormEvent) => {
    e.preventDefault();
    if (!swapForm.name || !swapForm.offeringBook) return;

    const id = selectedListing.id;
    const allListings = getLocalData<any>(KEYS.LISTINGS);
    
    const updatedAll = allListings.map((l: any) => {
      if (l.id === id) {
        const order = {
          id: `order_swap_${Date.now()}`,
          listingId: l.id,
          buyerName: swapForm.name,
          offeringBook: swapForm.offeringBook,
          sellerName: l.sellerName,
          title: l.title,
          orderType: "Exchange",
          amountPkr: 0,
          platformFeePkr: 0,
          status: "Completed",
          date: new Date().toISOString().split('T')[0]
        };
        addLocalItem(KEYS.ORDERS, order);
        return { ...l, status: 'Sold' };
      }
      return l;
    });

    setLocalData(KEYS.LISTINGS, updatedAll);
    setListings(updatedAll.filter((l: any) => l.listingType === 'Exchange'));

    setShowModal(false);
    setSwapForm({ name: '', offeringBook: '' });
    alert(`Exchange request sent! ${swapForm.name} is offering "${swapForm.offeringBook}" for "${selectedListing.title}".`);
  };

  const filteredListings = listings.filter(l => {
    const matchesSearch = l.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          l.author.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Swap Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] p-10 max-w-md w-full shadow-2xl animate-in zoom-in duration-300">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-black text-gray-900">Propose Swap</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-900 font-bold">✕</button>
            </div>
            <p className="text-gray-500 mb-8 text-sm leading-relaxed">
              You are requesting to swap for <span className="font-bold text-gray-900">"{selectedListing?.title}"</span>. Please provide your details.
            </p>
            <form onSubmit={handleExchange} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-gray-400 ml-1">Your Full Name</label>
                <input 
                  required
                  type="text" 
                  value={swapForm.name}
                  onChange={(e) => setSwapForm({...swapForm, name: e.target.value})}
                  className="w-full px-5 py-4 bg-gray-50 rounded-2xl border-transparent focus:bg-white focus:border-orange-500 outline-none transition-all"
                  placeholder="e.g. Salman Ahmed"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-gray-400 ml-1">Book You're Offering</label>
                <input 
                  required
                  type="text" 
                  value={swapForm.offeringBook}
                  onChange={(e) => setSwapForm({...swapForm, offeringBook: e.target.value})}
                  className="w-full px-5 py-4 bg-gray-50 rounded-2xl border-transparent focus:bg-white focus:border-orange-500 outline-none transition-all"
                  placeholder="e.g. Modern Physics 4th Ed"
                />
              </div>
              <button 
                type="submit"
                className="w-full py-4 bg-orange-600 text-white rounded-2xl font-black text-lg hover:bg-orange-700 shadow-xl shadow-orange-100 transition-all active:scale-95"
              >
                Send Swap Request
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="bg-orange-600 rounded-[3rem] p-12 md:p-20 text-white mb-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur rounded-full text-sm font-bold mb-8">
            <Repeat className="w-4 h-4" />
            Direct Student-to-Student Swap
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">Book <span className="text-orange-200">Exchange</span> Hub</h1>
          <p className="text-xl text-orange-100 max-w-2xl leading-relaxed">
            The zero-cost way to get books. Swap your finished semester books with other students in the community.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm sticky top-24">
                <h3 className="font-black text-gray-900 mb-6 flex items-center gap-2">
                    <Info className="w-5 h-5 text-orange-500" />
                    How Swapping Works
                </h3>
                <div className="space-y-6">
                    <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center shrink-0 font-bold text-sm">1</div>
                        <p className="text-sm text-gray-600 leading-relaxed">Find a book you need in the exchange listings.</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center shrink-0 font-bold text-sm">2</div>
                        <p className="text-sm text-gray-600 leading-relaxed">Initiate a swap request by clicking "Propose Swap".</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center shrink-0 font-bold text-sm">3</div>
                        <p className="text-sm text-gray-600 leading-relaxed">Meet on campus and exchange your books directly.</p>
                    </div>
                </div>

                <div className="mt-10 pt-10 border-t border-gray-50">
                    <button 
                        onClick={() => window.location.href='/sell'}
                        className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors"
                    >
                        <ArrowRightLeft className="w-5 h-5" />
                        List for Exchange
                    </button>
                </div>
            </div>
        </div>

        <div className="lg:col-span-3">
          <div className="relative mb-12">
            <input
              type="text"
              placeholder="Search books available for exchange..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-14 pr-6 py-5 bg-white border border-gray-200 rounded-3xl shadow-sm focus:ring-4 focus:ring-orange-100 outline-none transition-all"
            />
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
          </div>

          {filteredListings.length === 0 ? (
            <div className="bg-white rounded-[3rem] p-20 text-center border border-gray-100 shadow-sm">
              <Repeat className="w-20 h-20 text-gray-200 mx-auto mb-6" />
              <h2 className="text-2xl font-black text-gray-900 mb-2">No active exchanges</h2>
              <p className="text-gray-500 mb-8 max-w-md mx-auto">Be the first to list a book for exchange and start a swap chain in your department!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8">
              {filteredListings.map((listing) => (
                <ListingCard 
                  key={listing.id} 
                  listing={listing} 
                  onReserve={handleOpenSwapModal}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Exchange;
