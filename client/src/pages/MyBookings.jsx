import React, { useState, useEffect } from 'react';
import { apiCall } from '../services/api';
import BookingCard from '../components/BookingCard';
import { CalendarRange, Inbox, ShieldCheck, XCircle } from 'lucide-react';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');

  const fetchBookings = async () => {
    try {
      const data = await apiCall('get', '/bookings');
      // Sort bookings: newest first
      data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setBookings(data);
    } catch (err) {
      console.error('Error fetching bookings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancelBooking = async (bookingId) => {
    try {
      await apiCall('delete', `/bookings/${bookingId}`);
      // Refresh list to update status in UI
      fetchBookings();
    } catch (err) {
      console.error('Error cancelling booking:', err);
      alert(err.message || 'Could not cancel booking.');
    }
  };

  // Filtered bookings
  const filteredBookings = bookings.filter(b => {
    if (activeTab === 'confirmed') return b.status === 'Confirmed';
    if (activeTab === 'completed') return b.status === 'Completed';
    if (activeTab === 'cancelled') return b.status === 'Cancelled';
    return true; // 'all'
  });

  const getTabCount = (status) => {
    if (status === 'all') return bookings.length;
    return bookings.filter(b => b.status === status).length;
  };

  const tabClass = (tab) => `
    px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 cursor-pointer
    ${activeTab === tab
      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950 shadow-md'
      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800/60'}
  `;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 transition-colors duration-300">
      
      {/* Title Header */}
      <div className="flex items-center gap-3.5 mb-8">
        <div className="p-3 rounded-2xl bg-sky-500/10 text-sky-500 shrink-0">
          <CalendarRange className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">My Bookings</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Manage and review your reservation details</p>
        </div>
      </div>

      {/* Tab Filter Links */}
      <div className="flex flex-wrap items-center gap-2 mb-8 bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/50 p-1.5 rounded-2xl">
        <button onClick={() => setActiveTab('all')} className={tabClass('all')}>
          All ({getTabCount('all')})
        </button>
        <button onClick={() => setActiveTab('confirmed')} className={tabClass('confirmed')}>
          Confirmed ({getTabCount('Confirmed')})
        </button>
        <button onClick={() => setActiveTab('completed')} className={tabClass('completed')}>
          Completed ({getTabCount('Completed')})
        </button>
        <button onClick={() => setActiveTab('cancelled')} className={tabClass('cancelled')}>
          Cancelled ({getTabCount('Cancelled')})
        </button>
      </div>

      {/* Bookings List Panel */}
      {loading ? (
        <div className="space-y-6">
          {[1, 2].map(n => (
            <div key={n} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl h-44 animate-pulse"></div>
          ))}
        </div>
      ) : filteredBookings.length > 0 ? (
        <div className="space-y-6">
          {filteredBookings.map(booking => (
            <BookingCard 
              key={booking.id} 
              booking={booking} 
              onCancel={handleCancelBooking} 
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl space-y-4">
          <div className="inline-flex p-4 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-400 dark:text-slate-600">
            <Inbox className="h-10 w-10" />
          </div>
          <div className="space-y-1">
            <p className="text-lg font-bold text-slate-800 dark:text-white">No Bookings Found</p>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
              You do not have any reservations in this category yet.
            </p>
          </div>
        </div>
      )}

    </div>
  );
};

export default MyBookings;
