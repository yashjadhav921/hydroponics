import React, { useState } from 'react'
import CardNav from './components/CardNav'
import Dashboard from './components/Dashboard'
import HowItWorks from './components/HowItWorks'
import Footer from './components/Footer'
import { motion, AnimatePresence } from 'framer-motion'
import { Home, LayoutDashboard, Calendar, User, Sprout } from 'lucide-react'

// Dummy logo as SVG component
const Logo = () => (
  <div className="bg-green-100 p-2 rounded-xl text-green-600 shadow-sm border border-green-200">
    <Sprout size={24} />
  </div>
);

function App() {
  // Items config for CardNav matching user's requested sections
  const navItems = [
    {
      label: "Home",
      bgColor: "#0D0716",
      textColor: "#fff",
      links: [
        { label: "Overview", ariaLabel: "Overview" },
        { label: "Our Story", ariaLabel: "Story" }
      ]
    },
    {
      label: "Live Tracking",
      bgColor: "#170D27",
      textColor: "#fff",
      links: [
        { label: "Dashboard", ariaLabel: "Plant Monitor" },
        { label: "Sensors", ariaLabel: "Sensor Health" }
      ]
    },
    {
      label: "How It Works",
      bgColor: "#271E37",
      textColor: "#fff",
      links: [
        { label: "Mechanism", ariaLabel: "How it works" },
        { label: "Automation", ariaLabel: "Automation Logic" }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-gray-800 font-sans selection:bg-green-100 selection:text-green-900 pb-20 md:pb-0">

      {/* 1. CardNav Implementation */}
      <CardNav
        items={navItems}
        logo={<Logo />}
        logoAlt="HydroMind Logo"
        baseColor="#fff"
        menuColor="#1e293b"
        buttonBgColor="#16a34a"
        buttonTextColor="#fff"
      />

      {/* Main Content Area */}
      <main className="pt-24 px-4 md:px-8 max-w-7xl mx-auto">

        {/* Dashboard Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Dashboard />
        </motion.div>

        {/* How It Works Section */}
        <HowItWorks />

      </main>

      {/* Part 4: Footer */}
      <Footer />

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-100 p-4 flex justify-around items-center md:hidden z-30 pb-safe">
        <button className="flex flex-col items-center gap-1 text-green-600">
          <Home size={24} />
          <span className="text-[10px] font-bold">Home</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-400">
          <LayoutDashboard size={24} />
          <span className="text-[10px] font-medium">Live</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-400">
          <Calendar size={24} />
          <span className="text-[10px] font-medium">How</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-400">
          <User size={24} />
          <span className="text-[10px] font-medium">User</span>
        </button>
      </nav>

    </div>
  )
}

export default App
