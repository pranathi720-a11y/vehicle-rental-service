import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { apiCall } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { MapPin, Calendar, Compass, ShieldCheck, Zap, Info, ArrowLeft, Fuel, Users, Settings, CircleDollarSign } from 'lucide-react';

const VehicleDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Booking states
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingError, setBookingError] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    const fetchVehicle = async () => {
      try {
        const data = await apiCall('get', `/vehicles/${id}`);
        setVehicle(data);
      } catch (err) {
        console.error(err);
        setError('Vehicle not found');
      } finally {
        setLoading(false);
      }
    };
    fetchVehicle();
  }, [id]);

  // Calculate pricing breakdown
  const calculateDays = () => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = end - start;
    if (diffTime <= 0) return 0;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const days = calculateDays();
  const baseCost = vehicle ? days * vehicle.pricePerDay : 0;
  const tax = Math.round(baseCost * 0.1); // 10% tax mock
  const totalCost = baseCost + tax;

  const handleBookNow = async (e) => {
    e.preventDefault();
    setBookingError('');
    
    if (!user) {
      navigate('/login', { state: { from: `/vehicles/${id}` } });
      return;
    }

    if (!startDate || !endDate) {
      setBookingError('Please pick both start and end dates.');
      return;
    }

    if (days <= 0) {
      setBookingError('Drop-off date must be after pick-up date.');
      return;
    }

    setBookingLoading(true);
    try {
      await apiCall('post', '/bookings', {
        vehicleId: vehicle.id,
        startDate,
        endDate,
        totalPrice: totalCost
      });
      setBookingSuccess(true);
      // Mark vehicle as rented in mock DB if we want, but keeping simple
      setTimeout(() => {
        navigate('/bookings');
      }, 2000);
    } catch (err) {
      console.error(err);
      setBookingError(err.message || 'Failed to complete booking. Please try again.');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-4 border-slate-200 dark:border-slate-800"></div>
          <div className="absolute inset-0 rounded-full border-4 border-sky-500 border-t-transparent animate-spin"></div>
        </div>
      </div>
    );
  }

  if (error || !vehicle) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center space-y-6">
        <div className="text-rose-500 text-6xl">⚠️</div>
        <h2 className="text-2xl font-bold">{error || 'Vehicle not found'}</h2>
        <Link to="/listings" className="inline-block px-6 py-2.5 bg-slate-900 text-white rounded-xl">
          Back to Listings
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 transition-colors duration-300">
      {/* Back navigation */}
      <button
        onClick={() => navigate(-1)}
        className="mb-8 flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors duration-300 cursor-pointer"
      >
        <ArrowLeft className="h-4.5 w-4.5" />
        Back
      </button>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left Column: Images, Specs, Description */}
        <div className="lg:col-span-2 space-y-8">
          {/* Main Image */}
          <div className="aspect-video w-full rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-900 shadow-lg border border-slate-200/50 dark:border-slate-800/50">
            <img
              src={vehicle.image || 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800'}
              alt={vehicle.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Vehicle Heading */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">{vehicle.brand}</span>
              <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 border border-sky-100 dark:border-sky-900/30">
                {vehicle.category}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">{vehicle.name}</h1>
            <div className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 mt-2">
              <MapPin className="h-4.5 w-4.5 text-slate-400 shrink-0" />
              <span>{vehicle.location}</span>
            </div>
          </div>

          {/* Quick Specifications */}
          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col items-center text-center space-y-1">
              <Fuel className="h-5 w-5 text-sky-500" />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Fuel Type</span>
              <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{vehicle.fuel || 'Electric'}</span>
            </div>
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col items-center text-center space-y-1">
              <Settings className="h-5 w-5 text-indigo-500" />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Transmission</span>
              <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{vehicle.transmission || 'Automatic'}</span>
            </div>
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col items-center text-center space-y-1">
              <Users className="h-5 w-5 text-emerald-500" />
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Seats</span>
              <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{vehicle.seats || 5} Seats</span>
            </div>
          </div>

          {/* Detailed Description */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Info className="h-5 w-5 text-sky-500" />
              Overview & Specifications
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {vehicle.description || "No detailed description provided for this vehicle yet."}
            </p>
          </div>
        </div>

        {/* Right Column: Booking Widget Card */}
        <div>
          <div className="sticky top-24 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
            
            {/* Header / Price per day */}
            <div className="flex justify-between items-end pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <span className="text-2xl font-black text-slate-900 dark:text-white">₹{vehicle.pricePerDay}</span>
                <span className="text-xs text-slate-500 font-semibold"> / day</span>
              </div>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold 
                ${vehicle.availability 
                  ? 'bg-emerald-500/10 text-emerald-600' 
                  : 'bg-rose-500/10 text-rose-600'}`}
              >
                {vehicle.availability ? 'Available' : 'Rented Out'}
              </span>
            </div>

            {/* Booking Form Widget */}
            {bookingSuccess ? (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-center space-y-3">
                <div className="text-emerald-500 text-3xl">🎉</div>
                <h4 className="text-md font-bold text-emerald-600 dark:text-emerald-400">Reservation Confirmed!</h4>
                <p className="text-xs text-slate-500">Redirecting to your orders list...</p>
              </div>
            ) : (
              <form onSubmit={handleBookNow} className="space-y-4">
                
                {/* Pick up date */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">Pick-up Date</label>
                  <div className="relative">
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      disabled={!vehicle.availability}
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 dark:text-white"
                      required
                    />
                  </div>
                </div>

                {/* Drop off date */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">Drop-off Date</label>
                  <div className="relative">
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      min={startDate || new Date().toISOString().split('T')[0]}
                      disabled={!vehicle.availability}
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-sky-500 text-slate-900 dark:text-white"
                      required
                    />
                  </div>
                </div>

                {/* Live pricing breakdown */}
                {days > 0 && (
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/50 border border-slate-100 dark:border-slate-800/80 space-y-2.5">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400">Price Breakdown</h5>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Rent Cost (₹{vehicle.pricePerDay} × {days} days)</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">₹{baseCost}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Service Fees & Taxes (10%)</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">₹{tax}</span>
                    </div>
                    <div className="pt-2.5 border-t border-slate-200 dark:border-slate-800 flex justify-between font-bold text-slate-950 dark:text-white">
                      <span>Total Amount</span>
                      <span className="text-lg font-extrabold text-sky-500">₹{totalCost}</span>
                    </div>
                  </div>
                )}

                {bookingError && (
                  <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs rounded-xl font-semibold">
                    {bookingError}
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={bookingLoading || !vehicle.availability}
                  className="w-full py-3.5 bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-600 hover:to-indigo-700 text-white rounded-xl font-bold shadow-lg shadow-sky-500/20 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5"
                >
                  <CircleDollarSign className="h-5 w-5" />
                  {bookingLoading ? 'Processing Request...' : user ? 'Book Reservation' : 'Login to Book'}
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default VehicleDetails;
