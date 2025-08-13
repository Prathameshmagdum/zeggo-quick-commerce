import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaCheck, FaTruck, FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaHeart, FaShare, FaDownload, FaEye, FaStar } from 'react-icons/fa';

export default function OrderConfirmationScreen() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading order data
    const loadOrder = async () => {
      setLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Get order from localStorage (demo purposes)
        const orders = JSON.parse(localStorage.getItem('zeggo_orders') || '[]');
        const foundOrder = orders.find(o => o.orderId === orderId);
        
        if (foundOrder) {
          setOrder(foundOrder);
        } else {
          // Mock order data if not found
          setOrder({
            orderId,
            items: [
              {
                id: '1',
                name: 'Fresh Organic Tomatoes',
                price: 80,
                quantity: 2,
                image: '/images/fresh-red-tomatoes.jpg',
                size: '500g'
              },
              {
                id: '2',
                name: 'Organic Sweet Potatoes',
                price: 70,
                quantity: 1,
                image: '/images/sweet-potatoes-with-growing-plants.jpg',
                size: '500g'
              }
            ],
            shippingAddress: {
              fullName: 'John Doe',
              phone: '+91 98765 43210',
              address: '123 Main Street, Apartment 4B',
              city: 'Mumbai',
              pincode: '400001'
            },
            paymentMethod: 'cod',
            deliveryOption: 'standard',
            subtotal: 230,
            shippingCost: 0,
            couponDiscount: 0,
            total: 230,
            status: 'confirmed',
            estimatedDelivery: '15-20 minutes',
            orderDate: new Date().toLocaleDateString(),
            orderTime: new Date().toLocaleTimeString()
          });
        }
      } catch (error) {
        console.error('Failed to load order:', error);
      } finally {
        setLoading(false);
      }
    };

    loadOrder();
  }, [orderId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-green-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading order details...</p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">❌</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Order Not Found</h1>
          <p className="text-gray-600 mb-8">The order you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/')}
            className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors"
          >
            Go to Homepage
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-soft border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900">Order Confirmed!</h1>
            <p className="text-gray-600">Thank you for your order</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Success Message */}
        <div className="bg-white rounded-2xl shadow-soft p-8 mb-8 text-center">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaCheck className="text-white text-4xl" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Order Placed Successfully!</h2>
          <p className="text-xl text-gray-600 mb-6">
            Your order #{order.orderId} has been confirmed and is being processed.
          </p>
          <div className="inline-flex items-center space-x-2 bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold">
            <FaClock className="text-sm" />
            <span>Estimated Delivery: {order.estimatedDelivery}</span>
          </div>
        </div>

        {/* Order Details */}
        <div className="bg-white rounded-2xl shadow-soft p-8 mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Order Details</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Order Information</h4>
              <div className="space-y-2 text-gray-600">
                <p><span className="font-medium">Order ID:</span> {order.orderId}</p>
                <p><span className="font-medium">Order Date:</span> {order.orderDate}</p>
                <p><span className="font-medium">Order Time:</span> {order.orderTime}</p>
                <p><span className="font-medium">Status:</span> 
                  <span className="ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    {order.status}
                  </span>
                </p>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Payment Information</h4>
              <div className="space-y-2 text-gray-600">
                <p><span className="font-medium">Payment Method:</span> 
                  {order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod.toUpperCase()}
                </p>
                <p><span className="font-medium">Delivery Option:</span> {order.deliveryOption}</p>
                <p><span className="font-medium">Total Amount:</span> ₹{order.total}</p>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Order Items</h4>
            <div className="space-y-4">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h5 className="font-medium text-gray-900">{item.name}</h5>
                    <p className="text-sm text-gray-600">{item.size} • Qty: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">₹{item.price * item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Delivery Information */}
        <div className="bg-white rounded-2xl shadow-soft p-8 mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Delivery Information</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <FaMapMarkerAlt className="text-2xl text-green-500" />
                <h4 className="font-semibold text-gray-900">Shipping Address</h4>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="font-medium text-gray-900">{order.shippingAddress.fullName}</p>
                <p className="text-gray-600">{order.shippingAddress.address}</p>
                <p className="text-gray-600">{order.shippingAddress.city}, {order.shippingAddress.pincode}</p>
              </div>
            </div>
            
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <FaTruck className="text-2xl text-green-500" />
                <h4 className="font-semibold text-gray-900">Delivery Details</h4>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-gray-600">
                  <span className="font-medium">Estimated Delivery:</span> {order.estimatedDelivery}
                </p>
                <p className="text-gray-600">
                  <span className="font-medium">Delivery Option:</span> {order.deliveryOption}
                </p>
                <p className="text-gray-600">
                  <span className="font-medium">Shipping Cost:</span> 
                  {order.shippingCost === 0 ? ' FREE' : ` ₹${order.shippingCost}`}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Price Summary */}
        <div className="bg-white rounded-2xl shadow-soft p-8 mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Price Summary</h3>
          
          <div className="space-y-3">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal ({order.items.length} items)</span>
              <span>₹{order.subtotal}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span>{order.shippingCost === 0 ? 'FREE' : `₹${order.shippingCost}`}</span>
            </div>
            {order.couponDiscount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Coupon Discount</span>
                <span>-₹{order.couponDiscount}</span>
              </div>
            )}
            <div className="border-t border-gray-200 pt-3">
              <div className="flex justify-between text-xl font-bold text-gray-900">
                <span>Total</span>
                <span>₹{order.total}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="bg-white rounded-2xl shadow-soft p-8 mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">What's Next?</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              onClick={() => navigate(`/orders/${order.orderId}`)}
              className="flex flex-col items-center space-y-2 p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"
            >
              <FaEye className="text-2xl text-blue-500" />
              <span className="font-medium text-blue-700">Track Order</span>
            </button>
            
            <button
              onClick={() => window.open(`/api/orders/${order.orderId}/invoice`, '_blank')}
              className="flex flex-col items-center space-y-2 p-4 bg-green-50 rounded-xl hover:bg-green-100 transition-colors"
            >
              <FaDownload className="text-2xl text-green-500" />
              <span className="font-medium text-green-700">Download Invoice</span>
            </button>
            
            <button
              onClick={() => navigate('/orders')}
              className="flex flex-col items-center space-y-2 p-4 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors"
            >
              <FaStar className="text-2xl text-purple-500" />
              <span className="font-medium text-purple-700">View Orders</span>
            </button>
            
            <button
              onClick={() => navigate('/')}
              className="flex flex-col items-center space-y-2 p-4 bg-orange-50 rounded-xl hover:bg-orange-100 transition-colors"
            >
              <FaHeart className="text-2xl text-orange-500" />
              <span className="font-medium text-orange-700">Continue Shopping</span>
            </button>
          </div>
        </div>

        {/* Support Information */}
        <div className="bg-white rounded-2xl shadow-soft p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Need Help?</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaPhone className="text-2xl text-blue-500" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Call Us</h4>
              <p className="text-gray-600">+91 1800-123-4567</p>
              <p className="text-sm text-gray-500">24/7 Support</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaEnvelope className="text-2xl text-green-500" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Email Us</h4>
              <p className="text-gray-600">support@zeggo.com</p>
              <p className="text-sm text-gray-500">Quick Response</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaShare className="text-2xl text-purple-500" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Live Chat</h4>
              <p className="text-gray-600">Available Now</p>
              <p className="text-sm text-gray-500">Instant Help</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 