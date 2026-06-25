import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { apiCall } from '../services/api';
import VehicleCard from '../components/VehicleCard';
import { Search, MapPin, Calendar, Compass, ShieldCheck, Zap, Sparkles, Award } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search filter states
  const [searchParams, setSearchParams] = useState({
    location: '',
    category: '',
    startDate: '',
    endDate: ''
  });

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const data = await apiCall('get', '/vehicles');
        // Show available ones or first 3
        setVehicles(data.slice(0, 3));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const query = new URLSearchParams(searchParams).toString();
    navigate(`/listings?${query}`);
  };

  const handleChange = (e) => {
    setSearchParams(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 text-white py-24 sm:py-32 dark:bg-slate-950 transition-colors duration-300">
        {/* Glow Elements */}
        <div className="absolute top-0 -left-4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/20">
              <Sparkles className="h-3.5 w-3.5" />
              The Pinnacle of Car Rental
            </span>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight font-display bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent leading-none">
              Drive the Car of Your Dreams
            </h1>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto font-medium">
              Experience unparalleled luxury, performance, and flexibility. Reserve your high-end vehicle instantly with transparent pricing and zero hidden fees.
            </p>
          </div>

          {/* Search/Filter Panel */}
          <div className="mt-12 max-w-5xl mx-auto">
            <form 
              onSubmit={handleSearchSubmit} 
              className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg border border-slate-200 dark:border-slate-800 p-6 rounded-2xl sm:rounded-3xl shadow-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end text-slate-800 dark:text-slate-100 transition-all duration-300"
            >
              {/* Location */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2 flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-sky-500" />
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  placeholder="Where are you going?"
                  value={searchParams.location}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all text-sm font-medium text-slate-900 dark:text-white"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2 flex items-center gap-1">
                  <Compass className="h-3.5 w-3.5 text-sky-500" />
                  Category
                </label>
                <select
                  name="category"
                  value={searchParams.category}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all text-sm font-medium text-slate-900 dark:text-white"
                >
                  <option value="">All Categories</option>
                  <option value="Car">Car</option>
                  <option value="Bike">Bike</option>
                  <option value="SUV">SUV</option>
                  <option value="Van">Van</option>
                </select>
              </div>

              {/* Start Date */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2 flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-sky-500" />
                  Pick Up
                </label>
                <input
                  type="date"
                  name="startDate"
                  value={searchParams.startDate}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all text-sm font-medium text-slate-900 dark:text-white"
                />
              </div>

              {/* End Date */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2 flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-sky-500" />
                  Drop Off
                </label>
                <input
                  type="date"
                  name="endDate"
                  value={searchParams.endDate}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all text-sm font-medium text-slate-900 dark:text-white"
                />
              </div>

              {/* Search Button */}
              <div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-600 hover:to-indigo-700 text-white font-bold text-sm shadow-lg shadow-sky-500/25 flex items-center justify-center gap-2 hover:-translate-y-[1px] active:translate-y-[1px] transition-all cursor-pointer"
                >
                  <Search className="h-4 w-4" />
                  Search Drive
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Value Proposition Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Why Drive with DriveEase?
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium">
            We offer premium service designed to exceed standard expectation at every stage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm space-y-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-sky-500/10 text-sky-500 flex items-center justify-center">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Secured Experience</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Every booking includes premium insurance protection coverage, roadside assistance, and complete sanitization before handover.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm space-y-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-sky-500/10 text-sky-500 flex items-center justify-center">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Instant Booking</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Zero paperwork. Connect your digital wallet, pick your preferred dates, lock in your ride, and receive instant confirmation coordinates.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm space-y-4 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-sky-500/10 text-sky-500 flex items-center justify-center">
              <Award className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Top-Tier Fleet</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Hand-selected luxury models featuring the latest performance technology, premium cabin layouts, and electric range excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Cars Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              Featured Premium Fleet
            </h2>
            <p className="text-slate-500 dark:text-slate-400 font-medium mt-2">
              Explore some of our most requested high-performance and executive rentals.
            </p>
          </div>
          <Link
            to="/listings"
            className="text-sky-500 hover:text-sky-600 font-bold text-sm flex items-center gap-1 group"
          >
            Browse all vehicles
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(n => (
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
        ) : vehicles.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {vehicles.map(vehicle => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-slate-500">
            No vehicles available at the moment. Please check back later.
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
