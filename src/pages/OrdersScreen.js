import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaSearch, FaFilter, FaEye, FaDownload, FaPhone, FaTruck, FaClock, FaCheck, FaTimes, FaStar, FaMapMarkerAlt, FaCreditCard, FaCalendar, FaSort } from 'react-icons/fa';

export default function OrdersScreen() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock orders data
  const mockOrders = [
    {
      id: 'ZEGGO123456789',
      items: [
        { name: 'Fresh Organic Tomatoes', price: 80, quantity: 2, image: '/images/fresh-red-tomatoes.jpg' },
        { name: 'Organic Sweet Potatoes', price: 70, quantity: 1, image: '/images/sweet-potatoes-with-growing-plants.jpg' }
      ],
      total: 230,
      status: 'delivered',
      orderDate: '2024-08-13',
      deliveryDate: '2024-08-13',
      estimatedDelivery: '15-20 minutes',
      shippingAddress: '123 Main Street, Mumbai 400001',
      paymentMethod: 'Cash on Delivery',
      trackingId: 'TRK123456789'
    },
    {
      id: 'ZEGGO987654321',
      items: [
        { name: 'Fresh Organic Strawberries', price: 120, quantity: 1, image: '/images/strawberry-berry-levitating-white-background.jpg' },
        { name: 'Organic Green Apples', price: 150, quantity: 1, image: '/images/fresh-apples-leaves-board-dark-surface.jpg' }
      ],
      total: 270,
      status: 'in_transit',
      orderDate: '2024-08-13',
      deliveryDate: null,
      estimatedDelivery: '10-15 minutes',
      shippingAddress: '456 Park Avenue, Mumbai 400002',
      paymentMethod: 'UPI Payment',
      trackingId: 'TRK987654321'
    },
    {
      id: 'ZEGGO456789123',
      items: [
        { name: 'Fresh Whole Milk', price: 65, quantity: 2, image: '/images/engin-akyurt-jPVcZsxRGJo-unsplash.jpg' },
        { name: 'Organic Brown Bread', price: 45, quantity: 1, image: '/images/thought-catalog-EMX1eJ1BcgU-unsplash.jpg' }
      ],
      total: 175,
      status: 'confirmed',
      orderDate: '2024-08-13',
      deliveryDate: null,
      estimatedDelivery: '15-20 minutes',
      shippingAddress: '789 Oak Street, Mumbai 400003',
      paymentMethod: 'Credit Card',
      trackingId: 'TRK456789123'
    }
  ];

  useEffect(() => {
    // Simulate API call
    const loadOrders = async () => {
      setLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Get orders from localStorage (demo purposes)
        const storedOrders = JSON.parse(localStorage.getItem('zeggo_orders') || '[]');
        const allOrders = [...mockOrders, ...storedOrders];
        setOrders(allOrders);
      } catch (error) {
        console.error('Failed to load orders:', error);
        setOrders(mockOrders);
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'in_transit': return 'bg-yellow-100 text-yellow-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'confirmed': return 'Order Confirmed';
      case 'in_transit': return 'In Transit';
      case 'delivered': return 'Delivered';
      case 'cancelled': return 'Cancelled';
      default: return status;
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed': return <FaCheck className="text-sm" />;
      case 'in_transit': return <FaTruck className="text-sm" />;
      case 'delivered': return <FaCheck className="text-sm" />;
      case 'cancelled': return <FaTimes className="text-sm" />;
      default: return <FaClock className="text-sm" />;
    }
  };

  const filteredOrders = orders.filter(order => {
    const matchesStatus = filterStatus === 'all' || order.status === filterStatus;
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.items.some(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesStatus && matchesSearch;
  });

  const handleTrackOrder = (orderId) => {
    navigate(`/orders/${orderId}`);
  };

  const handleDownloadInvoice = (orderId) => {
    // Simulate invoice download
    window.open(`/api/orders/${orderId}/invoice`, '_blank');
  };

  const handleCancelOrder = async (orderId) => {
    try {
      // Simulate API call to cancel order
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setOrders(prev => prev.map(order => 
        order.id === orderId ? { ...order, status: 'cancelled' } : order
      ));
      
      // Show success message
      alert('Order cancelled successfully!');
    } catch (error) {
      alert('Failed to cancel order. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-green-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-soft border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/')}
                className="text-green-600 hover:text-green-700 transition-colors"
              >
                <FaArrowLeft className="text-xl" />
              </button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
                <p className="text-gray-600">Track and manage your orders</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{orders.length}</div>
                <div className="text-sm text-gray-600">Total Orders</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Filters and Search */}
        <div className="bg-white rounded-2xl shadow-soft p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Search */}
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search orders or products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            {/* Status Filter */}
            <div>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
              >
                <option value="all">All Orders</option>
                <option value="confirmed">Confirmed</option>
                <option value="in_transit">In Transit</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            {/* Sort */}
            <div>
              <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200">
                <option>Sort by: Latest First</option>
                <option>Sort by: Oldest First</option>
                <option>Sort by: Price: High to Low</option>
                <option>Sort by: Price: Low to High</option>
              </select>
            </div>
          </div>
        </div>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-soft p-12 text-center">
            <div className="text-6xl mb-4">📦</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">No Orders Found</h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              {searchTerm || filterStatus !== 'all' 
                ? 'Try adjusting your search or filter criteria.'
                : 'You haven\'t placed any orders yet. Start shopping to see your orders here!'
              }
            </p>
            {!searchTerm && filterStatus === 'all' && (
              <button
                onClick={() => navigate('/')}
                className="bg-green-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors hover-lift"
              >
                Start Shopping
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {filteredOrders.map((order) => (
              <div key={order.id} className="bg-white rounded-2xl shadow-soft overflow-hidden">
                {/* Order Header */}
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                          {getStatusIcon(order.status)}
                          <span className="ml-1">{getStatusText(order.status)}</span>
                        </span>
                      </div>
                      <div className="text-sm text-gray-600">
                        <span className="font-medium">Order ID:</span> {order.id}
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-lg font-bold text-gray-900">₹{order.total}</div>
                      <div className="text-sm text-gray-600">{order.orderDate}</div>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="p-6">
                  <div className="space-y-4 mb-6">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex items-center space-x-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{item.name}</h4>
                          <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-900">₹{item.price * item.quantity}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Details */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                    <div className="flex items-start space-x-3">
                      <FaMapMarkerAlt className="text-green-500 mt-1" />
                      <div>
                        <h5 className="font-medium text-gray-900 mb-1">Delivery Address</h5>
                        <p className="text-sm text-gray-600">{order.shippingAddress}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <FaCreditCard className="text-blue-500 mt-1" />
                      <div>
                        <h5 className="font-medium text-gray-900 mb-1">Payment Method</h5>
                        <p className="text-sm text-gray-600">{order.paymentMethod}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <FaTruck className="text-purple-500 mt-1" />
                      <div>
                        <h5 className="font-medium text-gray-900 mb-1">Estimated Delivery</h5>
                        <p className="text-sm text-gray-600">{order.estimatedDelivery}</p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => handleTrackOrder(order.id)}
                      className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <FaEye className="text-sm" />
                      <span>Track Order</span>
                    </button>
                    
                    <button
                      onClick={() => handleDownloadInvoice(order.id)}
                      className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <FaDownload className="text-sm" />
                      <span>Download Invoice</span>
                    </button>
                    
                    {order.status === 'confirmed' && (
                      <button
                        onClick={() => handleCancelOrder(order.id)}
                        className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                      >
                        <FaTimes className="text-sm" />
                        <span>Cancel Order</span>
                      </button>
                    )}
                    
                    {order.status === 'delivered' && (
                      <button className="flex items-center space-x-2 bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 transition-colors">
                        <FaStar className="text-sm" />
                        <span>Rate & Review</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow-soft p-8 mt-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <button
              onClick={() => navigate('/')}
              className="flex flex-col items-center space-y-3 p-6 bg-green-50 rounded-xl hover:bg-green-100 transition-colors"
            >
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
                <FaStar className="text-white text-2xl" />
              </div>
              <span className="font-semibold text-green-700">Continue Shopping</span>
            </button>
            
            <button
              onClick={() => navigate('/cart')}
              className="flex flex-col items-center space-y-3 p-6 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"
            >
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center">
                <FaTruck className="text-white text-2xl" />
              </div>
              <span className="font-semibold text-blue-700">View Cart</span>
            </button>
            
            <button
              onClick={() => window.open('tel:+9118001234567', '_blank')}
              className="flex flex-col items-center space-y-3 p-6 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors"
            >
              <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center">
                <FaPhone className="text-white text-2xl" />
              </div>
              <span className="font-semibold text-purple-700">Call Support</span>
            </button>
            
            <button
              onClick={() => window.open('mailto:support@zeggo.com', '_blank')}
              className="flex flex-col items-center space-y-3 p-6 bg-orange-50 rounded-xl hover:bg-orange-100 transition-colors"
            >
              <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center">
                <FaDownload className="text-white text-2xl" />
              </div>
              <span className="font-semibold text-orange-700">Email Support</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 