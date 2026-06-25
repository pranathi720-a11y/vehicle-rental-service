import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Shield, Zap, Sparkles } from 'lucide-react';

const VehicleCard = ({ vehicle }) => {
  const { id, name, brand, category, pricePerDay, location, image, availability } = vehicle;

  return (
    <div className="group relative bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
      {/* Availability Tag */}
      <span className={`absolute top-4 right-4 z-10 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md shadow-sm 
        ${availability 
          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20' 
          : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20'}`}
      >
        {availability ? 'Available' : 'Rented Out'}
      </span>

      {/* Vehicle Image */}
      <div className="relative aspect-video overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={image || 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800'}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Brand & Category */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            {brand}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-semibold bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 border border-sky-100 dark:border-sky-900/30">
            <Zap className="h-3 w-3 shrink-0" />
            {category}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-slate-800 dark:text-white line-clamp-1 mb-2">
          {name}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 mb-4 mt-auto">
          <MapPin className="h-4 w-4 text-slate-400 dark:text-slate-500 shrink-0" />
          <span className="line-clamp-1">{location}</span>
        </div>

        {/* Bottom Panel */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xl font-extrabold text-slate-900 dark:text-white">₹{pricePerDay}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium"> / day</span>
          </div>
          
          <Link
            to={`/vehicles/${id}`}
            className="inline-flex items-center gap-1 px-4 py-2 text-sm font-semibold rounded-xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-slate-100 dark:text-slate-950 shadow-sm transition-all duration-300"
          >
            Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default VehicleCard;
