import React from 'react';
import { LayoutDashboard, Sprout, Calendar, ShoppingCart, Leaf } from 'lucide-react';

const Sidebar = () => {
    return (
        <aside className="fixed left-0 top-0 h-screen w-24 bg-white border-r border-gray-100 flex flex-col items-center py-8 z-50 hidden md:flex font-sans">
            {/* Logo */}
            <div className="mb-12">
                <div className="w-10 h-10 bg-white border border-gray-200 rounded-xl flex items-center justify-center text-green-600 font-bold text-xl shadow-sm">
                    P
                </div>
            </div>

            {/* Nav Items */}
            <nav className="flex-1 flex flex-col gap-8 w-full items-center">
                <button className="w-12 h-12 bg-green-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-green-200 transition-transform hover:scale-105 active:scale-95">
                    <Leaf size={24} fill="currentColor" />
                </button>

                <button className="w-12 h-12 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-2xl flex items-center justify-center transition-all">
                    <LayoutDashboard size={24} />
                </button>

                <button className="w-12 h-12 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-2xl flex items-center justify-center transition-all">
                    <Calendar size={24} />
                </button>

                <button className="w-12 h-12 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-2xl flex items-center justify-center transition-all">
                    <ShoppingCart size={24} />
                </button>
            </nav>
        </aside>
    );
};

export default Sidebar;
