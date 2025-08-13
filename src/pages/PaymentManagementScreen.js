import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaCreditCard, FaWallet, FaMoneyBillWave, FaShieldAlt, FaCheck, FaTimes, FaClock, FaSearch, FaFilter, FaDownload, FaEye, FaEdit, FaPlus, FaChartLine, FaUser, FaPhone, FaEnvelope, FaQrcode, FaMobile, FaUniversity } from 'react-icons/fa';

export default function PaymentManagementScreen() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('transactions');
  const [loading, setLoading] = useState(false);

  // Mock payment data
  const [transactions] = useState([
    {
      id: 'TXN123456789',
      orderId: 'ZEGGO123456789',
      customerName: 'John Doe',
      customerPhone: '+91 98765 43210',
      amount: 230,
      paymentMethod: 'cod',
      status: 'completed',
      transactionDate: '2024-08-13 16:30',
      gateway: 'Cash on Delivery',
      fees: 0,
      netAmount: 230,
      description: 'Fresh groceries order',
      items: ['Organic Tomatoes', 'Sweet Potatoes']
    },
    {
      id: 'TXN987654321',
      orderId: 'ZEGGO987654321',
      customerName: 'Jane Smith',
      customerPhone: '+91 98765 54321',
      amount: 270,
      paymentMethod: 'upi',
      status: 'completed',
      transactionDate: '2024-08-13 15:45',
      gateway: 'UPI - PhonePe',
      fees: 2.7,
      netAmount: 267.3,
      description: 'Fresh fruits order',
      items: ['Strawberries', 'Green Apples']
    },
    {
      id: 'TXN456789123',
      orderId: 'ZEGGO456789123',
      customerName: 'Mike Johnson',
      customerPhone: '+91 98765 65432',
      amount: 175,
      paymentMethod: 'card',
      status: 'pending',
      transactionDate: '2024-08-13 17:15',
      gateway: 'Razorpay',
      fees: 3.5,
      netAmount: 171.5,
      description: 'Dairy products order',
      items: ['Milk', 'Bread']
    }
  ]);

  const [paymentMethods] = useState([
    {
      id: 'cod',
      name: 'Cash on Delivery',
      icon: FaMoneyBillWave,
      description: 'Pay when you receive your order',
      status: 'active',
      usage: '45%',
      fees: '₹0',
      processingTime: 'Instant',
      supported: true
    },
    {
      id: 'upi',
      name: 'UPI Payment',
      icon: FaMobile,
      description: 'Pay using any UPI app',
      status: 'active',
      usage: '30%',
      fees: '1%',
      processingTime: '2-3 minutes',
      supported: true
    },
    {
      id: 'card',
      name: 'Credit/Debit Card',
      icon: FaCreditCard,
      description: 'Secure card payment',
      status: 'active',
      usage: '20%',
      fees: '2%',
      processingTime: '1-2 minutes',
      supported: true
    },
    {
      id: 'wallet',
      name: 'Digital Wallet',
      icon: FaWallet,
      description: 'Paytm, PhonePe, etc.',
      status: 'active',
      usage: '5%',
      fees: '1.5%',
      processingTime: 'Instant',
      supported: true
    }
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      case 'refunded': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <FaCheck className="text-sm" />;
      case 'pending': return <FaClock className="text-sm" />;
      case 'failed': return <FaTimes className="text-sm" />;
      case 'refunded': return <FaMoneyBillWave className="text-sm" />;
      default: return <FaClock className="text-sm" />;
    }
  };

  const getPaymentMethodIcon = (method) => {
    switch (method) {
      case 'cod': return <FaMoneyBillWave className="text-2xl" />;
      case 'upi': return <FaMobile className="text-2xl" />;
      case 'card': return <FaCreditCard className="text-2xl" />;
      case 'wallet': return <FaWallet className="text-2xl" />;
      default: return <FaCreditCard className="text-2xl" />;
    }
  };

  const getPaymentMethodColor = (method) => {
    switch (method) {
      case 'cod': return 'text-green-600 bg-green-100';
      case 'upi': return 'text-blue-600 bg-blue-100';
      case 'card': return 'text-purple-600 bg-purple-100';
      case 'wallet': return 'text-orange-600 bg-orange-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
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
                <h1 className="text-3xl font-bold text-gray-900">Payment Management</h1>
                <p className="text-gray-600">Manage payments and transactions</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">₹{transactions.reduce((sum, t) => sum + t.amount, 0)}</div>
                <div className="text-sm text-gray-600">Total Revenue</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-soft p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <FaCheck className="text-2xl text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-gray-900">
                  {transactions.filter(t => t.status === 'completed').length}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-soft p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                <FaClock className="text-2xl text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-gray-900">
                  {transactions.filter(t => t.status === 'pending').length}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-soft p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <FaCreditCard className="text-2xl text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Payment Methods</p>
                <p className="text-2xl font-bold text-gray-900">{paymentMethods.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-2xl p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <FaChartLine className="text-2xl text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Success Rate</p>
                <p className="text-2xl font-bold text-gray-900">98.5%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-soft p-6 mb-8">
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl">
            {[
              { id: 'transactions', label: 'Transactions', icon: FaCreditCard },
              { id: 'methods', label: 'Payment Methods', icon: FaWallet },
              { id: 'refunds', label: 'Refunds', icon: FaMoneyBillWave },
              { id: 'analytics', label: 'Payment Analytics', icon: FaChartLine }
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
        {activeTab === 'transactions' && (
          <div className="space-y-6">
            {transactions.map((transaction) => (
              <div key={transaction.id} className="bg-white rounded-2xl shadow-soft overflow-hidden">
                {/* Transaction Header */}
                <div className="bg-gradient-to-r from-purple-50 to-blue-50 px-6 py-4 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}>
                          {getStatusIcon(transaction.status)}
                          <span className="ml-1 capitalize">{transaction.status}</span>
                        </span>
                      </div>
                      <div className="text-sm text-gray-600">
                        <span className="font-medium">TXN ID:</span> {transaction.id}
                      </div>
                      <div className="text-sm text-gray-600">
                        <span className="font-medium">Order:</span> {transaction.orderId}
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-2xl font-bold text-gray-900">₹{transaction.amount}</div>
                      <div className="text-sm text-gray-600">{transaction.transactionDate}</div>
                    </div>
                  </div>
                </div>

                {/* Transaction Details */}
                <div className="p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                    {/* Customer Info */}
                    <div className="bg-gray-50 rounded-xl p-4">
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
                        <FaUser className="text-green-500" />
                        <span>Customer Details</span>
                      </h4>
                      <div className="space-y-2 text-sm">
                        <p><span className="font-medium">Name:</span> {transaction.customerName}</p>
                        <p><span className="font-medium">Phone:</span> {transaction.customerPhone}</p>
                        <p><span className="font-medium">Description:</span> {transaction.description}</p>
                      </div>
                    </div>
                    
                    {/* Payment Info */}
                    <div className="bg-blue-50 rounded-xl p-4">
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
                        <FaCreditCard className="text-blue-500" />
                        <span>Payment Details</span>
                      </h4>
                      <div className="space-y-2 text-sm">
                        <p><span className="font-medium">Method:</span> 
                          <span className={`ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getPaymentMethodColor(transaction.paymentMethod)}`}>
                            {getPaymentMethodIcon(transaction.paymentMethod)}
                            <span className="ml-1">{transaction.gateway}</span>
                          </span>
                        </p>
                        <p><span className="font-medium">Fees:</span> ₹{transaction.fees}</p>
                        <p><span className="font-medium">Net Amount:</span> ₹{transaction.netAmount}</p>
                      </div>
                    </div>
                    
                    {/* Items Info */}
                    <div className="bg-green-50 rounded-xl p-4">
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
                        <FaWallet className="text-green-500" />
                        <span>Order Items</span>
                      </h4>
                      <div className="space-y-2 text-sm">
                        {transaction.items.map((item, index) => (
                          <p key={index} className="text-gray-600">• {item}</p>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3">
                    <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                      <FaEye className="text-sm" />
                      <span>View Details</span>
                    </button>
                    
                    <button className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                      <FaDownload className="text-sm" />
                      <span>Download Receipt</span>
                    </button>
                    
                    {transaction.status === 'pending' && (
                      <button className="flex items-center space-x-2 bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 transition-colors">
                        <FaClock className="text-sm" />
                        <span>Process Payment</span>
                      </button>
                    )}
                    
                    {transaction.status === 'completed' && (
                      <button className="flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                        <FaMoneyBillWave className="text-sm" />
                        <span>Initiate Refund</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'methods' && (
          <div className="space-y-6">
            {paymentMethods.map((method) => (
              <div key={method.id} className="bg-white rounded-2xl shadow-soft p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center ${getPaymentMethodColor(method.id)}`}>
                      <method.icon className="text-3xl" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{method.name}</h3>
                      <p className="text-gray-600">{method.description}</p>
                    </div>
                  </div>
                  
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                    method.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {method.status}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                  <div className="bg-gray-50 rounded-xl p-4 text-center">
                    <h4 className="font-semibold text-gray-900 mb-2">Usage</h4>
                    <p className="text-2xl font-bold text-blue-600">{method.usage}</p>
                  </div>
                  
                  <div className="bg-green-50 rounded-xl p-4 text-center">
                    <h4 className="font-semibold text-gray-900 mb-2">Fees</h4>
                    <p className="text-2xl font-bold text-green-600">{method.fees}</p>
                  </div>
                  
                  <div className="bg-purple-50 rounded-xl p-4 text-center">
                    <h4 className="font-semibold text-gray-900 mb-2">Processing Time</h4>
                    <p className="text-lg font-medium text-purple-600">{method.processingTime}</p>
                  </div>
                  
                  <div className="bg-orange-50 rounded-xl p-4 text-center">
                    <h4 className="font-semibold text-gray-900 mb-2">Status</h4>
                    <p className={`text-lg font-medium ${method.supported ? 'text-green-600' : 'text-red-600'}`}>
                      {method.supported ? 'Supported' : 'Not Supported'}
                    </p>
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <FaShieldAlt className="text-green-500" />
                    <span>Secure & Encrypted</span>
                  </div>
                  
                  <div className="flex space-x-3">
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                      Configure
                    </button>
                    <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                      Test Payment
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'refunds' && (
          <div className="bg-white rounded-2xl shadow-soft p-8 text-center">
            <div className="text-6xl mb-4">💰</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Refund Management</h3>
            <p className="text-gray-600 mb-8">Process refunds and manage customer returns</p>
            <button className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors">
              Coming Soon
            </button>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="bg-white rounded-2xl shadow-soft p-8 text-center">
            <div className="text-6xl mb-4">📊</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Payment Analytics</h3>
            <p className="text-gray-600 mb-8">Detailed analytics and insights for payment operations</p>
            <button className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors">
              Coming Soon
            </button>
          </div>
        )}
      </div>
    </div>
  );
} 