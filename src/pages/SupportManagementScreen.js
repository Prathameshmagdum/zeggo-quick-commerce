import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaHeadset, FaTicketAlt, FaReply, FaCheck, FaTimes, FaClock, FaSearch, FaFilter, FaDownload, FaEye, FaEdit, FaPlus, FaPhone, FaEnvelope, FaComments, FaExclamationTriangle, FaUser, FaBox, FaTruck, FaMoneyBillWave, FaStar, FaCalendar, FaTag, FaPriorityHigh } from 'react-icons/fa';

export default function SupportManagementScreen() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('tickets');
  const [loading, setLoading] = useState(false);

  // Mock support data
  const [supportTickets] = useState([
    {
      id: 'TKT123456789',
      customerName: 'John Doe',
      customerPhone: '+91 98765 43210',
      customerEmail: 'john.doe@email.com',
      orderId: 'ZEGGO123456789',
      subject: 'Product Quality Issue',
      description: 'The tomatoes I received were not fresh and some were damaged during delivery.',
      category: 'product_quality',
      priority: 'high',
      status: 'open',
      assignedTo: 'Priya Sharma',
      createdAt: '2024-08-13 14:30',
      lastUpdated: '2024-08-13 16:45',
      attachments: ['damaged_tomatoes.jpg'],
      tags: ['freshness', 'damage', 'delivery']
    },
    {
      id: 'TKT987654321',
      customerName: 'Jane Smith',
      customerPhone: '+91 98765 54321',
      customerEmail: 'jane.smith@email.com',
      orderId: 'ZEGGO987654321',
      subject: 'Late Delivery',
      description: 'My order was supposed to be delivered in 15 minutes but it\'s been over an hour.',
      category: 'delivery',
      priority: 'medium',
      status: 'in_progress',
      assignedTo: 'Rajesh Kumar',
      createdAt: '2024-08-13 15:00',
      lastUpdated: '2024-08-13 17:30',
      attachments: [],
      tags: ['delivery', 'timing']
    },
    {
      id: 'TKT456789123',
      customerName: 'Mike Johnson',
      customerPhone: '+91 98765 65432',
      customerEmail: 'mike.johnson@email.com',
      orderId: 'ZEGGO456789123',
      subject: 'Wrong Item Received',
      description: 'I ordered organic milk but received regular milk instead.',
      category: 'wrong_item',
      priority: 'high',
      status: 'resolved',
      assignedTo: 'Amit Patel',
      createdAt: '2024-08-13 16:00',
      lastUpdated: '2024-08-13 18:15',
      attachments: ['wrong_milk.jpg'],
      tags: ['wrong_item', 'replacement']
    }
  ]);

  const [returns] = useState([
    {
      id: 'RET123456789',
      customerName: 'Sarah Wilson',
      customerPhone: '+91 98765 76543',
      customerEmail: 'sarah.wilson@email.com',
      orderId: 'ZEGGO111111111',
      reason: 'Product damaged during delivery',
      description: 'The strawberries were crushed and leaking juice.',
      status: 'pending_approval',
      requestedAt: '2024-08-13 17:00',
      items: [
        { name: 'Fresh Organic Strawberries', quantity: 1, price: 120, reason: 'Damaged' }
      ],
      totalAmount: 120,
      pickupRequested: true,
      pickupAddress: '123 Main Street, Mumbai 400001',
      pickupDate: '2024-08-14',
      pickupTime: '10:00 AM - 2:00 PM'
    },
    {
      id: 'RET987654321',
      customerName: 'David Brown',
      customerPhone: '+91 98765 87654',
      customerEmail: 'david.brown@email.com',
      orderId: 'ZEGGO222222222',
      reason: 'Wrong size received',
      description: 'I ordered 500g but received 250g package.',
      status: 'approved',
      requestedAt: '2024-08-13 16:30',
      items: [
        { name: 'Organic Sweet Potatoes', quantity: 1, price: 70, reason: 'Wrong Size' }
      ],
      totalAmount: 70,
      pickupRequested: false,
      refundMethod: 'UPI',
      refundStatus: 'processing'
    }
  ]);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return 'bg-red-100 text-red-800';
      case 'in_progress': return 'bg-yellow-100 text-yellow-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      case 'closed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'product_quality': return <FaBox className="text-lg" />;
      case 'delivery': return <FaTruck className="text-lg" />;
      case 'wrong_item': return <FaExclamationTriangle className="text-lg" />;
      case 'payment': return <FaMoneyBillWave className="text-lg" />;
      default: return <FaTicketAlt className="text-lg" />;
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'product_quality': return 'text-green-600 bg-green-100';
      case 'delivery': return 'text-blue-600 bg-blue-100';
      case 'wrong_item': return 'text-red-600 bg-red-100';
      case 'payment': return 'text-purple-600 bg-purple-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50">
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
                <h1 className="text-3xl font-bold text-gray-900">Support & Returns</h1>
                <p className="text-gray-600">Manage customer support and returns</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">{supportTickets.filter(t => t.status === 'open').length}</div>
                <div className="text-sm text-gray-600">Open Tickets</div>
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
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <FaTicketAlt className="text-2xl text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Open Tickets</p>
                <p className="text-2xl font-bold text-gray-900">
                  {supportTickets.filter(t => t.status === 'open').length}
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
                <p className="text-sm text-gray-600">In Progress</p>
                <p className="text-2xl font-bold text-gray-900">
                  {supportTickets.filter(t => t.status === 'in_progress').length}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-soft p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <FaCheck className="text-2xl text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Resolved</p>
                <p className="text-2xl font-bold text-gray-900">
                  {supportTickets.filter(t => t.status === 'resolved').length}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-2xl p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <FaBox className="text-2xl text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Pending Returns</p>
                <p className="text-2xl font-bold text-gray-900">
                  {returns.filter(r => r.status === 'pending_approval').length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-soft p-6 mb-8">
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl">
            {[
              { id: 'tickets', label: 'Support Tickets', icon: FaTicketAlt },
              { id: 'returns', label: 'Returns', icon: FaBox },
              { id: 'faq', label: 'FAQ Management', icon: FaComments },
              { id: 'analytics', label: 'Support Analytics', icon: FaStar }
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
        {activeTab === 'tickets' && (
          <div className="space-y-6">
            {supportTickets.map((ticket) => (
              <div key={ticket.id} className="bg-white rounded-2xl shadow-soft overflow-hidden">
                {/* Ticket Header */}
                <div className="bg-gradient-to-r from-red-50 to-orange-50 px-6 py-4 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(ticket.status)}`}>
                          <span className="capitalize">{ticket.status.replace('_', ' ')}</span>
                        </span>
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(ticket.priority)}`}>
                          <FaExclamationTriangle className="text-xs" />
                          <span className="ml-1 capitalize">{ticket.priority}</span>
                        </span>
                      </div>
                      <div className="text-sm text-gray-600">
                        <span className="font-medium">Ticket ID:</span> {ticket.id}
                      </div>
                      <div className="text-sm text-gray-600">
                        <span className="font-medium">Order:</span> {ticket.orderId}
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-lg font-bold text-gray-900">{ticket.subject}</div>
                      <div className="text-sm text-gray-600">{ticket.createdAt}</div>
                    </div>
                  </div>
                </div>

                {/* Ticket Details */}
                <div className="p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                    {/* Customer Info */}
                    <div className="bg-gray-50 rounded-xl p-4">
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
                        <FaUser className="text-green-500" />
                        <span>Customer Details</span>
                      </h4>
                      <div className="space-y-2 text-sm">
                        <p><span className="font-medium">Name:</span> {ticket.customerName}</p>
                        <p><span className="font-medium">Phone:</span> {ticket.customerPhone}</p>
                        <p><span className="font-medium">Email:</span> {ticket.customerEmail}</p>
                      </div>
                    </div>
                    
                    {/* Ticket Info */}
                    <div className="bg-blue-50 rounded-xl p-4">
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
                        <FaTicketAlt className="text-blue-500" />
                        <span>Ticket Details</span>
                      </h4>
                      <div className="space-y-2 text-sm">
                        <p><span className="font-medium">Category:</span> 
                          <span className={`ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(ticket.category)}`}>
                            {getCategoryIcon(ticket.category)}
                            <span className="ml-1 capitalize">{ticket.category.replace('_', ' ')}</span>
                          </span>
                        </p>
                        <p><span className="font-medium">Assigned To:</span> {ticket.assignedTo}</p>
                        <p><span className="font-medium">Last Updated:</span> {ticket.lastUpdated}</p>
                      </div>
                    </div>
                    
                    {/* Tags */}
                    <div className="bg-green-50 rounded-xl p-4">
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
                        <FaTag className="text-green-500" />
                        <span>Tags</span>
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {ticket.tags.map((tag, index) => (
                          <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Description</h4>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-gray-700">{ticket.description}</p>
                    </div>
                  </div>

                  {/* Attachments */}
                  {ticket.attachments.length > 0 && (
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Attachments</h4>
                      <div className="flex space-x-3">
                        {ticket.attachments.map((attachment, index) => (
                          <div key={index} className="bg-gray-50 rounded-lg p-3">
                            <p className="text-sm text-gray-600">{attachment}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3">
                    <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                      <FaEye className="text-sm" />
                      <span>View Details</span>
                    </button>
                    
                    <button className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                      <FaReply className="text-sm" />
                      <span>Reply</span>
                    </button>
                    
                    <button className="flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                      <FaEdit className="text-sm" />
                      <span>Update Status</span>
                    </button>
                    
                    <button className="flex items-center space-x-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors">
                      <FaPhone className="text-sm" />
                      <span>Call Customer</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'returns' && (
          <div className="space-y-6">
            {returns.map((returnItem) => (
              <div key={returnItem.id} className="bg-white rounded-2xl shadow-soft overflow-hidden">
                {/* Return Header */}
                <div className="bg-gradient-to-r from-blue-50 to-green-50 px-6 py-4 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          returnItem.status === 'pending_approval' ? 'bg-yellow-100 text-yellow-800' :
                          returnItem.status === 'approved' ? 'bg-green-100 text-green-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          <span className="capitalize">{returnItem.status.replace('_', ' ')}</span>
                        </span>
                      </div>
                      <div className="text-sm text-gray-600">
                        <span className="font-medium">Return ID:</span> {returnItem.id}
                      </div>
                      <div className="text-sm text-gray-600">
                        <span className="font-medium">Order:</span> {returnItem.orderId}
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-lg font-bold text-gray-900">₹{returnItem.totalAmount}</div>
                      <div className="text-sm text-gray-600">{returnItem.requestedAt}</div>
                    </div>
                  </div>
                </div>

                {/* Return Details */}
                <div className="p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                    {/* Customer Info */}
                    <div className="bg-gray-50 rounded-xl p-4">
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
                        <FaUser className="text-green-500" />
                        <span>Customer Details</span>
                      </h4>
                      <div className="space-y-2 text-sm">
                        <p><span className="font-medium">Name:</span> {returnItem.customerName}</p>
                        <p><span className="font-medium">Phone:</span> {returnItem.customerPhone}</p>
                        <p><span className="font-medium">Email:</span> {returnItem.customerEmail}</p>
                      </div>
                    </div>
                    
                    {/* Return Info */}
                    <div className="bg-blue-50 rounded-xl p-4">
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
                        <FaBox className="text-blue-500" />
                        <span>Return Details</span>
                      </h4>
                      <div className="space-y-2 text-sm">
                        <p><span className="font-medium">Reason:</span> {returnItem.reason}</p>
                        <p><span className="font-medium">Total Amount:</span> ₹{returnItem.totalAmount}</p>
                        <p><span className="font-medium">Pickup Requested:</span> {returnItem.pickupRequested ? 'Yes' : 'No'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Return Items</h4>
                    <div className="space-y-3">
                      {returnItem.items.map((item, index) => (
                        <div key={index} className="bg-gray-50 rounded-lg p-4">
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="font-medium text-gray-900">{item.name}</p>
                              <p className="text-sm text-gray-600">Qty: {item.quantity} • Price: ₹{item.price}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-gray-900">₹{item.price * item.quantity}</p>
                              <p className="text-sm text-red-600">{item.reason}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Description</h4>
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-gray-700">{returnItem.description}</p>
                    </div>
                  </div>

                  {/* Pickup Details */}
                  {returnItem.pickupRequested && (
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Pickup Details</h4>
                      <div className="bg-green-50 rounded-xl p-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <p className="font-medium text-gray-900">Address</p>
                            <p className="text-gray-600">{returnItem.pickupAddress}</p>
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">Pickup Time</p>
                            <p className="text-gray-600">{returnItem.pickupDate} • {returnItem.pickupTime}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3">
                    <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                      <FaEye className="text-sm" />
                      <span>View Details</span>
                    </button>
                    
                    {returnItem.status === 'pending_approval' && (
                      <>
                        <button className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                          <FaCheck className="text-sm" />
                          <span>Approve Return</span>
                        </button>
                        <button className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors">
                          <FaTimes className="text-sm" />
                          <span>Reject Return</span>
                        </button>
                      </>
                    )}
                    
                    {returnItem.status === 'approved' && returnItem.pickupRequested && (
                      <button className="flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                        <FaTruck className="text-sm" />
                        <span>Schedule Pickup</span>
                      </button>
                    )}
                    
                    <button className="flex items-center space-x-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors">
                      <FaDownload className="text-sm" />
                      <span>Download Report</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'faq' && (
          <div className="bg-white rounded-2xl shadow-soft p-8 text-center">
            <div className="text-6xl mb-4">❓</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">FAQ Management</h3>
            <p className="text-gray-600 mb-8">Create and manage frequently asked questions</p>
            <button className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors">
              Coming Soon
            </button>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="bg-white rounded-2xl shadow-soft p-8 text-center">
            <div className="text-6xl mb-4">📊</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Support Analytics</h3>
            <p className="text-gray-600 mb-8">Detailed analytics and insights for support operations</p>
            <button className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors">
              Coming Soon
            </button>
          </div>
        )}
      </div>
    </div>
  );
} 