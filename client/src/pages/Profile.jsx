import React from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, ShieldAlert, LogOut, CheckCircle, Car } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Retrieve some stats from localStorage mock bookings
  const mockBookings = JSON.parse(localStorage.getItem('mock-bookings')) || [];
  const userBookings = user ? mockBookings.filter(b => b.userId === user.id) : [];
  
  const totalBookings = userBookings.length;
  const activeBookings = userBookings.filter(b => b.status === 'Confirmed').length;
  const completedBookings = userBookings.filter(b => b.status === 'Completed').length;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 transition-colors duration-300">
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Profile Card Left */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col items-center text-center space-y-4">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-600 text-white flex items-center justify-center font-bold text-3xl shadow-lg shadow-sky-500/25">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <span className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900"></span>
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">{user.name}</h2>
            <p className="text-xs text-slate-400 capitalize mt-1 font-semibold">{user.role} Account</p>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 w-full">
            <button
              onClick={handleLogout}
              className="w-full py-2.5 bg-rose-500/10 hover:bg-rose-500 text-rose-600 hover:text-white rounded-xl text-sm font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              <LogOut className="h-4.5 w-4.5" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Profile Details & Stats Right */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Details Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Account Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-100/50 dark:border-slate-800/50 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <User className="h-3.5 w-3.5" />
                  Full Name
                </span>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{user.name}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-100/50 dark:border-slate-800/50 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <Mail className="h-3.5 w-3.5" />
                  Email Address
                </span>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{user.email}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-100/50 dark:border-slate-800/50 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  Security Role
                </span>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 capitalize">{user.role}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/40 border border-slate-100/50 dark:border-slate-800/50 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <CheckCircle className="h-3.5 w-3.5" />
                  Account Status
                </span>
                <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  Verified
                </p>
              </div>
            </div>
          </div>

          {/* Stats Summary Panel */}
          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm text-center space-y-1">
              <span className="text-2xl font-black text-slate-900 dark:text-white">{totalBookings}</span>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Bookings</p>
            </div>
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm text-center space-y-1">
              <span className="text-2xl font-black text-sky-500">{activeBookings}</span>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Active Trips</p>
            </div>
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm text-center space-y-1">
              <span className="text-2xl font-black text-slate-900 dark:text-white">{completedBookings}</span>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Completed</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Profile;
