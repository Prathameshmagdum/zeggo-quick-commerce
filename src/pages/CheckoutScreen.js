import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../Context/CartContext';
import { FaArrowLeft, FaMapMarkerAlt, FaCreditCard, FaTruck, FaShieldAlt, FaCheck, FaClock, FaLeaf, FaStar, FaHeart, FaTrash, FaEdit, FaPlus, FaMinus } from 'react-icons/fa';
import { useToast } from '../components/Toast';

export default function CheckoutScreen() {
  const navigate = useNavigate();
  const { cart, clearCart } = useCart();
  const { showSuccess, showError } = useToast();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  
  // Form states
  const [shippingAddress, setShippingAddress] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    landmark: ''
  });
  
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [deliveryOption, setDeliveryOption] = useState('standard');
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponDiscount, setCouponDiscount] = useState(0);

  // Mock shipping methods
  const shippingMethods = [
    { id: 'standard', name: 'Standard Delivery', time: '15-20 minutes', price: 0, icon: FaTruck },
    { id: 'express', name: 'Express Delivery', time: '10-15 minutes', price: 20, icon: FaClock },
    { id: 'premium', name: 'Premium Delivery', time: '5-10 minutes', price: 50, icon: FaStar }
  ];

  // Mock payment methods
  const paymentMethods = [
    { id: 'cod', name: 'Cash on Delivery', icon: FaCreditCard, description: 'Pay when you receive your order' },
    { id: 'upi', name: 'UPI Payment', icon: FaCreditCard, description: 'Pay using any UPI app' },
    { id: 'card', name: 'Credit/Debit Card', icon: FaCreditCard, description: 'Secure card payment' },
    { id: 'wallet', name: 'Digital Wallet', icon: FaCreditCard, description: 'Paytm, PhonePe, etc.' }
  ];

  // Calculate totals
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shippingCost = shippingMethods.find(m => m.id === deliveryOption)?.price || 0;
  const total = subtotal + shippingCost - couponDiscount;
  const savings = cart.reduce((sum, item) => sum + ((item.mrp - item.price) * item.quantity), 0);

  const handleAddressSubmit = () => {
    if (!shippingAddress.fullName || !shippingAddress.phone || !shippingAddress.address || !shippingAddress.pincode) {
      showError('Please fill in all required fields');
      return;
    }
    setCurrentStep(2);
  };

  const handlePaymentSubmit = () => {
    if (!paymentMethod) {
      showError('Please select a payment method');
      return;
    }
    setCurrentStep(3);
  };

  const handleCouponApply = () => {
    if (couponCode.toLowerCase() === 'zeggo20') {
      setCouponApplied(true);
      setCouponDiscount(Math.round(subtotal * 0.2));
      showSuccess('Coupon applied! 20% discount added');
    } else {
      showError('Invalid coupon code');
    }
  };

  const handlePlaceOrder = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock order creation
      const orderData = {
        orderId: 'ZEGGO' + Date.now(),
        items: cart,
        shippingAddress,
        paymentMethod,
        deliveryOption,
        subtotal,
        shippingCost,
        couponDiscount,
        total,
        status: 'confirmed',
        estimatedDelivery: new Date(Date.now() + 15 * 60 * 1000).toLocaleTimeString()
      };

      // Store order in localStorage for demo
      const orders = JSON.parse(localStorage.getItem('zeggo_orders') || '[]');
      orders.push(orderData);
      localStorage.setItem('zeggo_orders', JSON.stringify(orders));

      setOrderPlaced(true);
      clearCart();
      showSuccess('Order placed successfully!');
      
      // Navigate to order confirmation
      setTimeout(() => {
        navigate(`/order-confirmation/${orderData.orderId}`);
      }, 2000);
      
    } catch (error) {
      showError('Failed to place order. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaCheck className="text-white text-4xl" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Order Placed Successfully!</h1>
          <p className="text-xl text-gray-600 mb-8">Your order is being processed. Redirecting to order details...</p>
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-green-500 mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-green-50">
      {/* Header */}
      <div className="bg-white shadow-soft border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/cart')}
              className="flex items-center space-x-2 text-green-600 hover:text-green-700 transition-colors"
            >
              <FaArrowLeft className="text-xl" />
              <span className="font-semibold">Back to Cart</span>
            </button>
            
            <div className="text-center">
              <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
              <p className="text-gray-600">Complete your order</p>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <FaShieldAlt className="text-green-500" />
                <span className="text-sm text-gray-600">Secure Checkout</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Checkout Flow */}
          <div className="lg:col-span-2">
            {/* Progress Steps */}
            <div className="bg-white rounded-2xl shadow-soft p-6 mb-8">
              <div className="flex items-center justify-between">
                {[1, 2, 3].map((step) => (
                  <div key={step} className="flex items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      currentStep >= step 
                        ? 'bg-green-500 text-white' 
                        : 'bg-gray-200 text-gray-600'
                    }`}>
                      {step}
                    </div>
                    {step < 3 && (
                      <div className={`w-16 h-1 mx-4 ${
                        currentStep > step ? 'bg-green-500' : 'bg-gray-200'
                      }`} />
                    )}
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-4 text-sm text-gray-600">
                <span>Shipping Address</span>
                <span>Payment</span>
                <span>Review & Place Order</span>
              </div>
            </div>

            {/* Step 1: Shipping Address */}
            {currentStep === 1 && (
              <div className="bg-white rounded-2xl shadow-soft p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <FaMapMarkerAlt className="text-2xl text-green-500" />
                  <h2 className="text-2xl font-bold text-gray-900">Shipping Address</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                    <input
                      type="text"
                      value={shippingAddress.fullName}
                      onChange={(e) => setShippingAddress({...shippingAddress, fullName: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      value={shippingAddress.phone}
                      onChange={(e) => setShippingAddress({...shippingAddress, phone: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                      placeholder="Enter phone number"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      value={shippingAddress.email}
                      onChange={(e) => setShippingAddress({...shippingAddress, email: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                      placeholder="Enter email address"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Pincode *</label>
                    <input
                      type="text"
                      value={shippingAddress.pincode}
                      onChange={(e) => setShippingAddress({...shippingAddress, pincode: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                      placeholder="Enter pincode"
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Address *</label>
                    <textarea
                      value={shippingAddress.address}
                      onChange={(e) => setShippingAddress({...shippingAddress, address: e.target.value})}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                      placeholder="Enter your complete address"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                    <input
                      type="text"
                      value={shippingAddress.city}
                      onChange={(e) => setShippingAddress({...shippingAddress, city: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                      placeholder="Enter city"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Landmark</label>
                    <input
                      type="text"
                      value={shippingAddress.landmark}
                      onChange={(e) => setShippingAddress({...shippingAddress, landmark: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                      placeholder="Near hospital, school, etc."
                    />
                  </div>
                </div>
                
                <div className="mt-8">
                  <button
                    onClick={handleAddressSubmit}
                    className="w-full bg-green-600 text-white py-4 px-6 rounded-xl font-bold text-lg hover:bg-green-700 transition-all duration-300 hover-lift shadow-lg"
                  >
                    Continue to Payment
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Payment & Delivery */}
            {currentStep === 2 && (
              <div className="space-y-6">
                {/* Delivery Options */}
                <div className="bg-white rounded-2xl shadow-soft p-8">
                  <div className="flex items-center space-x-3 mb-6">
                    <FaTruck className="text-2xl text-green-500" />
                    <h2 className="text-2xl font-bold text-gray-900">Delivery Options</h2>
                  </div>
                  
                  <div className="space-y-4">
                    {shippingMethods.map((method) => (
                      <label key={method.id} className="flex items-center p-4 border-2 rounded-xl cursor-pointer hover:border-green-300 transition-all duration-200">
                        <input
                          type="radio"
                          name="delivery"
                          value={method.id}
                          checked={deliveryOption === method.id}
                          onChange={(e) => setDeliveryOption(e.target.value)}
                          className="w-5 h-5 text-green-600 border-gray-300 focus:ring-green-500"
                        />
                        <div className="ml-4 flex-1">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="font-semibold text-gray-900">{method.name}</h3>
                              <p className="text-gray-600">{method.time}</p>
                            </div>
                            <div className="text-right">
                              <span className="text-2xl font-bold text-green-600">
                                {method.price === 0 ? 'FREE' : `₹${method.price}`}
                              </span>
                            </div>
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Payment Methods */}
                <div className="bg-white rounded-2xl shadow-soft p-8">
                  <div className="flex items-center space-x-3 mb-6">
                    <FaCreditCard className="text-2xl text-green-500" />
                    <h2 className="text-2xl font-bold text-gray-900">Payment Method</h2>
                  </div>
                  
                  <div className="space-y-4">
                    {paymentMethods.map((method) => (
                      <label key={method.id} className="flex items-center p-4 border-2 rounded-xl cursor-pointer hover:border-green-300 transition-all duration-200">
                        <input
                          type="radio"
                          name="payment"
                          value={method.id}
                          checked={paymentMethod === method.id}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="w-5 h-5 text-green-600 border-gray-300 focus:ring-green-500"
                        />
                        <div className="ml-4 flex-1">
                          <h3 className="font-semibold text-gray-900">{method.name}</h3>
                          <p className="text-gray-600">{method.description}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
                
                <div className="flex space-x-4">
                  <button
                    onClick={() => setCurrentStep(1)}
                    className="flex-1 bg-gray-100 text-gray-700 py-4 px-6 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300"
                  >
                    Back
                  </button>
                  <button
                    onClick={handlePaymentSubmit}
                    className="flex-1 bg-green-600 text-white py-4 px-6 rounded-xl font-bold text-lg hover:bg-green-700 transition-all duration-300 hover-lift shadow-lg"
                  >
                    Review Order
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Review & Place Order */}
            {currentStep === 3 && (
              <div className="bg-white rounded-2xl shadow-soft p-8">
                <div className="flex items-center space-x-3 mb-6">
                  <FaCheck className="text-2xl text-green-500" />
                  <h2 className="text-2xl font-bold text-gray-900">Review Your Order</h2>
                </div>
                
                {/* Order Summary */}
                <div className="border-b border-gray-200 pb-6 mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center space-x-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{item.name}</h4>
                          <p className="text-sm text-gray-600">{item.size} • Qty: {item.quantity}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-900">₹{item.price * item.quantity}</p>
                          {item.mrp > item.price && (
                            <p className="text-sm text-gray-500 line-through">₹{item.mrp * item.quantity}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Delivery Details */}
                <div className="border-b border-gray-200 pb-6 mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Delivery Details</h3>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="font-medium text-gray-900">{shippingAddress.fullName}</p>
                    <p className="text-gray-600">{shippingAddress.address}</p>
                    <p className="text-gray-600">{shippingAddress.city}, {shippingAddress.pincode}</p>
                    <p className="text-gray-600">Phone: {shippingAddress.phone}</p>
                  </div>
                </div>

                {/* Payment Details */}
                <div className="border-b border-gray-200 pb-6 mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Details</h3>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="font-medium text-gray-900">
                      {paymentMethods.find(p => p.id === paymentMethod)?.name}
                    </p>
                    <p className="text-gray-600">
                      {shippingMethods.find(s => s.id === deliveryOption)?.name} - 
                      {shippingMethods.find(s => s.id === deliveryOption)?.time}
                    </p>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <button
                    onClick={() => setCurrentStep(2)}
                    className="flex-1 bg-gray-100 text-gray-700 py-4 px-6 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300"
                  >
                    Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={isLoading}
                    className="flex-1 bg-green-600 text-white py-4 px-6 rounded-xl font-bold text-lg hover:bg-green-700 transition-all duration-300 hover-lift shadow-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center space-x-2">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span>Placing Order...</span>
                      </div>
                    ) : (
                      'Place Order'
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-soft p-6 sticky top-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h3>
              
              {/* Coupon Section */}
              <div className="mb-6">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Coupon code"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  <button
                    onClick={handleCouponApply}
                    disabled={couponApplied}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors disabled:bg-gray-400"
                  >
                    {couponApplied ? 'Applied' : 'Apply'}
                  </button>
                </div>
                {couponApplied && (
                  <p className="text-green-600 text-sm mt-2">20% discount applied!</p>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({cart.length} items)</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>{shippingCost === 0 ? 'FREE' : `₹${shippingCost}`}</span>
                </div>
                {couponApplied && (
                  <div className="flex justify-between text-green-600">
                    <span>Coupon Discount</span>
                    <span>-₹{couponDiscount}</span>
                  </div>
                )}
                {savings > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>You Save</span>
                    <span>-₹{savings}</span>
                  </div>
                )}
                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between text-xl font-bold text-gray-900">
                    <span>Total</span>
                    <span>₹{total}</span>
                  </div>
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <FaShieldAlt className="text-green-500" />
                  <span>Secure Payment</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaLeaf className="text-green-500" />
                  <span>100% Fresh Guarantee</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaTruck className="text-green-500" />
                  <span>Fast Delivery</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 