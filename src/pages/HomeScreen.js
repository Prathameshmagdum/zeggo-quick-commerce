import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaLeaf, FaTruck, FaShieldAlt, FaStar, FaClock, FaFire, FaHeart, FaShoppingCart, FaPlay } from 'react-icons/fa';
import ImageSlider from '../components/ImageSlider';
import CategorySection from '../components/CategorySection';
import DealsSection from '../components/DealsSection';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { ProductCardSkeleton } from '../components/Skeletons';

export default function HomeScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [trendingProducts, setTrendingProducts] = useState([]);

  // Mock trending products data
  const mockTrendingProducts = [
    {
      id: 'trend1',
      name: 'Fresh Organic Strawberries',
      price: 120,
      mrp: 180,
      image: '/images/strawberry-berry-levitating-white-background.jpg',
      size: '250g',
      rating: 4.8,
      badge: 'Trending'
    },
    {
      id: 'trend2',
      name: 'Sweet Red Onions',
      price: 60,
      mrp: 80,
      image: '/images/red-onion-whole-isolated-white.jpg',
      size: '1kg',
      rating: 4.5,
      badge: 'Best Seller'
    },
    {
      id: 'trend3',
      name: 'Fresh Green Spinach',
      price: 40,
      mrp: 60,
      image: '/images/elianna-friedman-4jpNPu7IW8k-unsplash.jpg',
      size: '250g',
      rating: 4.7,
      badge: 'Organic'
    },
    {
      id: 'trend4',
      name: 'Organic Sweet Potatoes',
      price: 70,
      mrp: 100,
      image: '/images/sweet-potatoes-with-growing-plants.jpg',
      size: '500g',
      rating: 4.4,
      badge: 'Fresh'
    },
    {
      id: 'trend5',
      name: 'Fresh Red Tomatoes',
      price: 80,
      mrp: 120,
      image: '/images/fresh-red-tomatoes.jpg',
      size: '500g',
      rating: 4.6,
      badge: 'Popular'
    },
    {
      id: 'trend6',
      name: 'Organic Green Apples',
      price: 150,
      mrp: 200,
      image: '/images/fresh-apples-leaves-board-dark-surface.jpg',
      size: '1kg',
      rating: 4.9,
      badge: 'Premium'
    }
  ];

  useEffect(() => {
    // Simulate API call
    const loadData = async () => {
      setIsLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        setTrendingProducts(mockTrendingProducts);
      } catch (error) {
        console.error('Failed to load trending products:', error);
        setTrendingProducts(mockTrendingProducts); // Fallback to mock data
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-green-50">
      {/* Hero Section with Image Slider */}
      <section className="relative overflow-hidden">
        <ImageSlider />
        
        {/* Hero Content Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent flex items-center">
          <div className="max-w-7xl mx-auto px-4 w-full">
            <div className="max-w-3xl text-white">
              <div className="mb-6">
                <span className="inline-block bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  🚀 Fastest Delivery in 15 Minutes
                </span>
              </div>
              
              <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
                <span className="text-white">Fresh Groceries</span>
                <span className="block text-green-400">Delivered Fast</span>
              </h1>
              
              <p className="text-xl mb-8 text-gray-200 leading-relaxed max-w-2xl">
                Get fresh, organic groceries delivered to your doorstep in minutes. 
                Quality guaranteed, freshness assured. Handpicked for your family.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link
                  to="/products"
                  className="bg-green-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-600 transition-all duration-300 hover-lift shadow-lg hover:shadow-xl inline-flex items-center justify-center group"
                >
                  <span>Shop Now</span>
                  <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <button className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/30 transition-all duration-300 border border-white/30 hover-lift">
                  Explore Categories
                </button>
                <button className="bg-transparent text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all duration-300 border border-white/30 hover-lift">
                  Learn More
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center space-x-6 text-sm text-gray-300">
                <div className="flex items-center space-x-2">
                  <FaShieldAlt className="text-green-400" />
                  <span>100% Fresh Guarantee</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaTruck className="text-green-400" />
                  <span>15 Min Delivery</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaLeaf className="text-green-400" />
                  <span>Organic Products</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 right-20 hidden lg:block">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
            <div className="text-center text-white">
              <div className="text-2xl font-bold">15</div>
              <div className="text-sm">Minutes</div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-20 left-20 hidden lg:block">
          <div className="bg-green-500/90 rounded-2xl p-4 text-white shadow-lg">
            <div className="text-center">
              <div className="text-2xl font-bold">500+</div>
              <div className="text-sm">Fresh Items</div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats with Better Design */}
      <section className="py-16 bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-r from-green-50 to-blue-50"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Customers Love Zeggo</h2>
            <p className="text-lg text-gray-600">Join thousands of happy customers who trust us for their daily groceries</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <FaHeart className="text-white text-2xl" />
              </div>
              <div className="text-4xl font-bold text-green-600 mb-2 group-hover:text-green-700 transition-colors">10K+</div>
              <div className="text-gray-700 font-medium">Happy Customers</div>
            </div>
            
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <FaLeaf className="text-white text-2xl" />
              </div>
              <div className="text-4xl font-bold text-blue-600 mb-2 group-hover:text-blue-700 transition-colors">500+</div>
              <div className="text-gray-700 font-medium">Fresh Products</div>
            </div>
            
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <FaTruck className="text-white text-2xl" />
              </div>
              <div className="text-4xl font-bold text-orange-600 mb-2 group-hover:text-orange-700 transition-colors">15min</div>
              <div className="text-gray-700 font-medium">Fast Delivery</div>
            </div>
            
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <FaShieldAlt className="text-white text-2xl" />
              </div>
              <div className="text-4xl font-bold text-purple-600 mb-2 group-hover:text-purple-700 transition-colors">100%</div>
              <div className="text-gray-700 font-medium">Quality Assured</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section with Better Design */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-block bg-green-100 text-green-700 px-6 py-2 rounded-full text-sm font-semibold mb-4">
              🛒 Shop Smart
            </div>
            <h2 className="text-5xl font-bold text-gray-900 mb-6">Shop by Category</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Explore our wide range of fresh groceries organized by categories for easy shopping. 
              From farm-fresh vegetables to organic fruits, we've got everything you need.
            </p>
          </div>
          
          <CategorySection />
          
          <div className="text-center mt-12">
            <Link
              to="/category"
              className="inline-flex items-center space-x-3 bg-gradient-to-r from-green-500 to-green-600 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:from-green-600 hover:to-green-700 transition-all duration-300 hover-lift shadow-lg hover:shadow-xl"
            >
              <span>View All Categories</span>
              <FaArrowRight className="text-xl" />
            </Link>
          </div>
        </div>
      </section>

      {/* Trending Products with Better Design */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <div className="inline-block bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-semibold mb-3">
                🔥 Trending Now
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-3">Trending Products</h2>
              <p className="text-xl text-gray-600">Most popular items our customers love and trust</p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center space-x-2 text-green-600 hover:text-green-700 font-semibold transition-colors group"
            >
              <span>View All</span>
              <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {[...Array(6)].map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {trendingProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Deals Section with Better Design */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-block bg-red-100 text-red-700 px-6 py-2 rounded-full text-sm font-semibold mb-4">
              ⚡ Limited Time Offers
            </div>
            <h2 className="text-5xl font-bold text-gray-900 mb-6">Amazing Deals</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Don't miss out on these incredible offers and flash deals. 
              Save big on fresh groceries and premium products.
            </p>
          </div>
          <DealsSection />
        </div>
      </section>

      {/* Why Choose Zeggo with Better Design */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-700 px-6 py-2 rounded-full text-sm font-semibold mb-4">
              🌟 Why Choose Us
            </div>
            <h2 className="text-5xl font-bold text-gray-900 mb-6">Why Choose Zeggo?</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              We're committed to providing the best grocery shopping experience with quality, speed, and convenience. 
              Your satisfaction is our top priority.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-8 rounded-3xl hover:shadow-2xl transition-all duration-300 hover-lift bg-gradient-to-br from-green-50 to-green-100 border border-green-200">
              <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <FaLeaf className="text-white text-3xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">100% Organic</h3>
              <p className="text-gray-600 leading-relaxed">
                All our products are certified organic and sourced from trusted farmers. 
                No harmful pesticides or chemicals.
              </p>
            </div>
            
            <div className="text-center p-8 rounded-3xl hover:shadow-2xl transition-all duration-300 hover-lift bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <FaTruck className="text-white text-3xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Lightning Fast</h3>
              <p className="text-gray-600 leading-relaxed">
                Get your groceries delivered in 15 minutes with our express delivery service. 
                Never wait for hours again!
              </p>
            </div>
            
            <div className="text-center p-8 rounded-3xl hover:shadow-2xl transition-all duration-300 hover-lift bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <FaShieldAlt className="text-white text-3xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Quality First</h3>
              <p className="text-gray-600 leading-relaxed">
                Every product is quality-checked before delivery to ensure freshness. 
                Your health and satisfaction matter most.
              </p>
            </div>
            
            <div className="text-center p-8 rounded-3xl hover:shadow-2xl transition-all duration-300 hover-lift bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-200">
              <div className="w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <FaStar className="text-white text-3xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Best Prices</h3>
              <p className="text-gray-600 leading-relaxed">
                Competitive prices with regular discounts and deals for our customers. 
                Quality doesn't have to be expensive.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* App Download Section with Better Design */}
      <section className="py-20 bg-gradient-to-br from-green-600 via-green-700 to-green-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="text-white">
              <div className="inline-block bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full text-sm font-semibold mb-6">
                📱 Download Our App
              </div>
              <h2 className="text-5xl font-bold mb-6">Get the Zeggo App</h2>
              <p className="text-xl text-green-100 mb-8 leading-relaxed">
                Download our mobile app for an even better shopping experience. 
                Get exclusive app-only deals, faster checkout, and real-time order tracking.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button className="bg-white text-green-700 px-8 py-4 rounded-2xl font-bold hover:bg-gray-100 transition-colors hover-lift shadow-lg flex items-center justify-center space-x-3">
                  <FaPlay className="text-xl" />
                  <span>Download on App Store</span>
                </button>
                <button className="bg-white text-green-700 px-8 py-4 rounded-2xl font-bold hover:bg-gray-100 transition-colors hover-lift shadow-lg flex items-center justify-center space-x-3">
                  <FaPlay className="text-xl" />
                  <span>Get it on Google Play</span>
                </button>
              </div>

              {/* App Features */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-3 text-green-100">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <FaStar className="text-white text-sm" />
                  </div>
                  <span className="text-sm">Exclusive Deals</span>
                </div>
                <div className="flex items-center space-x-3 text-green-100">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <FaTruck className="text-white text-sm" />
                  </div>
                  <span className="text-sm">Real-time Tracking</span>
                </div>
                <div className="flex items-center space-x-3 text-green-100">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <FaShieldAlt className="text-white text-sm" />
                  </div>
                  <span className="text-sm">Secure Payments</span>
                </div>
                <div className="flex items-center space-x-3 text-green-100">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <FaHeart className="text-white text-sm" />
                  </div>
                  <span className="text-sm">Personalized Experience</span>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="relative inline-block">
                <div className="text-9xl mb-6">📱</div>
                <div className="absolute -top-4 -right-4 bg-white text-green-600 px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                  NEW
                </div>
              </div>
              <p className="text-green-100 text-lg">Scan QR code to download</p>
            </div>
          </div>
        </div>
        </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
