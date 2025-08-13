import React from 'react';
import { Link } from 'react-router-dom';
import { FaFire, FaClock, FaArrowRight, FaStar, FaTruck, FaLeaf } from 'react-icons/fa';
import ProductCard from './ProductCard';

const DealsSection = () => {
  // Mock data for flash deals
  const flashDeals = [
    {
      id: 'deal1',
      name: 'Fresh Organic Strawberries',
      price: 120,
      mrp: 180,
      image: '/images/strawberry-berry-levitating-white-background.jpg',
      size: '250g',
      rating: 4.8,
      timeLeft: '2:45:30',
      sold: 85,
      total: 100
    },
    {
      id: 'deal2',
      name: 'Sweet Red Onions',
      price: 60,
      mrp: 80,
      image: '/images/red-onion-whole-isolated-white.jpg',
      size: '1kg',
      rating: 4.5,
      timeLeft: '1:30:15',
      sold: 120,
      total: 150
    },
    {
      id: 'deal3',
      name: 'Fresh Green Spinach',
      price: 40,
      mrp: 60,
      image: '/images/elianna-friedman-4jpNPu7IW8k-unsplash.jpg',
      size: '250g',
      rating: 4.7,
      timeLeft: '3:15:45',
      sold: 65,
      total: 80
    }
  ];

  // Mock data for deal of the day
  const dealOfTheDay = {
    id: 'dotd1',
    name: 'Premium Organic Mixed Fruits Basket',
    price: 299,
    mrp: 499,
    image: '/images/fresh-apples-leaves-board-dark-surface.jpg',
    size: '2kg',
    rating: 4.9,
    timeLeft: '8:45:30',
    description: 'A perfect mix of seasonal organic fruits including apples, oranges, bananas, and more!',
    features: ['100% Organic', 'Fresh from Farm', 'No Preservatives', 'Rich in Vitamins']
  };

  return (
    <div className="space-y-12">
      {/* Flash Deals */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="bg-red-500 text-white p-2 rounded-full">
              <FaFire className="text-xl" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">Flash Deals</h3>
              <p className="text-gray-600">Limited time offers - Don't miss out!</p>
            </div>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-semibold transition-colors"
          >
            <span>View All Deals</span>
            <FaArrowRight className="text-sm" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {flashDeals.map((deal) => (
            <div key={deal.id} className="bg-white rounded-2xl shadow-soft p-6 border border-red-100 hover:shadow-medium transition-all duration-200 hover-lift">
              {/* Deal Badge */}
              <div className="flex items-center justify-between mb-4">
                <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center space-x-2">
                  <FaFire className="text-xs" />
                  <span>FLASH DEAL</span>
                </div>
                <div className="text-red-500 text-sm font-medium">
                  {Math.round(((deal.mrp - deal.price) / deal.mrp) * 100)}% OFF
                </div>
              </div>

              {/* Product Image */}
              <div className="relative mb-4">
                <img
                  src={deal.image}
                  alt={deal.name}
                  className="w-full h-48 object-cover rounded-xl"
                />
                <div className="absolute top-2 left-2 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium">
                  <FaClock className="inline mr-1" />
                  {deal.timeLeft}
                </div>
              </div>

              {/* Product Info */}
              <div className="mb-4">
                <h4 className="font-semibold text-gray-900 mb-2">{deal.name}</h4>
                <p className="text-sm text-gray-500 mb-3">{deal.size}</p>
                
                {/* Rating */}
                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={`text-sm ${
                          i < Math.floor(deal.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-500 ml-2">({deal.rating})</span>
                </div>

                {/* Price */}
                <div className="flex items-center space-x-3 mb-4">
                  <span className="text-2xl font-bold text-gray-900">₹{deal.price}</span>
                  <span className="text-lg text-gray-500 line-through">₹{deal.mrp}</span>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Sold: {deal.sold}/{deal.total}</span>
                    <span>{Math.round((deal.sold / deal.total) * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-red-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(deal.sold / deal.total) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button className="w-full bg-red-500 text-white py-3 px-4 rounded-xl font-semibold hover:bg-red-600 transition-colors hover-lift">
                Add to Cart - ₹{deal.price}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Deal of the Day */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl p-8 text-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Content */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-white/20 p-3 rounded-full">
                <FaFire className="text-2xl" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">Deal of the Day</h3>
                <p className="text-orange-100">Limited time offer!</p>
              </div>
            </div>

            <h2 className="text-3xl font-bold mb-4">{dealOfTheDay.name}</h2>
            <p className="text-orange-100 mb-6 leading-relaxed">{dealOfTheDay.description}</p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {dealOfTheDay.features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <FaLeaf className="text-green-300 text-sm" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>

            {/* Price */}
            <div className="flex items-center space-x-4 mb-6">
              <span className="text-4xl font-bold">₹{dealOfTheDay.price}</span>
              <span className="text-2xl text-orange-200 line-through">₹{dealOfTheDay.mrp}</span>
              <div className="bg-white/20 px-3 py-1 rounded-full text-sm font-bold">
                {Math.round(((dealOfTheDay.mrp - dealOfTheDay.price) / dealOfTheDay.mrp) * 100)}% OFF
              </div>
            </div>

            {/* Timer */}
            <div className="mb-6">
              <p className="text-orange-100 mb-3">Offer ends in:</p>
              <div className="flex space-x-3">
                <div className="bg-white/20 px-4 py-2 rounded-lg text-center">
                  <div className="text-2xl font-bold">08</div>
                  <div className="text-xs text-orange-100">Hours</div>
                </div>
                <div className="bg-white/20 px-4 py-2 rounded-lg text-center">
                  <div className="text-2xl font-bold">45</div>
                  <div className="text-xs text-orange-100">Minutes</div>
                </div>
                <div className="bg-white/20 px-4 py-2 rounded-lg text-center">
                  <div className="text-2xl font-bold">30</div>
                  <div className="text-xs text-orange-100">Seconds</div>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <button className="bg-white text-orange-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors hover-lift">
              Grab This Deal Now!
            </button>
          </div>

          {/* Image */}
          <div className="text-center">
            <div className="relative inline-block">
              <img
                src={dealOfTheDay.image}
                alt={dealOfTheDay.name}
                className="w-80 h-80 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute -top-4 -right-4 bg-white text-orange-600 px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                <FaTruck className="inline mr-2" />
                FREE Delivery
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Special Offers */}
      <div>
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Special Offers</h3>
          <p className="text-gray-600">Exclusive deals for our valued customers</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-6 text-white">
            <div className="flex items-center space-x-4">
              <div className="bg-white/20 p-3 rounded-full">
                <FaLeaf className="text-2xl" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">First Order Discount</h4>
                <p className="text-green-100 mb-3">Get 20% off on your first order above ₹200</p>
                <button className="bg-white text-green-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  Shop Now
                </button>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-6 text-white">
            <div className="flex items-center space-x-4">
              <div className="bg-white/20 p-3 rounded-full">
                <FaTruck className="text-2xl" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Free Delivery</h4>
                <p className="text-blue-100 mb-3">Free delivery on orders above ₹499</p>
                <button className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DealsSection; 