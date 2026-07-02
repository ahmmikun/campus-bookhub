import React, { useState, useEffect } from 'react';
import { Search, Filter, SlidersHorizontal, PackageOpen } from 'lucide-react';
import ListingCard from '../components/ListingCard';
import { getLocalData, setLocalData, addLocalItem, KEYS } from '../utils/localStorage';
import { calculatePlatformFee } from '../utils/businessCalculations';

const Marketplace: React.FC = () => {
  const [listings, setListings] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [filterCondition, setFilterCondition] = useState('All');

  useEffect(() => {
    const data = getLocalData(KEYS.LISTINGS);
    setListings(data);
  }, []);

  const handleReserve = (id: string) => {
    const buyerName = window.prompt("Enter your name to complete the reservation:");
    if (!buyerName) return;

    const updated = listings.map(l => {
      if (l.id === id) {
        const order = {
          id: `order_${Date.now()}`,
          listingId: l.id,
          buyerName: buyerName,
          sellerName: l.sellerName,
          title: l.title,
          orderType: l.listingType,
          amountPkr: l.pricePkr,
          platformFeePkr: calculatePlatformFee(l.pricePkr),
          status: "Completed",
          date: new Date().toISOString().split('T')[0]
        };
        addLocalItem(KEYS.ORDERS, order);
        return { ...l, status: 'Sold' };
      }
      return l;
    });
    setListings(updated);
    setLocalData(KEYS.LISTINGS, updated);
    alert(`Thank you ${buyerName}! Book purchased successfully! The transaction is now recorded in your analytics.`);
  };

  const filteredListings = listings.filter(l => {
    const matchesSearch = l.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          l.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'All' || l.listingType === filterType;
    const matchesCondition = filterCondition === 'All' || l.condition === filterCondition;
    return matchesSearch && matchesType && matchesCondition;
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-black text-gray-900 mb-4">Student Marketplace</h1>
        <p className="text-gray-500 text-lg">Browse and buy books directly from other students on campus.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 mb-12">
        <div className="flex-grow relative">
          <input
            type="text"
            placeholder="Search by title or author..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        </div>
        
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-2xl shadow-sm">
            <Filter className="w-4 h-4 text-blue-500" />
            <select 
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="bg-transparent outline-none text-sm font-bold text-gray-700"
            >
              <option value="All">All Types</option>
              <option value="Sale">For Sale</option>
              <option value="Rental">For Rent</option>
              <option value="Exchange">Exchange</option>
            </select>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-2xl shadow-sm">
            <SlidersHorizontal className="w-4 h-4 text-orange-500" />
            <select 
              value={filterCondition}
              onChange={(e) => setFilterCondition(e.target.value)}
              className="bg-transparent outline-none text-sm font-bold text-gray-700"
            >
              <option value="All">All Conditions</option>
              <option value="Like New">Like New</option>
              <option value="Good">Good</option>
              <option value="Fair">Fair</option>
              <option value="Used">Used</option>
            </select>
          </div>
        </div>
      </div>

      {filteredListings.length === 0 ? (
        <div className="bg-white rounded-[3rem] p-20 text-center border border-gray-100 shadow-sm">
          <PackageOpen className="w-20 h-20 text-gray-200 mx-auto mb-6" />
          <h2 className="text-2xl font-black text-gray-900 mb-2">No listings found</h2>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">We couldn't find any books matching your current filters. Try adjusting them or be the first to list a book!</p>
          <button 
            onClick={() => {setSearchTerm(''); setFilterType('All'); setFilterCondition('All');}}
            className="text-blue-600 font-bold hover:underline"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {filteredListings.map((listing) => (
            <ListingCard 
              key={listing.id} 
              listing={listing} 
              onReserve={handleReserve}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Marketplace;
