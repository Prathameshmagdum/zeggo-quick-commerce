

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaCaretDown, FaShoppingCart, FaUser, FaMapMarkerAlt, FaBars } from "react-icons/fa";
import { useLocationContext } from "../Context/LocationContext";
import { useCart } from "../Context/CartContext";
import SignUpModal from "./SignUpModal";
import LocationModal from "./LocationModal";
import MapConfirmModal from "./MapConfirmModal";
import SearchSuggestions from "./SearchSuggestions";

export default function Header() {
  const { selectedLocation, setSelectedLocation } = useLocationContext();
  const { cart } = useCart();
  const cartCount = cart?.length || 0;

  const [isSignUpOpen, setIsSignUpOpen] = useState(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isMapModalOpen, setIsMapModalOpen] = useState(false);
  const [tempLocation, setTempLocation] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleConfirmLocation = (locationObj) => {
    setSelectedLocation(locationObj);
    setIsMapModalOpen(false);
  };

  const handleSearch = (query) => {
    // Handle search - you can navigate to product list or implement search logic
    console.log('Searching for:', query);
    // Navigate to product list with search query
    // navigate(`/products?search=${encodeURIComponent(query)}`);
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-primary-600 text-white py-2 px-4 text-center text-sm">
        <p className="font-medium">
          🚚 Free delivery on orders above ₹499 | 🎯 Same day delivery available
        </p>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-medium sticky top-0 z-50 gpu-accelerated">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header Top Row */}
          <div className="flex items-center justify-between py-4 border-b border-gray-100">
            {/* Logo */}
            <div className="flex items-center space-x-8">
              <Link to="/" className="flex items-center space-x-2 hover-lift">
                <img 
                  src="/zeggo_logo.png" 
                  alt="Zeggo" 
                  className="h-12 w-auto"
                />
                <span className="text-2xl font-bold text-gradient">Zeggo</span>
              </Link>
              
              {/* Location Selector */}
              <div className="hidden lg:flex items-center space-x-2">
                <FaMapMarkerAlt className="text-primary-600 text-lg" />
                <div className="text-left">
                  <p className="text-xs text-gray-500">Deliver to</p>
                  <button
                    onClick={() => setIsLocationModalOpen(true)}
                    className="text-sm font-medium text-gray-900 hover:text-primary-600 transition-colors flex items-center space-x-1"
                  >
                    <span>{selectedLocation?.name || "Select Location"}</span>
                    <FaCaretDown className="text-xs" />
                  </button>
                </div>
              </div>
            </div>

            {/* Search Bar */}
            <div className="hidden lg:block">
              <SearchSuggestions 
                onSearch={handleSearch}
                placeholder="Search for fresh fruits, vegetables, dairy & more..."
              />
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-4">
              {/* User Account */}
              <button
                onClick={() => setIsSignUpOpen(true)}
                className="hidden md:flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition-colors hover-lift"
              >
                <FaUser className="text-lg" />
                <span className="font-medium">Sign In</span>
              </button>

              {/* Cart */}
              <Link 
                to="/cart" 
                className="relative bg-primary-600 text-white px-4 py-2 rounded-full hover:bg-primary-700 transition-colors flex items-center space-x-2 hover-lift"
              >
                <FaShoppingCart className="text-lg" />
                <span className="font-medium">Cart</span>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-secondary-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-gray-700 hover:text-primary-600 transition-colors"
              >
                <FaBars className="text-xl" />
              </button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <div className="lg:hidden py-4">
            <SearchSuggestions 
              onSearch={handleSearch}
              placeholder="Search for products..."
            />
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden border-t border-gray-100 py-4 space-y-4 animate-fade-in">
              <div className="flex items-center space-x-2">
                <FaMapMarkerAlt className="text-primary-600" />
                <button
                  onClick={() => setIsLocationModalOpen(true)}
                  className="text-sm font-medium text-gray-900 hover:text-primary-600 transition-colors"
                >
                  {selectedLocation?.name || "Select Location"}
                </button>
              </div>
              <button
                onClick={() => setIsSignUpOpen(true)}
                className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition-colors"
              >
                <FaUser className="text-lg" />
                <span className="font-medium">Sign In</span>
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Sign Up Modal */}
      <SignUpModal isOpen={isSignUpOpen} onClose={() => setIsSignUpOpen(false)} />

      {/* Location Search Modal */}
      <LocationModal
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
        onConfirm={(fullAddress, lat, lon) => {
          setTempLocation({ name: fullAddress, lat, lon });
          setIsLocationModalOpen(false);
          setIsMapModalOpen(true);
        }}
      />

      {/* Map Confirm Modal */}
      <MapConfirmModal
        isOpen={isMapModalOpen}
        onClose={() => setIsMapModalOpen(false)}
        location={tempLocation}
        onConfirm={handleConfirmLocation}
      />
    </>
  );
}
