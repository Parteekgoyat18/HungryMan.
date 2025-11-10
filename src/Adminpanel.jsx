import React, { useState } from 'react';
import { Calendar, Users, Utensils, Settings, LogOut, Menu, X, Eye, Check, Trash2, Plus, Edit, Search, TrendingUp, DollarSign, Clock, Star, Bell, User, ChevronDown, Filter, Download } from 'lucide-react';

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  const [reservations, setReservations] = useState([
    { id: 1, name: 'Rahul Sharma', email: 'rahul@email.com', phone: '+91 98765 43210', date: '2025-10-25', time: '19:00', guests: 4, tableType: 'Window Side Table', status: 'pending', specialRequests: 'Birthday celebration', avatar: 'RS' },
    { id: 2, name: 'Priya Patel', email: 'priya@email.com', phone: '+91 98765 43211', date: '2025-10-26', time: '20:00', guests: 2, tableType: 'Corner Table', status: 'confirmed', specialRequests: '', avatar: 'PP' },
    { id: 3, name: 'Amit Kumar', email: 'amit@email.com', phone: '+91 98765 43212', date: '2025-10-27', time: '19:30', guests: 6, tableType: 'Family Table (Large)', status: 'pending', specialRequests: 'Family dinner', avatar: 'AK' },
    { id: 4, name: 'Sneha Singh', email: 'sneha@email.com', phone: '+91 98765 43213', date: '2025-10-28', time: '18:30', guests: 3, tableType: 'Outdoor Seating', status: 'confirmed', specialRequests: '', avatar: 'SS' }
  ]);

  const [menuItems, setMenuItems] = useState([
    { id: 1, name: 'Butter Naan', price: 120, category: 'Bread', available: true, orders: 245 },
    { id: 2, name: 'Dal Makhni', price: 280, category: 'Main Course', available: true, orders: 189 },
    { id: 3, name: 'Chicken Biryani', price: 350, category: 'Main Course', available: true, orders: 312 },
    { id: 4, name: 'Paneer Tikka', price: 250, category: 'Starter', available: true, orders: 156 },
    { id: 5, name: 'Butter Chicken', price: 380, category: 'Main Course', available: true, orders: 278 },
    { id: 6, name: 'Chole Bhature', price: 180, category: 'Main Course', available: false, orders: 134 }
  ]);

  const [showAddMenu, setShowAddMenu] = useState(false);
  const [newMenuItem, setNewMenuItem] = useState({ name: '', price: '', category: '' });
  const [searchQuery, setSearchQuery] = useState('');

  const updateReservationStatus = (id, status) => {
    setReservations(reservations.map(res => 
      res.id === id ? { ...res, status } : res
    ));
  };

  const deleteReservation = (id) => {
    setReservations(reservations.filter(res => res.id !== id));
  };

  const toggleMenuAvailability = (id) => {
    setMenuItems(menuItems.map(item => 
      item.id === id ? { ...item, available: !item.available } : item
    ));
  };

  const deleteMenuItem = (id) => {
    setMenuItems(menuItems.filter(item => item.id !== id));
  };

  const addMenuItem = () => {
    if (newMenuItem.name && newMenuItem.price && newMenuItem.category) {
      setMenuItems([...menuItems, {
        id: menuItems.length + 1,
        name: newMenuItem.name,
        price: parseInt(newMenuItem.price),
        category: newMenuItem.category,
        available: true,
        orders: 0
      }]);
      setNewMenuItem({ name: '', price: '', category: '' });
      setShowAddMenu(false);
    }
  };

  const stats = {
    totalReservations: reservations.length,
    pendingReservations: reservations.filter(r => r.status === 'pending').length,
    confirmedReservations: reservations.filter(r => r.status === 'confirmed').length,
    totalMenuItems: menuItems.length,
    availableItems: menuItems.filter(m => m.available).length,
    todayRevenue: '₹45,678',
    totalOrders: menuItems.reduce((sum, item) => sum + item.orders, 0),
    avgRating: 4.8
  };

  const recentActivity = [
    { type: 'reservation', text: 'New reservation from Rahul Sharma', time: '5 min ago' },
    { type: 'order', text: 'Order #1234 completed', time: '12 min ago' },
    { type: 'review', text: 'New 5-star review received', time: '1 hour ago' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-orange-50 to-gray-50">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-72' : 'w-20'} bg-white shadow-2xl transition-all duration-300 fixed h-full z-50 border-r border-gray-200`}>
        <div className="p-6 flex items-center justify-between border-b border-gray-200">
          {sidebarOpen && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                <Utensils className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">Hungry Man</h1>
                <p className="text-xs text-gray-500">Admin Panel</p>
              </div>
            </div>
          )}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-gray-100 rounded-lg transition">
            {sidebarOpen ? <X className="w-5 h-5 text-gray-600" /> : <Menu className="w-5 h-5 text-gray-600" />}
          </button>
        </div>

        <nav className="mt-6 px-3">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl mb-2 transition ${activeTab === 'dashboard' ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg shadow-orange-200' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            <TrendingUp className="w-5 h-5" />
            {sidebarOpen && <span className="font-medium">Dashboard</span>}
          </button>
          <button
            onClick={() => setActiveTab('reservations')}
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl mb-2 transition ${activeTab === 'reservations' ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg shadow-orange-200' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            <Calendar className="w-5 h-5" />
            {sidebarOpen && <span className="font-medium">Reservations</span>}
            {sidebarOpen && stats.pendingReservations > 0 && (
              <span className="ml-auto bg-red-500 text-white text-xs px-2 py-1 rounded-full">{stats.pendingReservations}</span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('menu')}
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl mb-2 transition ${activeTab === 'menu' ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg shadow-orange-200' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            <Utensils className="w-5 h-5" />
            {sidebarOpen && <span className="font-medium">Menu Items</span>}
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl mb-2 transition ${activeTab === 'settings' ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg shadow-orange-200' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            <Settings className="w-5 h-5" />
            {sidebarOpen && <span className="font-medium">Settings</span>}
          </button>
        </nav>

        {sidebarOpen && (
          <div className="absolute bottom-6 left-0 right-0 px-6">
            <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-50 rounded-xl transition text-red-600">
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className={`${sidebarOpen ? 'ml-72' : 'ml-20'} transition-all duration-300`}>
        {/* Top Header */}
        <div className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
          <div className="px-8 py-4 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                {activeTab === 'dashboard' ? 'Dashboard Overview' : 
                 activeTab === 'reservations' ? 'Reservations' : 
                 activeTab === 'menu' ? 'Menu Management' : 'Settings'}
              </h2>
              <p className="text-sm text-gray-500 mt-1">Welcome back, Admin!</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none w-64"
                />
              </div>
              <button className="relative p-2.5 hover:bg-gray-100 rounded-xl transition">
                <Bell className="w-6 h-6 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">Admin</p>
                  <p className="text-xs text-gray-500">Super Admin</p>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        {activeTab === 'dashboard' && (
          <div className="p-8">
            {/* Stats Grid */}
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition group">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                </div>
                <p className="text-gray-500 text-sm mb-1">Total Reservations</p>
                <p className="text-3xl font-bold text-gray-800">{stats.totalReservations}</p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition group">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition">
                    <DollarSign className="w-6 h-6 text-white" />
                  </div>
                </div>
                <p className="text-gray-500 text-sm mb-1">Today's Revenue</p>
                <p className="text-3xl font-bold text-gray-800">{stats.todayRevenue}</p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition group">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition">
                    <Utensils className="w-6 h-6 text-white" />
                  </div>
                </div>
                <p className="text-gray-500 text-sm mb-1">Total Orders</p>
                <p className="text-3xl font-bold text-gray-800">{stats.totalOrders}</p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition group">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                </div>
                <p className="text-gray-500 text-sm mb-1">Average Rating</p>
                <p className="text-3xl font-bold text-gray-800">{stats.avgRating}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Recent Reservations */}
              <div className="md:col-span-2 bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-gray-800">Recent Reservations</h3>
                  <button className="text-orange-600 text-sm font-medium hover:underline">View All</button>
                </div>
                <div className="space-y-4">
                  {reservations.slice(0, 4).map((res) => (
                    <div key={res.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center text-white font-semibold">
                          {res.avatar}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800">{res.name}</p>
                          <p className="text-sm text-gray-500">{res.date} at {res.time}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-800">{res.guests} Guests</p>
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mt-1 ${
                          res.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {res.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Activity Feed */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-6">Recent Activity</h3>
                <div className="space-y-4">
                  {recentActivity.map((activity, idx) => (
                    <div key={idx} className="flex gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        activity.type === 'reservation' ? 'bg-blue-100' :
                        activity.type === 'order' ? 'bg-green-100' : 'bg-yellow-100'
                      }`}>
                        {activity.type === 'reservation' && <Calendar className="w-5 h-5 text-blue-600" />}
                        {activity.type === 'order' && <Utensils className="w-5 h-5 text-green-600" />}
                        {activity.type === 'review' && <Star className="w-5 h-5 text-yellow-600" />}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-800 font-medium">{activity.text}</p>
                        <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Popular Dishes */}
            <div className="mt-6 bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-6">Popular Dishes</h3>
              <div className="grid md:grid-cols-3 gap-4">
                {menuItems.sort((a, b) => b.orders - a.orders).slice(0, 3).map((item) => (
                  <div key={item.id} className="p-4 bg-gradient-to-br from-orange-50 to-red-50 rounded-xl border border-orange-200">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-gray-800">{item.name}</h4>
                      <span className="text-orange-600 font-bold">₹{item.price}</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{item.category}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">{item.orders} orders</span>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-semibold text-gray-800">4.8</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Reservations Content */}
        {activeTab === 'reservations' && (
          <div className="p-8">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Search className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search reservations..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none w-80"
                    />
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition">
                    <Filter className="w-5 h-5 text-gray-600" />
                    <span className="font-medium text-gray-700">Filter</span>
                  </button>
                </div>
                <button className="flex items-center gap-2 bg-gradient-to-r from-orange-600 to-red-600 text-white px-6 py-2.5 rounded-xl hover:shadow-lg transition">
                  <Download className="w-5 h-5" />
                  Export
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Customer</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Contact</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Date & Time</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Guests</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Table</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {reservations.map((res) => (
                      <tr key={res.id} className="hover:bg-gray-50 transition">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                              {res.avatar}
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900">{res.name}</div>
                              {res.specialRequests && (
                                <div className="text-xs text-gray-500 mt-1">🎉 {res.specialRequests}</div>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">{res.phone}</div>
                          <div className="text-xs text-gray-500">{res.email}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm font-medium text-gray-900">{res.date}</div>
                          <div className="text-xs text-gray-500">{res.time}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-gray-400" />
                            <span className="text-sm font-medium text-gray-900">{res.guests}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-gray-700">{res.tableType}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                            res.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                            res.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-blue-100 text-blue-700'
                          }`}>
                            {res.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            {res.status === 'pending' && (
                              <button
                                onClick={() => updateReservationStatus(res.id, 'confirmed')}
                                className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition shadow-sm"
                                title="Confirm"
                              >
                                <Check className="w-4 h-4" />
                              </button>
                            )}
                            <button
                              onClick={() => deleteReservation(res.id)}
                              className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition shadow-sm"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Menu Content */}
        {activeTab === 'menu' && (
          <div className="p-8">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-200 flex justify-between items-center">
                <h3 className="text-xl font-bold text-gray-800">Menu Items</h3>
                <button
                  onClick={() => setShowAddMenu(true)}
                  className="flex items-center gap-2 bg-gradient-to-r from-orange-600 to-red-600 text-white px-6 py-2.5 rounded-xl hover:shadow-lg transition"
                >
                  <Plus className="w-5 h-5" />
                  Add New Item
                </button>
              </div>

              {showAddMenu && (
                <div className="p-6 bg-gradient-to-br from-orange-50 to-red-50 border-b border-orange-200">
                  <h4 className="font-semibold text-gray-800 mb-4">Add New Menu Item</h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <input
                      type="text"
                      placeholder="Item Name"
                      value={newMenuItem.name}
                      onChange={(e) => setNewMenuItem({...newMenuItem, name: e.target.value})}
                      className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none"
                    />
                    <input
                      type="number"
                      placeholder="Price (₹)"
                      value={newMenuItem.price}
                      onChange={(e) => setNewMenuItem({...newMenuItem, price: e.target.value})}
                      className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none"
                    />
                    <select
                      value={newMenuItem.category}
                      onChange={(e) => setNewMenuItem({...newMenuItem, category: e.target.value})}
                      className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none bg-white"
                    >
                      <option value="">Select Category</option>
                      <option value="Starter">Starter</option>
                      <option value="Main Course">Main Course</option>
                      <option value="Bread">Bread</option>
                      <option value="Dessert">Dessert</option>
                      <option value="Beverage">Beverage</option>
                    </select>
                  </div>
                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={addMenuItem}
                      className="bg-green-600 text-white px-6 py-2.5 rounded-xl hover:bg-green-700 transition font-medium"
                    >
                      Add Item
                    </button>
                    <button
                      onClick={() => {
                        setShowAddMenu(false);
                        setNewMenuItem({ name: '', price: '', category: '' });
                      }}
                      className="bg-gray-500 text-white px-6 py-2.5 rounded-xl hover:bg-gray-600 transition font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              <div className="p-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {menuItems.map((item) => (
                    <div key={item.id} className="bg-gradient-to-br from-gray-50 to-orange-50 rounded-2xl p-6 border border-gray-200 hover:shadow-xl transition group">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h4 className="font-bold text-gray-900 text-lg mb-1">{item.name}</h4>
                          <span className="inline-block px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-semibold">
                            {item.category}
                          </span>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          item.available ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {item.available ? 'Available' : 'Out of Stock'}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-2xl font-bold text-orange-600">₹{item.price}</div>
                        <div className="text-sm text-gray-600">
                          <span className="font-semibold">{item.orders}</span> orders
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => toggleMenuAvailability(item.id)}
                          className={`flex-1 py-2.5 rounded-xl font-medium transition ${
                            item.available 
                              ? 'bg-yellow-500 text-white hover:bg-yellow-600' 
                              : 'bg-green-500 text-white hover:bg-green-600'
                          }`}
                        >
                          {item.available ? 'Mark Unavailable' : 'Mark Available'}
                        </button>
                        <button
                          onClick={() => deleteMenuItem(item.id)}
                          className="p-2.5 bg-red-500 text-white rounded-xl hover:bg-red-600 transition"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Settings Content */}
        {activeTab === 'settings' && (
          <div className="p-8">
            <div className="max-w-4xl">
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-8">Restaurant Settings</h3>
                
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Restaurant Name</label>
                      <input
                        type="text"
                        defaultValue="Hungry Man"
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Contact Phone</label>
                      <input
                        type="text"
                        defaultValue="+91 98765 43210"
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Email Address</label>
                      <input
                        type="email"
                        defaultValue="info@hungryman.com"
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Website</label>
                      <input
                        type="text"
                        defaultValue="www.hungryman.com"
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">Restaurant Address</label>
                    <textarea
                      rows="3"
                      defaultValue="123 Spice Street, Mumbai, Maharashtra 400001"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Opening Time</label>
                      <input
                        type="time"
                        defaultValue="12:00"
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">Closing Time</label>
                      <input
                        type="time"
                        defaultValue="23:00"
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">About Restaurant</label>
                    <textarea
                      rows="4"
                      defaultValue="Hungry Man is your destination for authentic Indian cuisine. We serve delicious traditional dishes made with fresh ingredients and lots of love."
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition"
                    />
                  </div>

                  <div className="pt-4 flex gap-4">
                    <button className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-8 py-3 rounded-xl hover:shadow-lg transition font-semibold">
                      Save Changes
                    </button>
                    <button className="bg-gray-200 text-gray-700 px-8 py-3 rounded-xl hover:bg-gray-300 transition font-semibold">
                      Cancel
                    </button>
                  </div>
                </div>
              </div>

              {/* Danger Zone */}
              <div className="mt-6 bg-red-50 rounded-2xl border-2 border-red-200 p-8">
                <h3 className="text-xl font-bold text-red-700 mb-2">Danger Zone</h3>
                <p className="text-gray-700 mb-4">Clear all restaurant data. This action cannot be undone.</p>
                <button className="bg-red-600 text-white px-6 py-3 rounded-xl hover:bg-red-700 transition font-semibold">
                  Clear All Data
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}