import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaTruck, FaCreditCard, FaHeadset, FaBox, FaUsers, FaChartLine, FaCog, FaBell, FaSearch, FaPlus, FaEye, FaEdit, FaDownload, FaCalendar, FaMapMarkerAlt, FaMoneyBillWave, FaTicketAlt, FaWarehouse, FaRoute, FaShieldAlt, FaLeaf, FaStar } from 'react-icons/fa';

export default function AdminDashboardScreen() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  // Mock dashboard data
  const stats = {
    totalOrders: 1247,
    totalRevenue: 284750,
    activeShipments: 23,
    openTickets: 8,
    pendingReturns: 5,
    totalCustomers: 892,
    successRate: 98.5,
    avgDeliveryTime: '18.5 min'
  };

  const recentOrders = [
    { id: 'ZEGGO123456789', customer: 'John Doe', amount: 230, status: 'delivered', time: '2 min ago' },
    { id: 'ZEGGO987654321', customer: 'Jane Smith', amount: 270, status: 'in_transit', time: '5 min ago' },
    { id: 'ZEGGO456789123', customer: 'Mike Johnson', amount: 175, status: 'confirmed', time: '8 min ago' }
  ];

  const quickActions = [
    {
      title: 'Shipping Management',
      description: 'Track deliveries and manage logistics',
      icon: FaTruck,
      color: 'from-blue-500 to-blue-600',
      route: '/shipping',
      stats: `${stats.activeShipments} active`
    },
    {
      title: 'Payment Management',
      description: 'Manage payments and transactions',
      icon: FaCreditCard,
      color: 'from-green-500 to-green-600',
      route: '/payments',
      stats: `₹${stats.totalRevenue.toLocaleString()} revenue`
    },
    {
      title: 'Support & Returns',
      description: 'Handle customer support and returns',
      icon: FaHeadset,
      color: 'from-purple-500 to-purple-600',
      route: '/support',
      stats: `${stats.openTickets} open tickets`
    },
    {
      title: 'Order Management',
      description: 'View and manage all orders',
      icon: FaBox,
      color: 'from-orange-500 to-orange-600',
      route: '/orders',
      stats: `${stats.totalOrders} total orders`
    }
  ];

  const systemHealth = [
    { name: 'API Response Time', value: '45ms', status: 'good', color: 'text-green-600' },
    { name: 'Database Performance', value: '98%', status: 'good', color: 'text-green-600' },
    { name: 'Server Uptime', value: '99.9%', status: 'good', color: 'text-green-600' },
    { name: 'Payment Gateway', value: 'Online', status: 'good', color: 'text-green-600' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-soft border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/')}
                className="text-green-600 hover:text-green-700 transition-colors"
              >
                <FaCog className="text-xl" />
              </button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-gray-600">Manage your quick-commerce operations</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-600 hover:text-gray-800 transition-colors">
                <FaBell className="text-xl" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </button>
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
                A
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-soft p-6 mb-8">
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl">
            {[
              { id: 'overview', label: 'Overview', icon: FaChartLine },
              { id: 'analytics', label: 'Analytics', icon: FaChartLine },
              { id: 'settings', label: 'Settings', icon: FaCog }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-white text-green-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <tab.icon className="text-lg" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <>
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-2xl shadow-soft p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <FaBox className="text-2xl text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Orders</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.totalOrders.toLocaleString()}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl shadow-soft p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <FaMoneyBillWave className="text-2xl text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Revenue</p>
                    <p className="text-2xl font-bold text-gray-900">₹{stats.totalRevenue.toLocaleString()}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl shadow-soft p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <FaUsers className="text-2xl text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Customers</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.totalCustomers.toLocaleString()}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl shadow-soft p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                    <FaStar className="text-2xl text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Success Rate</p>
                    <p className="text-2xl font-bold text-gray-900">{stats.successRate}%</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {quickActions.map((action, index) => (
                  <div
                    key={index}
                    onClick={() => navigate(action.route)}
                    className="bg-white rounded-2xl shadow-soft p-6 cursor-pointer hover:shadow-xl transition-all duration-300 hover-lift group"
                  >
                    <div className={`w-16 h-16 bg-gradient-to-r ${action.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <action.icon className="text-white text-2xl" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{action.title}</h3>
                    <p className="text-gray-600 text-sm mb-3">{action.description}</p>
                    <div className="text-sm font-medium text-green-600">{action.stats}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Orders & System Health */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recent Orders */}
              <div className="bg-white rounded-2xl shadow-soft p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-900">Recent Orders</h3>
                  <button
                    onClick={() => navigate('/orders')}
                    className="text-green-600 hover:text-green-700 font-medium"
                  >
                    View All
                  </button>
                </div>
                
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{order.id}</p>
                        <p className="text-sm text-gray-600">{order.customer}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">₹{order.amount}</p>
                        <p className="text-sm text-gray-500">{order.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* System Health */}
              <div className="bg-white rounded-2xl shadow-soft p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-6">System Health</h3>
                
                <div className="space-y-4">
                  {systemHealth.map((metric, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-gray-700">{metric.name}</span>
                      <span className={`font-semibold ${metric.color}`}>{metric.value}</span>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 p-4 bg-green-50 rounded-xl">
                  <div className="flex items-center space-x-2">
                    <FaShieldAlt className="text-green-500" />
                    <span className="text-sm font-medium text-green-700">All systems operational</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="mt-8 bg-white rounded-2xl shadow-soft p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Performance Metrics</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaTruck className="text-3xl text-blue-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Average Delivery Time</h4>
                  <p className="text-2xl font-bold text-blue-600">{stats.avgDeliveryTime}</p>
                </div>
                
                <div className="text-center">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaLeaf className="text-3xl text-green-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Freshness Score</h4>
                  <p className="text-2xl font-bold text-green-600">9.8/10</p>
                </div>
                
                <div className="text-center">
                  <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaRoute className="text-3xl text-purple-600" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Route Efficiency</h4>
                  <p className="text-2xl font-bold text-purple-600">94%</p>
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'analytics' && (
          <div className="bg-white rounded-2xl shadow-soft p-8 text-center">
            <div className="text-6xl mb-4">📊</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Advanced Analytics</h3>
            <p className="text-gray-600 mb-8">Detailed analytics and insights for business intelligence</p>
            <button className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors">
              Coming Soon
            </button>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="bg-white rounded-2xl shadow-soft p-8 text-center">
            <div className="text-6xl mb-4">⚙️</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">System Settings</h3>
            <p className="text-gray-600 mb-8">Configure system preferences and integrations</p>
            <button className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors">
              Coming Soon
            </button>
          </div>
        )}
      </div>
    </div>
  );
} 