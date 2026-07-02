import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Calendar, User, Hash } from 'lucide-react';

interface BookCardProps {
  book: {
    key: string;
    title: string;
    author: string;
    firstPublishYear: string | number;
    isbn?: string;
    coverUrl: string;
    editionCount?: string | number;
    pricePkr?: number;
  };
  onAddToWishlist?: () => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, onAddToWishlist }) => {
  const workId = book.key.replace('/works/', '');

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col h-full">
      <div className="aspect-[3/4] overflow-hidden bg-gray-50 relative group">
        <img
          src={book.coverUrl}
          alt={book.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/images/no-cover.png';
          }}
        />
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button
            onClick={(e) => {
              e.preventDefault();
              onAddToWishlist?.();
            }}
            className="p-2 bg-white/90 backdrop-blur rounded-full shadow-sm hover:bg-blue-600 hover:text-white transition-colors text-gray-600"
          >
            <Bookmark className="w-4 h-4" />
          </button>
          {book.pricePkr && (
            <div className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
              Rs. {book.pricePkr}
            </div>
          )}
        </div>
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h3 className="font-bold text-gray-900 line-clamp-2 h-12 mb-2 hover:text-blue-600 transition-colors">
          <Link to={`/book/${workId}`}>{book.title}</Link>
        </h3>

        <div className="space-y-2 mt-auto">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <User className="w-4 h-4 text-blue-500 shrink-0" />
            <span className="truncate">{book.author}</span>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="w-4 h-4 text-orange-500 shrink-0" />
            <span>{book.firstPublishYear}</span>
          </div>

          {book.editionCount && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Hash className="w-4 h-4 text-green-500 shrink-0" />
              <span>{book.editionCount} Editions</span>
            </div>
          )}
        </div>

        <div className="mt-5 pt-4 border-t border-gray-50 flex gap-2">
          <Link
            to={`/book/${workId}`}
            className="flex-1 bg-gray-100 text-gray-700 text-center py-2 rounded-lg text-sm font-semibold hover:bg-gray-200 transition-colors"
          >
            Details
          </Link>
          <Link
            to={`/sell?book=${workId}`}
            className="flex-1 bg-blue-600 text-white text-center py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
          >
            List to Sell
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
