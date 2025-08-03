
import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

// Navbar component start
export default function Navbar() {

  // --- State management ---
  const [openDropdown, setOpenDropdown] = useState(null); // Track karta hai kaunsa dropdown open hai
  const [menuOpen, setMenuOpen] = useState(false);        // Mobile menu ke liye toggle state
  const navigate = useNavigate();                          // Programmatic navigation ke liye


  // --- JSX rendering start ---
  return (
    <nav className="fixed top-0 left-0 w-full z-50">
      <div className="flex justify-between items-center h-15  px-0.1 font-medium text-xl bg-[#1a1a1a] text-[#f5f5f5]">

        {/* Logo Section */}
        <div className='text-base sm:text-lg md:text-3xl font-bold' style={{ fontFamily: "'Wix Madefor Display', sans-serif" }}>
           Challan App
        </div> 

        {/* Hamburger Icon for Mobile Menu */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="sm:hidden md:hidden  text-2xl p-2">
          {menuOpen ? <X /> : <Menu />}
        </button>

        {/* --- Mobile Menu --- */}
        {menuOpen && (
          <div className='sm:hidden absolute top-16 left-0 w-full bg-white z-50 flex flex-col px-5 py-4 space-y-3 text-gray-800 rounded-b-lg'>
            <Link to="/" className="hover:text-blue-600">Home</Link>
            <Link to="/mn" className="hover:text-blue-600">MN</Link>
            <Link to="vn" className="hover:text-blue-600">VN</Link>
            <button  className="w-full text-left hover:bg-gray-100 px-3 py-2 rounded">Login</button>
            <button  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-full">Sign up</button>
          </div>
        )}

        {/* --- Desktop Menu --- */}
        <div className="hidden sm:flex items-center space-x-6">
          <Link to="/" className='cursor-pointer'>Home</Link>
          <Link to="/mn">MN</Link>
          <Link to="vn" className='flex items-center gap-1 text-white font-light-100 hover:text-blue-600 transition-colors duration-200'>VN</Link> 
           <input
               type="text"
                placeholder="Enter your name"
                class="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        
        {/* Login & Signup Buttons (Desktop) */}
        <div className='hidden sm:flex items-center space-x-4'>
          <button className='text-sm border border-white  px-3 py-2 rounded cursor-pointer' >Login</button>
          <button className='text-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-semibold px-5 py-2 rounded-full shadow-sm hover:shadow-md transition duration-300 cursor-pointer' >Sign Up</button>
        </div>
      </div>
    </nav>  
  );
}
