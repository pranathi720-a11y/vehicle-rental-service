import React, { useState } from 'react';
import { Calendar, DollarSign, MapPin, AlertTriangle, ShieldCheck, XCircle } from 'lucide-react';

const BookingCard = ({ booking, onCancel }) => {
  const { id, vehicleName, vehicleBrand, vehicleImage, startDate, endDate, totalPrice, status } = booking;
  const [loading, setLoading] = useState(false);

  // Check if booking is in the future (can be cancelled)
  const isFutureBooking = new Date(startDate) > new Date();

  const handleCancelClick = async () => {
    if (window.confirm(`Are you sure you want to cancel your booking for ${vehicleName}?`)) {
      setLoading(true);
      try {
        await onCancel(id);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
  };

  const getStatusBadge = () => {
    switch (status) {
      case 'Confirmed':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            <ShieldCheck className="h-3.5 w-3.5" />
            Confirmed
          </span>
        );
      case 'Completed':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-500/10 text-slate-600 dark:text-slate-400 border border-slate-500/20">
            Completed
          </span>
        );
      case 'Cancelled':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
            <XCircle className="h-3.5 w-3.5" />
            Cancelled
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
            Pending
          </span>
        );
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col md:flex-row gap-6">
      {/* Vehicle Thumbnail */}
      <div className="w-full md:w-48 aspect-video md:aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
        <img
          src={vehicleImage || 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800'}
          alt={vehicleName}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Booking Details */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          {/* Header Row */}
          <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                {vehicleBrand}
              </span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {vehicleName}
              </h3>
            </div>
            {getStatusBadge()}
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-100/50 dark:border-slate-800/50">
            <div className="flex items-center gap-2">
              <Calendar className="h-4.5 w-4.5 text-sky-500 shrink-0" />
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-400">Start Date</p>
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">{new Date(startDate).toLocaleDateString('en-US', { dateStyle: 'medium' })}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 border-t sm:border-t-0 sm:border-l border-slate-200 dark:border-slate-800 pt-2 sm:pt-0 sm:pl-4">
              <Calendar className="h-4.5 w-4.5 text-indigo-500 shrink-0" />
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-400">End Date</p>
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">{new Date(endDate).toLocaleDateString('en-US', { dateStyle: 'medium' })}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing & Actions */}
        <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Total Paid</p>
            <span className="text-xl font-black text-slate-900 dark:text-white">₹{totalPrice}</span>
          </div>

          {status !== 'Cancelled' && isFutureBooking && (
            <button
              onClick={handleCancelClick}
              disabled={loading}
              className="px-4 py-2 text-sm font-semibold rounded-xl bg-rose-500/10 hover:bg-rose-500 text-rose-600 hover:text-white border border-rose-500/20 disabled:opacity-50 transition-all duration-300 cursor-pointer"
            >
              {loading ? 'Cancelling...' : 'Cancel Booking'}
            </button>
          )}
          
          {status !== 'Cancelled' && !isFutureBooking && (
            <span className="text-xs text-slate-400 dark:text-slate-600 font-semibold flex items-center gap-1">
              <AlertTriangle className="h-3.5 w-3.5" />
              Non-cancellable (Started/Completed)
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingCard;
