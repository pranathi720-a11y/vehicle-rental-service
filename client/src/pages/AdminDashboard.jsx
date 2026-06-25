import React, { useState, useEffect } from 'react';
import { apiCall } from '../services/api';
import { BarChart3, Car, Calendar, Users, DollarSign, Plus, Edit2, Trash2, ShieldCheck, X, Check, RefreshCw } from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('stats');
  const [stats, setStats] = useState({ totalRevenue: 0, totalVehicles: 0, totalBookings: 0, totalUsers: 0 });
  const [vehicles, setVehicles] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Forms and Modals state
  const [showVehicleForm, setShowVehicleForm] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null);
  const [vehicleFormData, setVehicleFormData] = useState({
    name: '',
    brand: '',
    category: 'Electric',
    pricePerDay: '',
    location: '',
    description: '',
    image: '',
    availability: true,
    fuel: 'Gasoline',
    transmission: 'Automatic',
    seats: '5'
  });

  const loadData = async () => {
    setLoading(true);
    try {
      const statsRes = await apiCall('get', '/admin/stats');
      setStats(statsRes);

      const vehiclesRes = await apiCall('get', '/vehicles');
      setVehicles(vehiclesRes);

      const bookingsRes = await apiCall('get', '/bookings');
      setBookings(bookingsRes);

      const usersRes = await apiCall('get', '/admin/users');
      setUsers(usersRes);
    } catch (err) {
      console.error('Error loading admin dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setVehicleFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Add / Edit Vehicle
  const handleVehicleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formattedData = {
        ...vehicleFormData,
        pricePerDay: Number(vehicleFormData.pricePerDay),
        seats: Number(vehicleFormData.seats)
      };

      if (editingVehicle) {
        await apiCall('put', `/vehicles/${editingVehicle.id}`, formattedData);
      } else {
        await apiCall('post', '/vehicles', formattedData);
      }
      
      // Reset form
      setVehicleFormData({
        name: '',
        brand: '',
        category: 'Electric',
        pricePerDay: '',
        location: '',
        description: '',
        image: '',
        availability: true,
        fuel: 'Gasoline',
        transmission: 'Automatic',
        seats: '5'
      });
      setShowVehicleForm(false);
      setEditingVehicle(null);
      loadData();
    } catch (err) {
      console.error(err);
      alert('Error saving vehicle.');
    }
  };

  const handleEditClick = (v) => {
    setEditingVehicle(v);
    setVehicleFormData({
      name: v.name,
      brand: v.brand,
      category: v.category,
      pricePerDay: v.pricePerDay,
      location: v.location,
      description: v.description || '',
      image: v.image || '',
      availability: v.availability,
      fuel: v.fuel || 'Gasoline',
      transmission: v.transmission || 'Automatic',
      seats: v.seats || '5'
    });
    setShowVehicleForm(true);
  };

  const handleDeleteVehicle = async (id) => {
    if (window.confirm('Are you sure you want to delete this vehicle?')) {
      try {
        await apiCall('delete', `/vehicles/${id}`);
        loadData();
      } catch (err) {
        console.error(err);
        alert('Error deleting vehicle.');
      }
    }
  };

  // Update Booking Status
  const handleUpdateBookingStatus = async (bookingId, newStatus) => {
    try {
      await apiCall('put', `/bookings/${bookingId}`, { status: newStatus });
      loadData();
    } catch (err) {
      console.error(err);
      alert('Error updating booking status.');
    }
  };

  // Update User Role
  const handleToggleUserRole = async (userId, currentRole) => {
    const newRole = currentRole === 'admin' ? 'user' : 'admin';
    try {
      await apiCall('put', `/admin/users/${userId}`, { role: newRole });
      loadData();
    } catch (err) {
      console.error(err);
      alert('Error updating user role.');
    }
  };

  const tabClass = (tab) => `
    px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition-all duration-300 cursor-pointer
    ${activeTab === tab
      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950 shadow-md'
      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800'}
  `;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 transition-colors duration-300">
      
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Admin Console</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Control, monitor, and scale DriveEase</p>
        </div>
        <button
          onClick={loadData}
          className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-all cursor-pointer"
          title="Refresh Data"
        >
          <RefreshCw className="h-5 w-5" />
        </button>
      </div>

      {/* Tabs list */}
      <div className="flex flex-wrap items-center gap-2 mb-8 bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/50 p-1.5 rounded-2xl w-max max-w-full">
        <button onClick={() => setActiveTab('stats')} className={tabClass('stats')}>
          <BarChart3 className="h-4.5 w-4.5" />
          Dashboard Stats
        </button>
        <button onClick={() => setActiveTab('vehicles')} className={tabClass('vehicles')}>
          <Car className="h-4.5 w-4.5" />
          Vehicles Fleet
        </button>
        <button onClick={() => setActiveTab('bookings')} className={tabClass('bookings')}>
          <Calendar className="h-4.5 w-4.5" />
          Bookings Log
        </button>
        <button onClick={() => setActiveTab('users')} className={tabClass('users')}>
          <Users className="h-4.5 w-4.5" />
          Users Panel
        </button>
      </div>

      {/* Loading state */}
      {loading ? (
        <div className="py-20 flex flex-col items-center justify-center space-y-4">
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 rounded-full border-4 border-slate-200 dark:border-slate-800"></div>
            <div className="absolute inset-0 rounded-full border-4 border-sky-500 border-t-transparent animate-spin"></div>
          </div>
          <p className="text-sm text-slate-500">Querying platform database...</p>
        </div>
      ) : (
        <div className="space-y-8">
          
          {/* 1. STATS TAB */}
          {activeTab === 'stats' && (
            <div className="space-y-8">
              {/* Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Total Revenue */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-sm flex items-center justify-between">
                  <div className="space-y-1.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Revenue</span>
                    <p className="text-3xl font-black text-slate-900 dark:text-white">₹{stats.totalRevenue}</p>
                  </div>
                  <div className="p-4 bg-emerald-500/10 text-emerald-500 rounded-2xl">
                    <DollarSign className="h-6 w-6" />
                  </div>
                </div>

                {/* Total Vehicles */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-sm flex items-center justify-between">
                  <div className="space-y-1.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Vehicles</span>
                    <p className="text-3xl font-black text-slate-900 dark:text-white">{stats.totalVehicles}</p>
                  </div>
                  <div className="p-4 bg-sky-500/10 text-sky-500 rounded-2xl">
                    <Car className="h-6 w-6" />
                  </div>
                </div>

                {/* Total Bookings */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-sm flex items-center justify-between">
                  <div className="space-y-1.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Bookings</span>
                    <p className="text-3xl font-black text-slate-900 dark:text-white">{stats.totalBookings}</p>
                  </div>
                  <div className="p-4 bg-indigo-500/10 text-indigo-500 rounded-2xl">
                    <Calendar className="h-6 w-6" />
                  </div>
                </div>

                {/* Total Users */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-sm flex items-center justify-between">
                  <div className="space-y-1.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Customers</span>
                    <p className="text-3xl font-black text-slate-900 dark:text-white">{stats.totalUsers}</p>
                  </div>
                  <div className="p-4 bg-amber-500/10 text-amber-500 rounded-2xl">
                    <Users className="h-6 w-6" />
                  </div>
                </div>

              </div>

              {/* Graphical placeholder */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Revenue Projections</h3>
                <div className="h-64 flex items-end gap-3 pt-6 border-b border-l border-slate-200 dark:border-slate-800 px-4">
                  {stats.revenueData?.map((item, idx) => {
                    const percentage = (item.amount / stats.totalRevenue) * 100;
                    return (
                      <div key={idx} className="flex-1 flex flex-col items-center group cursor-pointer h-full justify-end">
                        <div className="text-[10px] font-bold text-slate-400 mb-1 opacity-0 group-hover:opacity-100 transition-opacity">₹{item.amount}</div>
                        <div 
                          style={{ height: `${Math.max(10, percentage)}%` }} 
                          className="w-full bg-gradient-to-t from-sky-500 to-indigo-600 rounded-t-lg group-hover:brightness-110 transition-all duration-300 shadow-lg shadow-sky-500/10"
                        ></div>
                        <span className="text-[10px] font-bold text-slate-400 mt-2">{item.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* 2. VEHICLES TAB */}
          {activeTab === 'vehicles' && (
            <div className="space-y-6">
              
              {/* Header and Toggle */}
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Active Fleet</h3>
                <button
                  onClick={() => {
                    setShowVehicleForm(!showVehicleForm);
                    setEditingVehicle(null);
                    setVehicleFormData({
                      name: '', brand: '', category: 'Electric', pricePerDay: '',
                      location: '', description: '', image: '', availability: true,
                      fuel: 'Gasoline', transmission: 'Automatic', seats: '5'
                    });
                  }}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-950 font-bold text-sm shadow flex items-center gap-1.5 cursor-pointer"
                >
                  {showVehicleForm ? <X className="h-4.5 w-4.5" /> : <Plus className="h-4.5 w-4.5" />}
                  {showVehicleForm ? 'Close Editor' : 'Add Vehicle'}
                </button>
              </div>

              {/* Add/Edit Vehicle Form panel */}
              {showVehicleForm && (
                <form onSubmit={handleVehicleSubmit} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-md space-y-6">
                  <h4 className="text-md font-bold text-slate-800 dark:text-white">
                    {editingVehicle ? `Edit ${editingVehicle.name}` : 'Register New Fleet Vehicle'}
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Name */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-400 uppercase">Model Name</label>
                      <input
                        type="text"
                        name="name"
                        value={vehicleFormData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Model S Plaid"
                        className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 dark:text-white"
                        required
                      />
                    </div>

                    {/* Brand */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-400 uppercase">Brand</label>
                      <input
                        type="text"
                        name="brand"
                        value={vehicleFormData.brand}
                        onChange={handleInputChange}
                        placeholder="e.g. Tesla"
                        className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 dark:text-white"
                        required
                      />
                    </div>

                    {/* Category */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-400 uppercase">Category</label>
                      <select
                        name="category"
                        value={vehicleFormData.category}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 dark:text-white"
                      >
                        <option value="Car">Car</option>
                        <option value="Bike">Bike</option>
                        <option value="SUV">SUV</option>
                        <option value="Van">Van</option>
                      </select>
                    </div>

                    {/* Price/Day */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-400 uppercase">Price per Day (₹)</label>
                      <input
                        type="number"
                        name="pricePerDay"
                        value={vehicleFormData.pricePerDay}
                        onChange={handleInputChange}
                        placeholder="e.g. 150"
                        className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 dark:text-white"
                        required
                      />
                    </div>

                    {/* Location */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-400 uppercase">Location</label>
                      <input
                        type="text"
                        name="location"
                        value={vehicleFormData.location}
                        onChange={handleInputChange}
                        placeholder="e.g. Los Angeles, CA"
                        className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 dark:text-white"
                        required
                      />
                    </div>

                    {/* Fuel Type */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-400 uppercase">Fuel Type</label>
                      <input
                        type="text"
                        name="fuel"
                        value={vehicleFormData.fuel}
                        onChange={handleInputChange}
                        placeholder="e.g. Electric / Gasoline"
                        className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 dark:text-white"
                      />
                    </div>

                    {/* Transmission */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-400 uppercase">Transmission</label>
                      <input
                        type="text"
                        name="transmission"
                        value={vehicleFormData.transmission}
                        onChange={handleInputChange}
                        placeholder="e.g. Automatic"
                        className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 dark:text-white"
                      />
                    </div>

                    {/* Seats */}
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-400 uppercase">Seats</label>
                      <input
                        type="number"
                        name="seats"
                        value={vehicleFormData.seats}
                        onChange={handleInputChange}
                        placeholder="e.g. 5"
                        className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 dark:text-white"
                      />
                    </div>
                  </div>

                  {/* Image URL */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 uppercase">Image URL</label>
                    <input
                      type="url"
                      name="image"
                      value={vehicleFormData.image}
                      onChange={handleInputChange}
                      placeholder="https://example.com/car.jpg"
                      className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 dark:text-white"
                    />
                  </div>

                  {/* Description */}
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 uppercase">Description Overview</label>
                    <textarea
                      name="description"
                      value={vehicleFormData.description}
                      onChange={handleInputChange}
                      rows="3"
                      placeholder="Write overview..."
                      className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 dark:text-white"
                    ></textarea>
                  </div>

                  {/* Availability toggle */}
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="availability"
                      name="availability"
                      checked={vehicleFormData.availability}
                      onChange={handleInputChange}
                      className="h-4.5 w-4.5 rounded text-sky-500 border-slate-300"
                    />
                    <label htmlFor="availability" className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                      Instantly Available for Rental
                    </label>
                  </div>

                  {/* Form Submission Buttons */}
                  <div className="flex gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setShowVehicleForm(false);
                        setEditingVehicle(null);
                      }}
                      className="px-4 py-2.5 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-sm font-semibold"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-600 hover:to-indigo-700 text-white rounded-xl text-sm font-bold shadow-md shadow-sky-500/10"
                    >
                      {editingVehicle ? 'Update Vehicle' : 'Register Vehicle'}
                    </button>
                  </div>
                </form>
              )}

              {/* Vehicles Grid Table */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-400 uppercase tracking-wider">
                      <tr>
                        <th className="px-6 py-4">Vehicle</th>
                        <th className="px-6 py-4">Category</th>
                        <th className="px-6 py-4">Price/Day</th>
                        <th className="px-6 py-4">Location</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                      {vehicles.map(v => (
                        <tr key={v.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                          <td className="px-6 py-4 font-semibold text-slate-900 dark:text-white flex items-center gap-3">
                            <img src={v.image} alt={v.name} className="w-12 h-8 object-cover rounded bg-slate-100 shrink-0" />
                            <div>
                              <p className="line-clamp-1">{v.name}</p>
                              <span className="text-[10px] text-slate-400 capitalize">{v.brand}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 font-medium text-slate-600 dark:text-slate-300">{v.category}</td>
                          <td className="px-6 py-4 font-bold">₹{v.pricePerDay}</td>
                          <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400 line-clamp-1 max-w-[150px]">{v.location}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold
                              ${v.availability 
                                ? 'bg-emerald-500/10 text-emerald-600' 
                                : 'bg-rose-500/10 text-rose-600'}`}
                            >
                              {v.availability ? 'Available' : 'Rented'}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex justify-end gap-2">
                              <button
                                onClick={() => handleEditClick(v)}
                                className="p-1.5 rounded-lg border border-slate-150 hover:bg-slate-100 dark:border-slate-800 dark:hover:bg-slate-800 text-sky-500"
                                title="Edit"
                              >
                                <Edit2 className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteVehicle(v.id)}
                                className="p-1.5 rounded-lg border border-slate-150 hover:bg-slate-100 dark:border-slate-800 dark:hover:bg-slate-800 text-rose-500"
                                title="Delete"
                              >
                                <Trash2 className="h-4 w-4" />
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

          {/* 3. BOOKINGS TAB */}
          {activeTab === 'bookings' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-4">User</th>
                      <th className="px-6 py-4">Vehicle</th>
                      <th className="px-6 py-4">Dates</th>
                      <th className="px-6 py-4">Total</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {bookings.map(b => (
                      <tr key={b.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                        <td className="px-6 py-4">
                          <p className="font-semibold text-slate-900 dark:text-white">{b.userName}</p>
                          <span className="text-[10px] text-slate-400">{b.userEmail}</span>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-semibold text-slate-800 dark:text-slate-200">{b.vehicleName}</p>
                          <span className="text-[10px] text-slate-400 capitalize">{b.vehicleBrand}</span>
                        </td>
                        <td className="px-6 py-4 font-medium text-slate-500">
                          <p className="text-xs">S: {new Date(b.startDate).toLocaleDateString()}</p>
                          <p className="text-xs">E: {new Date(b.endDate).toLocaleDateString()}</p>
                        </td>
                        <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">₹{b.totalPrice}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold
                            ${b.status === 'Confirmed' && 'bg-emerald-500/10 text-emerald-600'}
                            ${b.status === 'Completed' && 'bg-slate-100 dark:bg-slate-800 text-slate-500'}
                            ${b.status === 'Cancelled' && 'bg-rose-500/10 text-rose-600'}`}
                          >
                            {b.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          {b.status === 'Confirmed' && (
                            <div className="flex justify-end gap-2">
                              <button
                                onClick={() => handleUpdateBookingStatus(b.id, 'Completed')}
                                className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-emerald-500 text-xs font-bold flex items-center gap-1 cursor-pointer"
                              >
                                <Check className="h-3.5 w-3.5" />
                                Complete
                              </button>
                              <button
                                onClick={() => handleUpdateBookingStatus(b.id, 'Cancelled')}
                                className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-rose-500 text-xs font-bold flex items-center gap-1 cursor-pointer"
                              >
                                <X className="h-3.5 w-3.5" />
                                Cancel
                              </button>
                            </div>
                          )}
                          {b.status !== 'Confirmed' && (
                            <span className="text-xs text-slate-400 font-semibold italic">No actions</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 4. USERS TAB */}
          {activeTab === 'users' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-4">ID</th>
                      <th className="px-6 py-4">Name</th>
                      <th className="px-6 py-4">Email</th>
                      <th className="px-6 py-4">Role</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {users.map(u => (
                      <tr key={u.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                        <td className="px-6 py-4 text-slate-400 font-mono text-xs">{u.id}</td>
                        <td className="px-6 py-4 font-semibold text-slate-900 dark:text-white">{u.name}</td>
                        <td className="px-6 py-4 text-slate-500">{u.email}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold
                            ${u.role === 'admin' 
                              ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20' 
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}
                          >
                            {u.role}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => handleToggleUserRole(u.id, u.role)}
                            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
                          >
                            Toggle Role ({u.role === 'admin' ? 'Demote' : 'Promote'})
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
};

export default AdminDashboard;
