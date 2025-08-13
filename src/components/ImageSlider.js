import React, { useState, useCallback, useMemo } from 'react';
import { FaChevronLeft, FaChevronRight, FaPlay, FaStar, FaTruck, FaLeaf } from 'react-icons/fa';

const ImageSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Enhanced slider content with better images and messaging
  const slides = useMemo(() => [
    {
      id: 1,
      image: '/images/fresh-red-tomatoes.jpg',
      title: 'Fresh Organic Tomatoes',
      subtitle: 'Farm to Table in 15 Minutes',
      description: 'Get the freshest organic tomatoes delivered to your doorstep. Perfect for salads, cooking, and healthy eating.',
      badge: '🚀 Fastest Delivery',
      features: ['100% Organic', 'Farm Fresh', 'No Pesticides'],
      cta: 'Shop Now',
      price: '₹80',
      originalPrice: '₹120'
    },
    {
      id: 2,
      image: '/images/fresh-apples-leaves-board-dark-surface.jpg',
      title: 'Premium Organic Apples',
      subtitle: 'Nature\'s Perfect Fruit',
      description: 'Sweet, crisp organic apples packed with nutrients. Perfect for healthy snacking and delicious recipes.',
      badge: '🍎 Premium Quality',
      features: ['Premium Grade', 'Sweet & Crisp', 'Rich in Fiber'],
      cta: 'Explore Fruits',
      price: '₹150',
      originalPrice: '₹200'
    },
    {
      id: 3,
      image: '/images/strawberry-berry-levitating-white-background.jpg',
      title: 'Fresh Strawberries',
      subtitle: 'Sweet & Juicy Delights',
      description: 'Handpicked fresh strawberries bursting with natural sweetness. Perfect for desserts and healthy treats.',
      badge: '⭐ Customer Favorite',
      features: ['Handpicked', 'Sweet & Juicy', 'Rich in Antioxidants'],
      cta: 'Get Fresh',
      price: '₹120',
      originalPrice: '₹180'
    },
    {
      id: 4,
      image: '/images/organic-background-green-vegetarian-nutrition.jpg',
      title: 'Organic Green Vegetables',
      subtitle: 'Power of Nature',
      description: 'Nutrient-rich organic vegetables for a healthy lifestyle. Fresh from farm to your table.',
      badge: '🌱 100% Organic',
      features: ['Nutrient Rich', 'Farm Fresh', 'Healthy Living'],
      cta: 'Shop Vegetables',
      price: '₹60',
      originalPrice: '₹90'
    }
  ], []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const goToSlide = useCallback((index) => {
    setCurrentSlide(index);
  }, []);

  // Auto-advance slides
  React.useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(timer);
  }, [nextSlide]);

  const currentSlideData = slides[currentSlide];

  return (
    <div className="relative h-[600px] md:h-[700px] overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={currentSlideData.image}
          alt={currentSlideData.title}
          className="w-full h-full object-cover opacity-40"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
      </div>

      {/* Slide Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content - Left Side */}
            <div className="text-white space-y-6 max-w-xl">
              {/* Badge */}
              <div className="inline-flex items-center space-x-2 bg-green-500/90 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold border border-green-400/30 mb-6">
                <span>{currentSlideData.badge}</span>
              </div>

              {/* Title */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
                {currentSlideData.title}
              </h1>

              {/* Subtitle */}
              <h2 className="text-xl md:text-2xl lg:text-3xl text-green-400 font-semibold mb-4">
                {currentSlideData.subtitle}
              </h2>

              {/* Description */}
              <p className="text-base md:text-lg lg:text-xl text-gray-200 leading-relaxed mb-6">
                {currentSlideData.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-3 mb-6">
                {currentSlideData.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-3 py-2 rounded-full border border-white/20">
                    <FaLeaf className="text-green-400 text-sm" />
                    <span className="text-sm font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Price and CTA */}
              <div className="flex items-center space-x-6 mb-6">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl md:text-3xl font-bold text-green-400">
                    {currentSlideData.price}
                  </span>
                  {currentSlideData.originalPrice && (
                    <span className="text-lg md:text-xl text-gray-400 line-through">
                      {currentSlideData.originalPrice}
                    </span>
                  )}
                </div>
                <button className="bg-green-500 hover:bg-green-600 text-white px-6 md:px-8 py-3 md:py-4 rounded-xl font-bold text-base md:text-lg transition-all duration-300 hover-lift shadow-lg hover:shadow-xl flex items-center space-x-2">
                  <span>{currentSlideData.cta}</span>
                  <FaPlay className="text-sm" />
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm text-gray-300">
                <div className="flex items-center space-x-2">
                  <FaTruck className="text-green-400" />
                  <span>15 Min Delivery</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaStar className="text-yellow-400" />
                  <span>4.8/5 Rating</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaLeaf className="text-green-400" />
                  <span>100% Organic</span>
                </div>
              </div>
            </div>

            {/* Visual Elements - Right Side */}
            <div className="hidden lg:block text-center">
              <div className="relative">
                {/* Main Product Image */}
                <div className="relative inline-block">
                  <img
                    src={currentSlideData.image}
                    alt={currentSlideData.title}
                    className="w-72 h-72 md:w-80 md:h-80 object-cover rounded-3xl shadow-2xl border-4 border-white/20"
                  />
                  
                  {/* Floating Elements */}
                  <div className="absolute -top-4 -right-4 bg-green-500 text-white px-3 py-1 rounded-full font-bold text-sm shadow-lg">
                    FRESH
                  </div>
                  <div className="absolute -bottom-4 -left-4 bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full font-bold text-sm shadow-lg">
                    {currentSlideData.price}
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-8 -left-8 w-12 h-12 md:w-16 md:h-16 bg-green-400/20 rounded-full animate-pulse"></div>
                <div className="absolute -bottom-8 -right-8 w-16 h-16 md:w-20 md:h-20 bg-blue-400/20 rounded-full animate-pulse delay-1000"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all duration-300 hover-lift z-20"
        aria-label="Previous slide"
      >
        <FaChevronLeft className="text-xl" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all duration-300 hover-lift z-20"
        aria-label="Next slide"
      >
        <FaChevronRight className="text-xl" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {slides.map((_, index) => (
          <button
          key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-green-500 scale-125'
                : 'bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20 z-20">
        <div
          className="h-full bg-gradient-to-r from-green-400 to-green-600 transition-all duration-1000 ease-linear"
          style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
        />
      </div>
    </div>
  );
};

export default ImageSlider;
