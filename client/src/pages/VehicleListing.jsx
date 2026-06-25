import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { apiCall } from '../services/api';
import VehicleCard from '../components/VehicleCard';
import { SlidersHorizontal, Search, MapPin, X, RotateCcw } from 'lucide-react';

const VehicleListing = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [vehicles, setVehicles] = useState([]);
  const [filteredVehicles, setFilteredVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Filter states
  const [filters, setFilters] = useState({
    search: '',
    category: searchParams.get('category') || '',
    location: searchParams.get('location') || '',
    maxPrice: 100000,
    onlyAvailable: false,
    sortBy: ''
  });

  // Fetch all vehicles
  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const data = await apiCall('get', '/vehicles');
        setVehicles(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchVehicles();
  }, []);

  // Update initial filters if search parameters change
  useEffect(() => {
    setFilters(prev => ({
      ...prev,
      category: searchParams.get('category') || prev.category,
      location: searchParams.get('location') || prev.location
    }));
  }, [searchParams]);

  // Apply filters
  useEffect(() => {
    let result = [...vehicles];

    // Search query
    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      result = result.filter(v => 
        v.name.toLowerCase().includes(q) || 
        v.brand.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q)
      );
    }

    // Category
    if (filters.category) {
      result = result.filter(v => v.category === filters.category);
    }

    // Location
    if (filters.location.trim()) {
      const loc = filters.location.toLowerCase();
      result = result.filter(v => v.location.toLowerCase().includes(loc));
    }

    // Price
    result = result.filter(v => v.pricePerDay <= filters.maxPrice);

    // Availability
    if (filters.onlyAvailable) {
      result = result.filter(v => v.availability);
    }

    // Sorting
    if (filters.sortBy === 'price-asc') {
      result.sort((a, b) => a.pricePerDay - b.pricePerDay);
    } else if (filters.sortBy === 'price-desc') {
      result.sort((a, b) => b.pricePerDay - a.pricePerDay);
    }

    setFilteredVehicles(result);
  }, [vehicles, filters]);

  const handleFilterChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleResetFilters = () => {
    setFilters({
      search: '',
      category: '',
      location: '',
      maxPrice: 100000,
      onlyAvailable: false,
      sortBy: ''
    });
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 transition-colors duration-300">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Filters - Desktop */}
        <aside className="hidden md:block w-64 shrink-0 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sticky top-24 space-y-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-md font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <SlidersHorizontal className="h-4.5 w-4.5 text-sky-500" />
                Filters
              </h2>
              <button 
                onClick={handleResetFilters}
                className="text-xs font-semibold text-slate-400 hover:text-sky-500 flex items-center gap-1 transition-colors duration-300"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            </div>

            {/* Keyword Search */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Search</label>
              <div className="relative">
                <input
                  type="text"
                  name="search"
                  placeholder="Model, brand..."
                  value={filters.search}
                  onChange={handleFilterChange}
                  className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-950 dark:text-white"
                />
                <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              </div>
            </div>

            {/* Location */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Location</label>
              <div className="relative">
                <input
                  type="text"
                  name="location"
                  placeholder="City, State..."
                  value={filters.location}
                  onChange={handleFilterChange}
                  className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-950 dark:text-white"
                />
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              </div>
            </div>

            {/* Category */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Category</label>
              <select
                name="category"
                value={filters.category}
                onChange={handleFilterChange}
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-950 dark:text-white"
              >
                <option value="">All Categories</option>
                <option value="Car">Car</option>
                <option value="Bike">Bike</option>
                <option value="SUV">SUV</option>
                <option value="Van">Van</option>
              </select>
            </div>

            {/* Price Range */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                <span>Price / Day</span>
                <span className="text-sky-500 font-extrabold normal-case text-sm">₹{filters.maxPrice}</span>
              </div>
              <input
                type="range"
                name="maxPrice"
                min="1000"
                max="100000"
                step="1000"
                value={filters.maxPrice}
                onChange={handleFilterChange}
                className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-500"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                <span>₹1,000</span>
                <span>₹1,00,000</span>
              </div>
            </div>

            {/* Availability */}
            <div className="flex items-center gap-2 pt-2">
              <input
                type="checkbox"
                id="onlyAvailable"
                name="onlyAvailable"
                checked={filters.onlyAvailable}
                onChange={handleFilterChange}
                className="h-4.5 w-4.5 rounded border-slate-300 text-sky-500 focus:ring-sky-500 bg-slate-50 dark:bg-slate-950 cursor-pointer"
              />
              <label htmlFor="onlyAvailable" className="text-sm font-semibold text-slate-600 dark:text-slate-300 cursor-pointer select-none">
                Available Only
              </label>
            </div>
          </div>
        </aside>

        {/* Main List */}
        <main className="flex-1 space-y-6">
          {/* Top Info Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-6 py-4 rounded-2xl shadow-sm">
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
              Showing <span className="font-bold text-slate-900 dark:text-white">{filteredVehicles.length}</span> luxury vehicles
            </p>
            <div className="flex items-center gap-2">
              {/* Mobile Filter Button */}
              <button
                onClick={() => setShowMobileFilters(true)}
                className="md:hidden flex items-center gap-1.5 px-3 py-2 text-sm font-semibold border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filter
              </button>

              <select
                name="sortBy"
                value={filters.sortBy}
                onChange={handleFilterChange}
                className="px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-700 dark:text-slate-300 font-semibold"
              >
                <option value="">Sort By</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Grid list of cars */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map(n => (
                <div key={n} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm h-96 animate-pulse">
                  <div className="bg-slate-200 dark:bg-slate-800 aspect-video"></div>
                  <div className="p-5 space-y-4">
                    <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/3"></div>
                    <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded w-3/4"></div>
                    <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/2 mt-auto"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : filteredVehicles.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVehicles.map(vehicle => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-slate-500 space-y-3">
              <p className="text-lg font-bold">No vehicles match your search</p>
              <p className="text-sm">Try resetting filters or adjusting search parameters.</p>
              <button
                onClick={handleResetFilters}
                className="mt-2 px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-950 rounded-xl text-sm font-semibold"
              >
                Clear Filters
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Filters Drawer */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 md:hidden bg-slate-950/60 backdrop-blur-sm flex justify-end">
          <div className="w-80 max-w-full bg-white dark:bg-slate-950 h-full p-6 overflow-y-auto space-y-6 flex flex-col shadow-2xl transition-transform duration-300">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <SlidersHorizontal className="h-5 w-5 text-sky-500" />
                Filters
              </h2>
              <button 
                onClick={() => setShowMobileFilters(false)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Keyword Search */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Search</label>
              <div className="relative">
                <input
                  type="text"
                  name="search"
                  placeholder="Model, brand..."
                  value={filters.search}
                  onChange={handleFilterChange}
                  className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none text-slate-950 dark:text-white"
                />
                <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              </div>
            </div>

            {/* Location */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Location</label>
              <div className="relative">
                <input
                  type="text"
                  name="location"
                  placeholder="City, State..."
                  value={filters.location}
                  onChange={handleFilterChange}
                  className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none text-slate-950 dark:text-white"
                />
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              </div>
            </div>

            {/* Category */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Category</label>
              <select
                name="category"
                value={filters.category}
                onChange={handleFilterChange}
                className="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 focus:outline-none text-slate-950 dark:text-white"
              >
                <option value="">All Categories</option>
                <option value="Car">Car</option>
                <option value="Bike">Bike</option>
                <option value="SUV">SUV</option>
                <option value="Van">Van</option>
              </select>
            </div>

            {/* Price Range */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                <span>Price / Day</span>
                <span className="text-sky-500 font-extrabold normal-case text-sm">₹{filters.maxPrice}</span>
              </div>
              <input
                type="range"
                name="maxPrice"
                min="1000"
                max="100000"
                step="1000"
                value={filters.maxPrice}
                onChange={handleFilterChange}
                className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-500"
              />
            </div>

            {/* Availability */}
            <div className="flex items-center gap-2 pt-2">
              <input
                type="checkbox"
                id="onlyAvailableMobile"
                name="onlyAvailable"
                checked={filters.onlyAvailable}
                onChange={handleFilterChange}
                className="h-4.5 w-4.5 rounded border-slate-300 text-sky-500 focus:ring-sky-500 bg-slate-50 dark:bg-slate-900 cursor-pointer"
              />
              <label htmlFor="onlyAvailableMobile" className="text-sm font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
                Available Only
              </label>
            </div>

            <div className="pt-6 mt-auto border-t border-slate-100 dark:border-slate-800 flex gap-4">
              <button
                onClick={handleResetFilters}
                className="flex-1 py-3 text-sm font-semibold text-center border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900"
              >
                Reset
              </button>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="flex-1 py-3 text-sm font-semibold text-center bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-slate-100 dark:text-slate-950 rounded-xl shadow"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VehicleListing;
