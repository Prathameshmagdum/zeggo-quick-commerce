import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaTruck, FaMapMarkerAlt, FaClock, FaCheck, FaTimes, FaRoute, FaWarehouse, FaBox, FaUser, FaPhone, FaEnvelope, FaSearch, FaFilter, FaSort, FaDownload, FaEye, FaEdit, FaPlus, FaCalendar, FaLocationArrow } from 'react-icons/fa';

export default function ShippingManagementScreen() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('tracking');
  const [loading, setLoading] = useState(false);

  // Mock shipping data
  const [shipments] = useState([
    {
      id: 'TRK123456789',
      orderId: 'ZEGGO123456789',
      customerName: 'John Doe',
      customerPhone: '+91 98765 43210',
      customerAddress: '123 Main Street, Mumbai 400001',
      status: 'in_transit',
      currentLocation: 'Mumbai Distribution Center',
      estimatedDelivery: '15-20 minutes',
      actualDelivery: null,
      driverName: 'Rajesh Kumar',
      driverPhone: '+91 98765 12345',
      vehicleNumber: 'MH-01-AB-1234',
      pickupTime: '2024-08-13 14:30',
      lastUpdate: '2024-08-13 15:45',
      items: [
        { name: 'Fresh Organic Tomatoes', quantity: 2, weight: '1kg' },
        { name: 'Organic Sweet Potatoes', quantity: 1, weight: '500g' }
      ],
      totalWeight: '1.5kg',
      shippingMethod: 'Standard Delivery',
      shippingCost: 0,
      specialInstructions: 'Handle with care - Fresh produce'
    },
    {
      id: 'TRK987654321',
      orderId: 'ZEGGO987654321',
      customerName: 'Jane Smith',
      customerPhone: '+91 98765 54321',
      customerAddress: '456 Park Avenue, Mumbai 400002',
      status: 'delivered',
      currentLocation: 'Delivered to Customer',
      estimatedDelivery: '10-15 minutes',
      actualDelivery: '2024-08-13 16:20',
      driverName: 'Amit Patel',
      driverPhone: '+91 98765 23456',
      vehicleNumber: 'MH-01-CD-5678',
      pickupTime: '2024-08-13 15:00',
      lastUpdate: '2024-08-13 16:20',
      items: [
        { name: 'Fresh Organic Strawberries', quantity: 1, weight: '250g' },
        { name: 'Organic Green Apples', quantity: 1, weight: '500g' }
      ],
      totalWeight: '750g',
      shippingMethod: 'Express Delivery',
      shippingCost: 20,
      specialInstructions: 'Keep refrigerated'
    }
  ]);

  const [warehouses] = useState([
    {
      id: 'WH001',
      name: 'Mumbai Central Warehouse',
      location: 'Mumbai, Maharashtra',
      capacity: '1000 sq ft',
      currentInventory: '85%',
      manager: 'Priya Sharma',
      phone: '+91 98765 11111',
      status: 'active',
      lastUpdated: '2024-08-13 16:00'
    },
    {
      id: 'WH002',
      name: 'Pune Distribution Center',
      location: 'Pune, Maharashtra',
      capacity: '800 sq ft',
      currentInventory: '72%',
      manager: 'Rahul Verma',
      phone: '+91 98765 22222',
      status: 'active',
      lastUpdated: '2024-08-13 15:30'
    }
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'in_transit': return 'bg-blue-100 text-blue-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending': return <FaClock className="text-sm" />;
      case 'in_transit': return <FaTruck className="text-sm" />;
      case 'delivered': return <FaCheck className="text-sm" />;
      case 'failed': return <FaTimes className="text-sm" />;
      default: return <FaClock className="text-sm" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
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
                <h1 className="text-3xl font-bold text-gray-900">Shipping Management</h1>
                <p className="text-gray-600">Track deliveries and manage logistics</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{shipments.length}</div>
                <div className="text-sm text-gray-600">Active Shipments</div>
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
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <FaTruck className="text-2xl text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">In Transit</p>
                <p className="text-2xl font-bold text-gray-900">
                  {shipments.filter(s => s.status === 'in_transit').length}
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
                <p className="text-sm text-gray-600">Delivered Today</p>
                <p className="text-2xl font-bold text-gray-900">
                  {shipments.filter(s => s.status === 'delivered').length}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-soft p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <FaWarehouse className="text-2xl text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Active Warehouses</p>
                <p className="text-2xl font-bold text-gray-900">{warehouses.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-2xl p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                <FaRoute className="text-2xl text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">On Route</p>
                <p className="text-2xl font-bold text-gray-900">
                  {shipments.filter(s => s.status === 'in_transit').length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-soft p-6 mb-8">
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl">
            {[
              { id: 'tracking', label: 'Shipment Tracking', icon: FaTruck },
              { id: 'warehouses', label: 'Warehouse Management', icon: FaWarehouse },
              { id: 'drivers', label: 'Driver Management', icon: FaUser },
              { id: 'analytics', label: 'Shipping Analytics', icon: FaRoute }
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
        {activeTab === 'tracking' && (
          <div className="space-y-6">
            {shipments.map((shipment) => (
              <div key={shipment.id} className="bg-white rounded-2xl shadow-soft overflow-hidden">
                {/* Shipment Header */}
                <div className="bg-gradient-to-r from-blue-50 to-green-50 px-6 py-4 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(shipment.status)}`}>
                          {getStatusIcon(shipment.status)}
                          <span className="ml-1 capitalize">{shipment.status.replace('_', ' ')}</span>
                        </span>
                      </div>
                      <div className="text-sm text-gray-600">
                        <span className="font-medium">Tracking ID:</span> {shipment.id}
                      </div>
                      <div className="text-sm text-gray-600">
                        <span className="font-medium">Order:</span> {shipment.orderId}
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-lg font-bold text-gray-900">{shipment.shippingMethod}</div>
                      <div className="text-sm text-gray-600">₹{shipment.shippingCost === 0 ? 'FREE' : shipment.shippingCost}</div>
                    </div>
                  </div>
                </div>

                {/* Shipment Details */}
                <div className="p-6">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                    {/* Customer Info */}
                    <div className="bg-gray-50 rounded-xl p-4">
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
                        <FaUser className="text-green-500" />
                        <span>Customer Details</span>
                      </h4>
                      <div className="space-y-2 text-sm">
                        <p><span className="font-medium">Name:</span> {shipment.customerName}</p>
                        <p><span className="font-medium">Phone:</span> {shipment.customerPhone}</p>
                        <p><span className="font-medium">Address:</span> {shipment.customerAddress}</p>
                      </div>
                    </div>
                    
                    {/* Driver Info */}
                    <div className="bg-blue-50 rounded-xl p-4">
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
                        <FaTruck className="text-blue-500" />
                        <span>Driver Details</span>
                      </h4>
                      <div className="space-y-2 text-sm">
                        <p><span className="font-medium">Name:</span> {shipment.driverName}</p>
                        <p><span className="font-medium">Phone:</span> {shipment.driverPhone}</p>
                        <p><span className="font-medium">Vehicle:</span> {shipment.vehicleNumber}</p>
                      </div>
                    </div>
                    
                    {/* Shipment Info */}
                    <div className="bg-green-50 rounded-xl p-4">
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center space-x-2">
                        <FaBox className="text-green-500" />
                        <span>Shipment Details</span>
                      </h4>
                      <div className="space-y-2 text-sm">
                        <p><span className="font-medium">Weight:</span> {shipment.totalWeight}</p>
                        <p><span className="font-medium">Pickup:</span> {shipment.pickupTime}</p>
                        <p><span className="font-medium">ETA:</span> {shipment.estimatedDelivery}</p>
                      </div>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Items in Shipment</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {shipment.items.map((item, index) => (
                        <div key={index} className="bg-gray-50 rounded-lg p-3">
                          <p className="font-medium text-gray-900">{item.name}</p>
                          <p className="text-sm text-gray-600">Qty: {item.quantity} • Weight: {item.weight}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tracking Timeline */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Tracking Timeline</h4>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">Order Confirmed</p>
                          <p className="text-sm text-gray-600">{shipment.pickupTime}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">Picked up by Driver</p>
                          <p className="text-sm text-gray-600">{shipment.pickupTime}</p>
                        </div>
                      </div>
                      
                      {shipment.status === 'in_transit' && (
                        <div className="flex items-center space-x-4">
                          <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                          <div className="flex-1">
                            <p className="font-medium text-gray-900">In Transit</p>
                            <p className="text-sm text-gray-600">Current Location: {shipment.currentLocation}</p>
                            <p className="text-sm text-gray-600">Last Update: {shipment.lastUpdate}</p>
                          </div>
                        </div>
                      )}
                      
                      {shipment.status === 'delivered' && (
                        <div className="flex items-center space-x-4">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <div className="flex-1">
                            <p className="font-medium text-gray-900">Delivered</p>
                            <p className="text-sm text-gray-600">{shipment.actualDelivery}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3">
                    <button className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                      <FaEye className="text-sm" />
                      <span>Live Track</span>
                    </button>
                    
                    <button className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                      <FaPhone className="text-sm" />
                      <span>Call Driver</span>
                    </button>
                    
                    <button className="flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                      <FaEdit className="text-sm" />
                      <span>Update Status</span>
                    </button>
                    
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

        {activeTab === 'warehouses' && (
          <div className="space-y-6">
            {warehouses.map((warehouse) => (
              <div key={warehouse.id} className="bg-white rounded-2xl shadow-soft p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{warehouse.name}</h3>
                    <p className="text-gray-600">{warehouse.location}</p>
                  </div>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                    warehouse.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {warehouse.status}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-gray-50 rounded-xl p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Capacity</h4>
                    <p className="text-2xl font-bold text-blue-600">{warehouse.capacity}</p>
                  </div>
                  
                  <div className="bg-green-50 rounded-xl p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Inventory</h4>
                    <p className="text-2xl font-bold text-green-600">{warehouse.currentInventory}</p>
                  </div>
                  
                  <div className="bg-purple-50 rounded-xl p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Manager</h4>
                    <p className="text-lg font-medium text-purple-600">{warehouse.manager}</p>
                    <p className="text-sm text-gray-600">{warehouse.phone}</p>
                  </div>
                </div>
                
                <div className="mt-6 flex justify-between items-center">
                  <p className="text-sm text-gray-500">Last Updated: {warehouse.lastUpdated}</p>
                  <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                    Manage Warehouse
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'drivers' && (
          <div className="bg-white rounded-2xl shadow-soft p-8 text-center">
            <div className="text-6xl mb-4">🚛</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Driver Management</h3>
            <p className="text-gray-600 mb-8">Manage driver assignments, routes, and performance tracking</p>
            <button className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors">
              Coming Soon
            </button>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="bg-white rounded-2xl shadow-soft p-8 text-center">
            <div className="text-6xl mb-4">📊</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Shipping Analytics</h3>
            <p className="text-gray-600 mb-8">Detailed analytics and insights for shipping operations</p>
            <button className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors">
              Coming Soon
            </button>
          </div>
        )}
      </div>
    </div>
  );
} 