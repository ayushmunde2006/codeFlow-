import React from 'react'
import {useState} from 'react'
import { Menu} from 'lucide-react';
import { X } from 'lucide-react';

import logo from './assets/logo.png';

function Navbar() {
  const [mobileMenu,setMenu]=useState(false);
  return (
    <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-slate-950/20 backdrop-blur-sm">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex justify-between items-center h-14 sm:h-16 md:h-20">
          
          {/* Logo */}
          <div className="flex items-center space-x-1 group cursor-pointer">
            <img src={logo} alt="codeflow" className="w-6 h-6 sm:w-8 sm:h-8"/>
            
            <span className="text-lg sm:text-xl md:text-2xl font-medium">
              <span className="text-white">code</span>
              <span className="text-blue-400">flow</span>
            </span>
          </div>

          {/* Nav links */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <a href="#" className="text-gray-300 hover:text-white text-sm lg:text-base">Features</a>
            <a href="#" className="text-gray-300 hover:text-white text-sm lg:text-base">Price</a>
            <a href="#" className="text-gray-300 hover:text-white text-sm lg:text-base">Testimonials</a>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 text-gray-300 hover:text-white  " onClick={()=> setMenu((prev)=>!prev)}>
          {mobileMenu ? (< X className="w-5 h-5 sm:w-6 sm:h-6" /> ) : (
            <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
          )
      
        }
          </button>

        </div>
      </div>
      {mobileMenu && <div className="md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-slate-800 animate-in  slide-in-from-top duration-300 "  >
      <div className="px-4 py-4 sm:py-6 spcae-y-3 sm:space-y-4"> <a onClick={()=>setMenu(false)} href="#" className="block text-gray-300 hover:text-white text-sm lg:text-base">Features</a>
            <a href="#" onClick={()=>setMenu(false)} className=" block text-gray-300 hover:text-white text-sm lg:text-base">Price</a>
            <a href="#" onClick={()=>setMenu(false)}
            className="block text-gray-300 hover:text-white text-sm lg:text-base">Testimonials</a>
        </div></div>}
    </nav>
  )
}

export default Navbar