import React, { useState, useEffect } from "react";
import { FaSearch, FaTh, FaList, FaSort } from "react-icons/fa";
import ProductCard from "../components/ProductCard";

export default function ProductListScreen() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("popularity");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    // Set loading briefly to show loading state
    setLoading(true);
    
    // Simulate API delay and then show products
    setTimeout(() => {
      const mockProducts = [
        {
          id: 1,
          name: "Fresh Red Tomatoes",
          price: 80,
          mrp: 120,
          image: "/images/fresh-red-tomatoes.jpg",
          size: "1kg",
          rating: 4.5,
          badge: "Popular"
        },
        {
          id: 2,
          name: "Organic Green Apples",
          price: 150,
          mrp: 200,
          image: "/images/fresh-apples-leaves-board-dark-surface.jpg",
          size: "1kg",
          rating: 4.3,
          badge: "Organic"
        },
        {
          id: 3,
          name: "Fresh Strawberries",
          price: 120,
          mrp: 180,
          image: "/images/strawberry-berry-levitating-white-background.jpg",
          size: "250g",
          rating: 4.8,
          badge: "Trending"
        },
        {
          id: 4,
          name: "Sweet Red Onions",
          price: 60,
          mrp: 80,
          image: "/images/red-onion-whole-isolated-white.jpg",
          size: "1kg",
          rating: 4.5,
          badge: "Best Seller"
        },
        {
          id: 5,
          name: "Fresh Green Spinach",
          price: 40,
          mrp: 60,
          image: "/images/elianna-friedman-4jpNPu7IW8k-unsplash.jpg",
          size: "250g",
          rating: 4.7,
          badge: "Organic"
        },
        {
          id: 6,
          name: "Organic Sweet Potatoes",
          price: 70,
          mrp: 100,
          image: "/images/sweet-potatoes-with-growing-plants.jpg",
          size: "500g",
          rating: 4.4,
          badge: "Fresh"
        },
        {
          id: 7,
          name: "Fresh Green Broccoli",
          price: 90,
          mrp: 130,
          image: "/images/fresh-apples-leaves-board-dark-surface.jpg",
          size: "500g",
          rating: 4.6,
          badge: "Healthy"
        },
        {
          id: 8,
          name: "Organic Bell Peppers",
          price: 110,
          mrp: 150,
          image: "/images/fresh-red-tomatoes.jpg",
          size: "500g",
          rating: 4.3,
          badge: "Organic"
        },
        {
          id: 9,
          name: "Fresh Cucumber",
          price: 45,
          mrp: 65,
          image: "/images/strawberry-berry-levitating-white-background.jpg",
          size: "500g",
          rating: 4.2,
          badge: "Fresh"
        },
        {
          id: 10,
          name: "Organic Carrots",
          price: 55,
          mrp: 75,
          image: "/images/red-onion-whole-isolated-white.jpg",
          size: "1kg",
          rating: 4.4,
          badge: "Organic"
        },
        {
          id: 11,
          name: "Fresh Green Beans",
          price: 85,
          mrp: 120,
          image: "/images/elianna-friedman-4jpNPu7IW8k-unsplash.jpg",
          size: "500g",
          rating: 4.5,
          badge: "Fresh"
        },
        {
          id: 12,
          name: "Organic Cauliflower",
          price: 75,
          mrp: 110,
          image: "/images/sweet-potatoes-with-growing-plants.jpg",
          size: "1kg",
          rating: 4.1,
          badge: "Organic"
        }
      ];
      
      setProducts(mockProducts);
      setLoading(false);
      console.log('Products loaded:', mockProducts.length);
    }, 1000); // 1 second delay to show loading state
  }, []);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return (b.rating || 0) - (a.rating || 0);
      default:
        return 0;
    }
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-green-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading fresh products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-green-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Enhanced Header */}
        <div className="text-center mb-12">
          <div className="inline-block bg-green-100 text-green-700 px-6 py-3 rounded-full text-sm font-semibold mb-4">
            🛒 Fresh Products Collection
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">All Products</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our amazing collection of fresh, organic products delivered straight from farm to your table
          </p>
        </div>

        {/* Enhanced Search and Filters */}
        <div className="bg-white rounded-2xl shadow-soft p-8 mb-8 border border-gray-100">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Enhanced Search Bar */}
            <div className="flex-1 max-w-lg">
              <div className="relative">
                <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
                <input
                  type="text"
                  placeholder="Search for fresh products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-6 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-green-100 focus:border-green-500 transition-all duration-300 text-lg"
                />
              </div>
            </div>

            {/* Enhanced Sort Dropdown */}
            <div className="flex items-center space-x-3">
              <FaSort className="text-gray-400 text-lg" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border-2 border-gray-200 rounded-xl px-4 py-3 focus:ring-4 focus:ring-green-100 focus:border-green-500 transition-all duration-300 text-lg min-w-[200px]"
              >
                <option value="popularity">Sort by Popularity</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Sort by Rating</option>
              </select>
            </div>

            {/* Enhanced View Mode Toggle */}
            <div className="flex items-center space-x-1 bg-gray-100 rounded-xl p-1">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-3 rounded-lg transition-all duration-300 ${
                  viewMode === "grid"
                    ? "bg-white text-green-600 shadow-md transform scale-105"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-200"
                }`}
              >
                <FaTh className="text-xl" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-3 rounded-lg transition-all duration-200 ${
                  viewMode === "list"
                    ? "bg-white text-green-600 shadow-md transform scale-105"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-200"
                }`}
              >
                <FaList className="text-xl" />
              </button>
            </div>
          </div>
        </div>

        {/* Enhanced Results Count */}
        <div className="bg-white rounded-xl p-4 mb-8 shadow-soft border border-gray-100">
          <div className="flex items-center justify-between">
            <p className="text-lg text-gray-700 font-medium">
              Showing <span className="text-green-600 font-bold">{sortedProducts.length}</span> of <span className="text-green-600 font-bold">{products.length}</span> fresh products
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <span>🎯</span>
              <span>Fresh & Organic</span>
            </div>
          </div>
        </div>

        {/* Enhanced Products Grid */}
        <div className={`${
          viewMode === "grid" 
            ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8"
            : "space-y-6"
        }`}>
          {sortedProducts.map((product) => (
            <div key={product.id} className="transform hover:scale-105 transition-all duration-300">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {/* Enhanced Empty State */}
        {sortedProducts.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl shadow-soft border border-gray-100">
            <div className="text-8xl mb-6">🔍</div>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">No products found</h3>
            <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto">
              We couldn't find any products matching your search. Try adjusting your search terms or browse our full collection.
            </p>
            <button
              onClick={() => setSearchQuery('')}
              className="bg-green-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-green-700 transition-all duration-300 hover-lift shadow-lg hover:shadow-xl"
            >
              View All Products
            </button>
          </div>
        )}
      </div>
    </div>
  );
} 