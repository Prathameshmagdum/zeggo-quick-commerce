import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { FaSearch, FaTimes, FaHistory, FaChartLine } from 'react-icons/fa';

const SearchSuggestions = ({ onSearch, placeholder = "Search for products..." }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);
  
  const trendingSearches = useMemo(() => [
    'Fresh Vegetables',
    'Organic Fruits',
    'Dairy Products',
    'Bread & Bakery',
    'Beverages'
  ], []);
  
  const searchRef = useRef(null);
  const suggestionsRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    // Load recent searches from localStorage
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  const saveSearch = useCallback((searchTerm) => {
    const updated = [searchTerm, ...recentSearches.filter(s => s !== searchTerm)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('recentSearches', JSON.stringify(updated));
  }, [recentSearches]);

  const handleSearch = useCallback((searchTerm) => {
    if (searchTerm.trim()) {
      saveSearch(searchTerm);
      onSearch(searchTerm);
      setIsOpen(false);
      setQuery(searchTerm);
    }
  }, [saveSearch, onSearch]);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    handleSearch(query);
  }, [handleSearch, query]);

  const clearSearch = useCallback(() => {
    setQuery('');
    setIsOpen(false);
  }, []);

  const removeRecentSearch = useCallback((searchTerm) => {
    const updated = recentSearches.filter(s => s !== searchTerm);
    setRecentSearches(updated);
    localStorage.setItem('recentSearches', JSON.stringify(updated));
  }, [recentSearches]);

  const getSuggestions = useCallback((query) => {
    if (!query.trim()) return [];
    
    const allSuggestions = [
      ...trendingSearches,
      ...recentSearches,
      'Fresh Tomatoes',
      'Organic Apples',
      'Whole Milk',
      'Brown Bread',
      'Green Tea',
      'Honey',
      'Olive Oil',
      'Quinoa',
      'Almonds',
      'Bananas'
    ];

    return allSuggestions
      .filter(item => item.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 8);
  }, [trendingSearches, recentSearches]);

  useEffect(() => {
    if (query.trim()) {
      const newSuggestions = getSuggestions(query);
      setSuggestions(newSuggestions);
      setIsOpen(true);
    } else {
      setSuggestions([]);
      setIsOpen(false);
    }
  }, [query, getSuggestions]);

  return (
    <div className="relative flex-1 max-w-2xl" ref={searchRef}>
      <form onSubmit={handleSubmit} className="relative">
        <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          className="w-full pl-12 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-full focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={clearSearch}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <FaTimes className="text-sm" />
          </button>
        )}
      </form>

      {/* Search Suggestions Dropdown */}
      {isOpen && (
        <div 
          ref={suggestionsRef}
          className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-96 overflow-y-auto"
        >
          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <div className="p-4 border-b border-gray-100">
              <div className="flex items-center space-x-2 text-sm text-gray-500 mb-3">
                <FaHistory className="text-gray-400" />
                <span>Recent Searches</span>
              </div>
              <div className="space-y-2">
                {recentSearches.map((search, index) => (
                  <div key={index} className="flex items-center justify-between group">
                    <button
                      onClick={() => handleSearch(search)}
                      className="flex-1 text-left text-gray-700 hover:text-primary-600 transition-colors py-1 px-2 rounded hover:bg-gray-50"
                    >
                      {search}
                    </button>
                    <button
                      onClick={() => removeRecentSearch(search)}
                      className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-all duration-200 p-1"
                    >
                      <FaTimes className="text-xs" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Trending Searches */}
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center space-x-2 text-sm text-gray-500 mb-3">
              <FaChartLine className="text-gray-400" />
              <span>Trending</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {trendingSearches.map((search, index) => (
                <button
                  key={index}
                  onClick={() => handleSearch(search)}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-primary-100 hover:text-primary-600 transition-colors"
                >
                  {search}
                </button>
              ))}
            </div>
          </div>

          {/* Search Suggestions */}
          {suggestions.length > 0 && (
            <div className="p-4">
              <div className="text-sm text-gray-500 mb-3">Suggestions</div>
              <div className="space-y-1">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSearch(suggestion)}
                    className="w-full text-left text-gray-700 hover:text-primary-600 hover:bg-gray-50 transition-colors py-2 px-3 rounded"
                  >
                    <FaSearch className="inline mr-3 text-gray-400 text-xs" />
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* No Results */}
          {query.trim() && suggestions.length === 0 && (
            <div className="p-4 text-center text-gray-500">
              <p>No suggestions found for "{query}"</p>
              <button
                onClick={() => handleSearch(query)}
                className="mt-2 text-primary-600 hover:text-primary-700 font-medium"
              >
                Search anyway
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchSuggestions; 