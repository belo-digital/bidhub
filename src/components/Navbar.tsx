import React from 'react';
import { Search, Menu } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
export function Navbar() {
  const navigate = useNavigate();
  return (
    <nav className="sticky top-0 z-50 w-full h-[98px] bg-white shadow-nav flex items-center justify-between px-6 md:px-12">
      {/* Logo */}
      <div className="flex items-center">
        <Link
          to="/"
          className="text-primary font-roboto font-bold text-3xl tracking-tight flex items-center gap-2">
          
          <div className="w-10 h-10 bg-primary rounded flex items-center justify-center text-white">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round">
              
              <path d="m14 14 3 3" />
              <path d="m14 14-3-3" />
              <path d="m14 14-3 3" />
              <path d="m14 14 3-3" />
              <path d="M10 10 3 17l4 4 7-7" />
            </svg>
          </div>
          BidHub
        </Link>
      </div>

      {/* Search Bar - Hidden on small mobile */}
      <div className="hidden md:flex flex-1 max-w-2xl mx-8">
        <div className="relative w-full flex items-center">
          <Menu className="absolute left-4 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search items"
            className="w-full h-12 pl-12 pr-12 rounded border border-gray-300 bg-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-inter transition-all" />
          
          <Search className="absolute right-4 text-gray-400 w-5 h-5" />
        </div>
      </div>

      {/* Auth Buttons */}
      <div className="hidden md:flex items-center space-x-6">
        <button
          onClick={() => navigate('/login')}
          className="text-primary font-inter font-medium hover:text-blue-800 transition-colors">
          
          Log In
        </button>
        <button
          onClick={() => navigate('/register')}
          className="bg-primary text-white px-8 py-2.5 rounded font-inter font-medium hover:bg-blue-700 transition-colors shadow-sm">
          
          Register
        </button>
      </div>

      {/* Mobile Menu Toggle */}
      <div className="md:hidden flex items-center">
        <button className="text-dark p-2">
          <Menu className="w-6 h-6" />
        </button>
      </div>
    </nav>);

}