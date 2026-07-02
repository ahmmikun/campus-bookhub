import React from 'react';
import { Tag, User, MapPin, CheckCircle2, Clock, Trash2, MessageSquare } from 'lucide-react';
import { calculatePlatformFee } from '../utils/businessCalculations';

interface ListingCardProps {
  listing: {
    id: string;
    title: string;
    author: string;
    coverUrl: string;
    sellerName: string;
    sellerProgram: string;
    condition: string;
    listingType: string;
    pricePkr: number;
    location: string;
    status: string;
    createdAt: string;
  };
  onReserve?: (id: string) => void;
  onDelete?: (id: string) => void;
  showAdminActions?: boolean;
}

const ListingCard: React.FC<ListingCardProps> = ({ listing, onReserve, onDelete, showAdminActions = false }) => {
  const platformFee = calculatePlatformFee(listing.pricePkr);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available': return 'bg-green-100 text-green-700 border-green-200';
      case 'Reserved': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'Sold': return 'bg-gray-100 text-gray-700 border-gray-200';
      case 'Rented': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col md:flex-row h-full md:h-64">
      <div className="w-full md:w-48 bg-gray-50 shrink-0">
        <img
          src={listing.coverUrl}
          alt={listing.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/images/no-cover.png';
          }}
        />
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <div>
            <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border ${getStatusColor(listing.status)}`}>
              {listing.status}
            </span>
            <h3 className="font-bold text-lg text-gray-900 line-clamp-1 mt-1">{listing.title}</h3>
            <p className="text-sm text-gray-500">{listing.author}</p>
          </div>
          <div className="text-right">
            {listing.listingType === 'Exchange' ? (
              <p className="text-xl font-black text-orange-600">FREE SWAP</p>
            ) : (
              <p className="text-xl font-black text-blue-600">Rs. {listing.pricePkr.toLocaleString()}</p>
            )}
            <p className="text-[10px] text-gray-400">
              {listing.listingType === 'Exchange' ? 'Community Barter' : `Incl. Rs. ${platformFee} fee`}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <User className="w-3.5 h-3.5 text-blue-500" />
            <span className="truncate">{listing.sellerName} ({listing.sellerProgram})</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <Tag className="w-3.5 h-3.5 text-orange-500" />
            <span>Condition: {listing.condition}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <MapPin className="w-3.5 h-3.5 text-red-500" />
            <span className="truncate">{listing.location}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <Clock className="w-3.5 h-3.5 text-gray-400" />
            <span>{new Date(listing.createdAt).toLocaleDateString()}</span>
          </div>
        </div>

        <div className="mt-auto pt-6 flex items-center justify-between border-t border-gray-50">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-600">
            <CheckCircle2 className="w-4 h-4" />
            {listing.listingType}
          </div>

          <div className="flex gap-2">
            {showAdminActions ? (
              <button
                onClick={() => onDelete?.(listing.id)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Delete Listing"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            ) : (
              <>
                <button
                  className="px-4 py-2 border border-gray-200 text-gray-600 rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors flex items-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  Chat
                </button>
                <button
                  onClick={() => onReserve?.(listing.id)}
                  disabled={listing.status !== 'Available'}
                  className={`px-6 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    listing.status === 'Available'
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {listing.status === 'Available' ? 'Reserve Now' : listing.status}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingCard;
