import React from 'react';

const Navbar = () => {
  return (
    <nav className="navbar bg-white shadow-lg px-6 lg:px-12 py-4 sticky top-0 z-50">
      {/* Left Side - Logo */}
      <div className="flex-1">
        <div className="flex items-center space-x-3">
          <div>
            <span className="font-bold text-2xl text-gray-800">CS — Ticket System</span>
          </div>
        </div>
      </div>
      
      {/* Right Side - All Navigation Buttons */}
      <div className="flex-none">
        <div className="hidden lg:flex items-center space-x-6">
          <a href="#" className="text-gray-600 hover:text-blue-600 font-medium">Home</a>
          <a href="#" className="text-gray-600 hover:text-blue-600 font-medium">FAQ</a>
          <a href="#" className="text-gray-600 hover:text-blue-600 font-medium">Changelog</a>
          <a href="#" className="text-gray-600 hover:text-blue-600 font-medium">Blog</a>
          <a href="#" className="text-gray-600 hover:text-blue-600 font-medium">Download</a>
          <a href="#" className="text-gray-600 hover:text-blue-600 font-medium">Contact</a>
          <button 
            className="text-white font-semibold px-6 py-2 rounded-lg border-0 hover:opacity-90 transition-opacity"
            style={{
              background: 'linear-gradient(135deg, #632EE3 0%, #9F62F2 100%)'
            }}
          >
            + New Ticket
          </button>
        </div>
        
        {/* Mobile Menu Button */}
        <div className="dropdown lg:hidden ml-4">
          <label tabIndex={0} className="btn btn-ghost btn-circle">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </label>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow-lg bg-white rounded-lg w-52 right-0 border">
            <li><a className="text-gray-600 hover:text-blue-600 font-medium">Home</a></li>
            <li><a className="text-gray-600 hover:text-blue-600 font-medium">FAQ</a></li>
            <li><a className="text-gray-600 hover:text-blue-600 font-medium">Changelog</a></li>
            <li><a className="text-gray-600 hover:text-blue-600 font-medium">Blog</a></li>
            <li><a className="text-gray-600 hover:text-blue-600 font-medium">Download</a></li>
            <li><a className="text-gray-600 hover:text-blue-600 font-medium">Contact</a></li>
            <li>
              <a 
                className="text-white font-semibold px-4 py-2 rounded-lg mt-2 border-0 hover:opacity-90 transition-opacity"
                style={{
                  background: 'linear-gradient(135deg, #632EE3 0%, #9F62F2 100%)'
                }}
              >
                + New Ticket
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;