import React from 'react';
import { Link } from 'react-router-dom';
import { Car, Mail, Phone, MapPin, Github, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 dark:bg-slate-950 dark:text-slate-500 border-t border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Card */}
          <div className="space-y-4 md:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-sky-500 text-white">
                <Car className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                Drive<span className="text-sky-500">Ease</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 dark:text-slate-500">
              DriveEase is a premium car rental platform offering luxury, sport, and electric vehicles in major cities. Experience the ease of luxury travel.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors duration-300"><Github className="h-5 w-5" /></a>
              <a href="#" className="hover:text-white transition-colors duration-300"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="hover:text-white transition-colors duration-300"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="hover:text-white transition-colors duration-300"><Linkedin className="h-5 w-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors duration-300">Home</Link>
              </li>
              <li>
                <Link to="/listings" className="hover:text-white transition-colors duration-300">Explore Vehicles</Link>
              </li>
              <li>
                <Link to="/bookings" className="hover:text-white transition-colors duration-300">My Reservations</Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-white transition-colors duration-300">Account Profile</Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/listings?category=Electric" className="hover:text-white transition-colors duration-300">Electric Vehicles</Link></li>
              <li><Link to="/listings?category=Sport" className="hover:text-white transition-colors duration-300">Sports Performance</Link></li>
              <li><Link to="/listings?category=Luxury" className="hover:text-white transition-colors duration-300">Executive Luxury</Link></li>
              <li><Link to="/listings?category=SUV" className="hover:text-white transition-colors duration-300">Super SUVs</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h3 className="text-white font-semibold mb-1 text-sm uppercase tracking-wider">Contact Us</h3>
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4 text-sky-500 shrink-0" />
              <span>100 Premium Way, San Francisco, CA</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Phone className="h-4 w-4 text-sky-500 shrink-0" />
              <span>+1 (800) DRIVE-EASE</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Mail className="h-4 w-4 text-sky-500 shrink-0" />
              <span>support@driveease.com</span>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {new Date().getFullYear()} DriveEase Inc. All rights reserved.</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-white transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Cookie Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
