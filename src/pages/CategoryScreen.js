import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaSearch, FaFilter, FaThLarge, FaList, FaStar, FaHeart, FaShoppingCart, FaLeaf, FaTruck, FaShieldAlt } from 'react-icons/fa';
import ProductCard from '../components/ProductCard';
import { ProductCardSkeleton } from '../components/Skeletons';

export default function CategoryScreen() {
  const [viewMode, setViewMode] = useState('grid');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [products, setProducts] = useState([]);

  // Mock categories data
const categories = [
    { id: 'all', name: 'All Categories', icon: '🛒', count: '500+', color: 'from-blue-500 to-blue-600' },
    { id: 'vegetables', name: 'Fresh Vegetables', icon: '🥬', count: '150+', color: 'from-green-500 to-green-600' },
    { id: 'fruits', name: 'Fresh Fruits', icon: '🍎', count: '120+', color: 'from-orange-500 to-orange-600' },
    { id: 'organic', name: 'Organic Products', icon: '🌱', count: '80+', color: 'from-emerald-500 to-emerald-600' },
    { id: 'bakery', name: 'Bakery & Breads', icon: '🥖', count: '45+', color: 'from-amber-500 to-amber-600' },
    { id: 'meat', name: 'Meat & Poultry', icon: '🍗', count: '60+', color: 'from-red-500 to-red-600' },
    { id: 'fish', name: 'Fish & Seafood', icon: '🐟', count: '35+', color: 'from-blue-500 to-blue-600' },
    { id: 'dairy', name: 'Dairy & Eggs', icon: '🥛', count: '70+', color: 'from-purple-500 to-purple-600' },
    { id: 'beverages', name: 'Beverages', icon: '🥤', count: '40+', color: 'from-cyan-500 to-cyan-600' },
    { id: 'snacks', name: 'Snacks', icon: '🍿', count: '55+', color: 'from-pink-500 to-pink-600' }
  ];

  // Mock products data
  const mockProducts = [
    {
      id: 'prod1',
      name: 'Fresh Organic Tomatoes',
      price: 80,
      mrp: 120,
      image: '/images/fresh-red-tomatoes.jpg',
      size: '500g',
      rating: 4.8,
      category: 'vegetables',
      badge: 'Organic'
    },
    {
      id: 'prod2',
      name: 'Sweet Red Onions',
      price: 60,
      mrp: 80,
      image: '/images/red-onion-whole-isolated-white.jpg',
      size: '1kg',
      rating: 4.5,
      category: 'vegetables',
      badge: 'Fresh'
    },
    {
      id: 'prod3',
      name: 'Fresh Green Spinach',
      price: 40,
      mrp: 60,
      image: '/images/elianna-friedman-4jpNPu7IW8k-unsplash.jpg',
      size: '250g',
      rating: 4.7,
      category: 'vegetables',
      badge: 'Organic'
    },
    {
      id: 'prod4',
      name: 'Organic Sweet Potatoes',
      price: 70,
      mrp: 100,
      image: '/images/sweet-potatoes-with-growing-plants.jpg',
      size: '500g',
      rating: 4.4,
      category: 'vegetables',
      badge: 'Fresh'
    },
    {
      id: 'prod5',
      name: 'Fresh Organic Strawberries',
      price: 120,
      mrp: 180,
      image: '/images/strawberry-berry-levitating-white-background.jpg',
      size: '250g',
      rating: 4.8,
      category: 'fruits',
      badge: 'Premium'
    },
    {
      id: 'prod6',
      name: 'Organic Green Apples',
      price: 150,
      mrp: 200,
      image: '/images/fresh-apples-leaves-board-dark-surface.jpg',
      size: '1kg',
      rating: 4.9,
      category: 'fruits',
      badge: 'Organic'
    },
    {
      id: 'prod7',
      name: 'Fresh Whole Milk',
      price: 65,
      mrp: 85,
      image: '/images/engin-akyurt-jPVcZsxRGJo-unsplash.jpg',
      size: '1L',
      rating: 4.6,
      category: 'dairy',
      badge: 'Fresh'
    },
    {
      id: 'prod8',
      name: 'Organic Brown Bread',
      price: 45,
      mrp: 65,
      image: '/images/thought-catalog-EMX1eJ1BcgU-unsplash.jpg',
      size: '400g',
      rating: 4.3,
      category: 'bakery',
      badge: 'Organic'
    }
  ];

  useEffect(() => {
    // Simulate API call
    const loadProducts = async () => {
      setIsLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        const filteredProducts = selectedCategory === 'all' 
          ? mockProducts 
          : mockProducts.filter(p => p.category === selectedCategory);
        setProducts(filteredProducts);
      } catch (error) {
        console.error('Failed to load products:', error);
        setProducts(mockProducts);
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, [selectedCategory]);

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-green-50">
      {/* Header */}
      <div className="bg-white shadow-soft border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link to="/" className="text-green-600 hover:text-green-700 transition-colors">
                <FaArrowLeft className="text-xl" />
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">All Categories</h1>
                <p className="text-gray-600">Explore our complete product catalog</p>
              </div>
            </div>
            
            {/* Search Bar */}
            <div className="flex-1 max-w-md mx-8">
              <div className="relative">
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 outline-none"
                />
              </div>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center space-x-2 bg-gray-100 rounded-xl p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  viewMode === 'grid' 
                    ? 'bg-white text-green-600 shadow-sm' 
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <FaThLarge className="text-lg" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  viewMode === 'list' 
                    ? 'bg-white text-green-600 shadow-sm' 
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <FaList className="text-lg" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Categories Navigation */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Browse by Category</h2>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategoryChange(category.id)}
                className={`flex-shrink-0 flex items-center space-x-3 px-6 py-4 rounded-2xl transition-all duration-300 hover-lift ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r ' + category.color + ' text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:shadow-medium border border-gray-200'
                }`}
              >
                <span className="text-2xl">{category.icon}</span>
                <div className="text-left">
                  <div className="font-semibold">{category.name}</div>
                  <div className={`text-sm ${
                    selectedCategory === category.id ? 'text-white/80' : 'text-gray-500'
                  }`}>
                    {category.count}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Filters and Results */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg border border-gray-200 hover:border-green-300 transition-colors">
              <FaFilter className="text-gray-600" />
              <span className="text-gray-700">Filters</span>
            </button>
            <span className="text-gray-600">
              {products.length} products found
            </span>
          </div>

          {/* Sort Options */}
          <select className="bg-white border border-gray-200 rounded-lg px-4 py-2 text-gray-700 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200">
            <option>Sort by: Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Rating: High to Low</option>
            <option>Newest First</option>
          </select>
        </div>

        {/* Products Grid/List */}
        {isLoading ? (
          <div className={viewMode === 'grid' 
            ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
            : "space-y-4"
          }>
            {[...Array(8)].map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className={viewMode === 'grid' 
            ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
            : "space-y-4"
          }>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && products.length === 0 && (
          <div className="text-center py-16">
            <div className="text-8xl mb-6">🛒</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">No products found</h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              We couldn't find any products in this category. Try selecting a different category or search for something else.
            </p>
            <button
              onClick={() => setSelectedCategory('all')}
              className="bg-green-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors hover-lift"
            >
              View All Products
            </button>
          </div>
        )}

        {/* Load More Button */}
        {products.length > 0 && (
          <div className="text-center mt-12">
            <button className="bg-white text-green-600 px-8 py-4 rounded-xl font-semibold hover:bg-green-50 transition-colors hover-lift border-2 border-green-200 hover:border-green-300">
              Load More Products
            </button>
          </div>
        )}
      </div>

      {/* Features Section */}
      <div className="bg-white py-16 mt-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Shop with Zeggo?</h2>
            <p className="text-lg text-gray-600">We're committed to providing the best shopping experience</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaLeaf className="text-2xl text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">100% Fresh</h3>
              <p className="text-gray-600">All products are carefully selected and delivered fresh to your doorstep</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaTruck className="text-2xl text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Fast Delivery</h3>
              <p className="text-gray-600">Get your groceries delivered in 15 minutes with our express service</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaShieldAlt className="text-2xl text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Quality Assured</h3>
              <p className="text-gray-600">Every product is quality-checked before delivery to ensure freshness</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
