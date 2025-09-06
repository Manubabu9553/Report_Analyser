import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const isActive = (path) => location.pathname === path;
  
  return (
    <nav className="bg-gradient-to-r from-primary-600 to-accent-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold flex items-center">
            <span className="bg-white text-primary-600 rounded-full w-10 h-10 flex items-center justify-center mr-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </span>
            AI Health Module
          </Link>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white focus:outline-none"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
          
          {/* Desktop menu */}
          <div className="hidden md:flex space-x-8">
            <Link 
              to="/" 
              className={`font-medium text-lg hover:text-white transition-colors ${isActive('/') ? 'border-b-2 border-white' : 'text-blue-100'}`}
            >
              Home
            </Link>
            <Link 
              to="/analyze" 
              className={`font-medium text-lg hover:text-white transition-colors ${isActive('/analyze') ? 'border-b-2 border-white' : 'text-blue-100'}`}
            >
              Analyze
            </Link>
            <Link 
              to="/about" 
              className={`font-medium text-lg hover:text-white transition-colors ${isActive('/about') ? 'border-b-2 border-white' : 'text-blue-100'}`}
            >
              About
            </Link>
          </div>
        </div>
        
        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-2 space-y-3">
            <Link 
              to="/" 
              className={`block py-2 px-4 rounded ${isActive('/') ? 'bg-white text-primary-600 font-medium' : 'text-white'}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/analyze" 
              className={`block py-2 px-4 rounded ${isActive('/analyze') ? 'bg-white text-primary-600 font-medium' : 'text-white'}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Analyze
            </Link>
            <Link 
              to="/about" 
              className={`block py-2 px-4 rounded ${isActive('/about') ? 'bg-white text-primary-600 font-medium' : 'text-white'}`}
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
          </div>
        )}
      </div>
    </nav>
};

export default Navbar;