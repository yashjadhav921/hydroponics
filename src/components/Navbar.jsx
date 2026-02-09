import React from 'react';
import { Sprout, Menu } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 transition-all duration-300 backdrop-blur-md bg-white/70 border-b border-white/20 shadow-sm">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <a href="#home" className="flex items-center gap-2 font-bold text-2xl text-green-700 tracking-tighter hover:scale-105 transition-transform">
                    <div className="bg-green-100 p-2 rounded-xl text-green-600 shadow-sm border border-green-200">
                        <Sprout size={24} />
                    </div>
                    <span>Hydro<span className="text-gray-800">Mind</span></span>
                </a>

                <div className="hidden md:flex items-center gap-8 font-medium text-gray-600">
                    <a href="#home" className="hover:text-green-600 transition-colors relative group">
                        Home
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-500 transition-all group-hover:w-full"></span>
                    </a>
                    <a href="#live-tracking" className="hover:text-green-600 transition-colors relative group">
                        Live Tracking
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-500 transition-all group-hover:w-full"></span>
                    </a>
                    <a href="#how-it-works" className="hover:text-green-600 transition-colors relative group">
                        How It Works
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-500 transition-all group-hover:w-full"></span>
                    </a>
                    <button className="px-6 py-2 bg-gray-900 text-white rounded-full hover:bg-gray-800 shadow-lg hover:shadow-gray-500/30 transition-all transform hover:-translate-y-0.5 text-sm font-semibold">
                        Get Started
                    </button>
                </div>

                <div className="md:hidden text-gray-600">
                    <Menu />
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
