import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, BookOpen, GraduationCap, Calculator, Languages, Palette } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import BookCard from '../components/BookCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { searchBooks, getBooksBySubject, normalizeOpenLibraryBook } from '../api/openLibraryApi';

const SearchBooks: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const subject = searchParams.get('subject') || '';

  const [books, setBooks] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const categories = [
    { name: "Computer Science", subject: "computer_science", icon: <GraduationCap className="w-4 h-4" /> },
    { name: "Business", subject: "business", icon: <Calculator className="w-4 h-4" /> },
    { name: "Mathematics", subject: "mathematics", icon: <Palette className="w-4 h-4" /> },
    { name: "English", subject: "english_literature", icon: <Languages className="w-4 h-4" /> },
    { name: "Education", subject: "education", icon: <BookOpen className="w-4 h-4" /> }
  ];

  const performSearch = async (searchQuery: string) => {
    setLoading(true);
    setError(null);
    try {
      const results = await searchBooks(searchQuery);
      setBooks(results.map(normalizeOpenLibraryBook));
      setSearchParams({ q: searchQuery });
    } catch (err) {
      setError('Failed to search books. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const performSubjectSearch = async (subj: string) => {
    setLoading(true);
    setError(null);
    try {
      const results = await getBooksBySubject(subj);
      setBooks(results.map(normalizeOpenLibraryBook));
      setSearchParams({ subject: subj });
    } catch (err) {
      setError('Failed to fetch category books.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (query) {
      performSearch(query);
    } else if (subject) {
      performSubjectSearch(subject);
    } else {
      // Default initial view
      performSubjectSearch('education');
    }
  }, [query, subject]);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto mb-16 text-center">
        <h1 className="text-4xl font-black text-gray-900 mb-6">Find Your Next Book</h1>
        <SearchBar onSearch={performSearch} initialValue={query} />
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Sidebar Filters */}
        <div className="w-full lg:w-64 shrink-0">
          <div className="sticky top-24">
            <div className="flex items-center gap-2 mb-6 font-bold text-gray-900">
              <Filter className="w-5 h-5 text-blue-600" />
              Categories
            </div>
            <div className="space-y-2">
              {categories.map((cat) => (
                <button
                  key={cat.subject}
                  onClick={() => performSubjectSearch(cat.subject)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    subject === cat.subject
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-100 shadow-sm'
                  }`}
                >
                  {cat.icon}
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Grid */}
        <div className="flex-grow">
          {loading ? (
            <LoadingSpinner message={query ? `Searching for "${query}"...` : "Loading books..."} />
          ) : error ? (
            <ErrorMessage message={error} onRetry={() => query ? performSearch(query) : performSubjectSearch(subject || 'education')} />
          ) : (
            <>
              <div className="flex justify-between items-center mb-8">
                <p className="text-gray-500 font-medium">
                  Showing <span className="text-gray-900 font-bold">{books.length}</span> results
                  {query && <span> for "<span className="text-blue-600 font-bold">{query}</span>"</span>}
                </p>
              </div>

              {books.length === 0 ? (
                <div className="bg-gray-50 rounded-3xl p-12 text-center border-2 border-dashed border-gray-200">
                  <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">No books found</h3>
                  <p className="text-gray-500">Try adjusting your search terms or category</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                  {books.map((book) => (
                    <BookCard key={book.key} book={book} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchBooks;
