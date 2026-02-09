import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Droplets, Wind, Thermometer, Activity,
  Power, ArrowLeft, ChevronRight
} from 'lucide-react';
import Masonry from './Masonry';

const Dashboard = () => {
  const [selectedPlant, setSelectedPlant] = useState(null);
  const [pumpStatus, setPumpStatus] = useState(false);

  // Scroll to top when a plant is selected
  React.useEffect(() => {
    if (selectedPlant) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedPlant]);

  const plants = [
    {
      id: 1,
      name: "Flowering Maple",
      latin: "Abutilon",
      img: "https://greenorchid.co.in/wp-content/uploads/2020/11/Flowering-maple-500x550-1.jpg",
      height: 400,
      ph: 6.2,
      tds: 850,
      humidity: 65,
      temp: 24,
      desc: "Perfect for hydroponic systems requiring moderate nutrients."
    },
    {
      id: 2,
      name: "Bromeliad",
      latin: "Bromeliaceae",
      img: "/assets/img/Bromeliad.jpg",
      height: 300,
      ph: 5.8,
      tds: 600,
      humidity: 70,
      temp: 26,
      desc: "Thrives in high humidity and controlled pH environments."
    },
    {
      id: 3,
      name: "Angel Wing",
      latin: "Caladium",
      img: "/assets/img/Angle Wing.JPG",
      height: 500,
      ph: 6.5,
      tds: 720,
      humidity: 60,
      temp: 22,
      desc: "Requires precise nutrient dosing for vibrant leaf coloration."
    },
    {
      id: 4,
      name: "Swiss Cheese",
      latin: "Monstera",
      img: "/assets/img/Swiss cheese.jpg",
      height: 350,
      ph: 6.0,
      tds: 900,
      humidity: 75,
      temp: 25,
      desc: "Ideally suited for larger systems with plenty of root space."
    },
    {
      id: 5,
      name: "Fiddle Leaf",
      latin: "Ficus lyrata",
      img: "/assets/img/Fiddle leaf.jpg",
      height: 450,
      ph: 6.8,
      tds: 800,
      humidity: 55,
      temp: 23,
      desc: "Needs consistent monitoring of TDS levels to avoid leaf burn."
    },
    {
      id: 6,
      name: "Snake Plant",
      latin: "Sansevieria",
      img: "/assets/img/Snake plant.jpg",
      height: 300,
      ph: 7.0,
      tds: 500,
      humidity: 40,
      temp: 28,
      desc: "Low maintenance, highly resilient to pH fluctuations."
    },
    {
      id: 7,
      name: "Peace Lily",
      latin: "Spathiphyllum",
      img: "/assets/img/Peace Lily.jpg",
      height: 420,
      ph: 6.0,
      tds: 750,
      humidity: 70,
      temp: 24,
      desc: "Excellent air purifier, loves consistent moisture."
    },
    {
      id: 8,
      name: "Rubber Plant",
      latin: "Ficus elastica",
      img: "/assets/img/Rubber Plant.JPG",
      height: 550,
      ph: 6.5,
      tds: 850,
      humidity: 60,
      temp: 25,
      desc: "Large glossy leaves, requires good light and nutrients."
    },
    {
      id: 9,
      name: "Aloe Vera",
      latin: "Aloe barbadensis",
      img: "/assets/img/Aloe Vera.png",
      height: 280,
      ph: 7.2,
      tds: 450,
      humidity: 30,
      temp: 27,
      desc: "Succulent that needs dry periods between watering."
    },
    {
      id: 10,
      name: "Spider Plant",
      latin: "Chlorophytum",
      img: "/assets/img/Spider Plant.jpg",
      height: 380,
      ph: 6.3,
      tds: 600,
      humidity: 50,
      temp: 22,
      desc: "Fast growing, produces offshoots easily."
    },
    {
      id: 11,
      name: "Pothos",
      latin: "Epipremnum",
      img: "/assets/img/Pothos.png",
      height: 480,
      ph: 6.1,
      tds: 700,
      humidity: 65,
      temp: 25,
      desc: "Trailing vine, very forgiving and hardy."
    },
    {
      id: 12,
      name: "ZZ Plant",
      latin: "Zamioculcas",
      img: "/assets/img/ZZ plant.jpg",
      height: 320,
      ph: 6.8,
      tds: 550,
      humidity: 40,
      temp: 26,
      desc: "Tolerates low light and neglect well."
    },
    {
      id: 13,
      name: "Fern",
      latin: "Nephrolepis",
      img: "/assets/img/Fern.jpg",
      height: 360,
      ph: 5.5,
      tds: 650,
      humidity: 80,
      temp: 21,
      desc: "Requires high humidity and consistent moisture."
    },
    {
      id: 14,
      name: "Cactus",
      latin: "Cactaceae",
      img: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      height: 250,
      ph: 6.5,
      tds: 400,
      humidity: 20,
      temp: 30,
      desc: "Desert plant, needs very low humidity."
    },
    {
      id: 15,
      name: "Bamboo",
      latin: "Dracaena",
      img: "/assets/img/bamboo.jpg",
      height: 520,
      ph: 6.0,
      tds: 300,
      humidity: 60,
      temp: 24,
      desc: "Symbol of luck, grows directly in water."
    }
  ];

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto font-sans min-h-[80vh]">
      <AnimatePresence mode="wait">
        {!selectedPlant ? (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-16"
          >
            {/* Part 1: Hero / Brief Intro */}
            <div className="flex flex-col lg:flex-row items-center gap-12 bg-[#F0FDF4] rounded-[3rem] p-8 md:p-16 relative overflow-hidden mb-20">
              <div className="lg:w-1/2 z-10 space-y-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-[#15803d] text-white px-3 py-1 text-xs font-bold rounded-full uppercase tracking-widest">Smart System</span>
                  <span className="font-bold text-gray-500 uppercase tracking-widest text-xs">Gen 2.0</span>
                </div>
                <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 leading-tight">
                  Automated Care for <br />
                  Your Indoor <span className="relative inline-block text-[#16a34a]">
                    Oasis
                    <svg className="absolute w-full h-3 -bottom-1 left-0 text-green-200" viewBox="0 0 100 10" preserveAspectRatio="none">
                      <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
                    </svg>
                  </span>
                </h1>
                <p className="text-gray-600 text-lg md:text-xl leading-relaxed max-w-lg">
                  Our intelligent hydroponic monitoring system ensures your plants thrive with precise nutrient delivery and real-time environmental tracking.
                </p>
                <div className="flex gap-4 pt-4">
                  <button className="bg-[#16a34a] hover:bg-[#15803d] text-white px-8 py-3.5 rounded-full font-bold transition-all shadow-lg shadow-green-900/20 flex items-center gap-2">
                    System Overview <ChevronRight size={18} />
                  </button>
                </div>
              </div>

              <div className="lg:w-1/2 relative z-10 flex justify-center">
                <div className="relative w-full max-w-md aspect-[4/5]">
                  <div className="absolute top-10 right-0 bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-xl z-20 animate-bounce-slow border border-green-100">
                    <div className="flex items-center gap-3">
                      <div className="bg-green-100 p-2 rounded-full text-green-600"><Activity size={20} /></div>
                      <div className="font-bold text-sm text-gray-800">System Status <br /><span className="text-green-600 text-lg">Optimal</span></div>
                    </div>
                  </div>
                  <img
                    src="https://images.unsplash.com/photo-1530968464165-7a1861faafb9?q=80&w=800&auto=format&fit=crop"
                    alt="Hydroponic Setup"
                    className="w-full h-full object-cover rounded-[3rem] shadow-2xl mask-image-blob"
                  />
                  {/* Circle Graphics */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border border-green-200 rounded-full -z-10 opacity-60"></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[130%] h-[130%] border border-green-100/50 rounded-full -z-20 opacity-40"></div>
                </div>
              </div>
            </div>

            {/* Part 2: Plant Collection with Instruction */}
            <div className="text-center max-w-7xl mx-auto px-4 pb-20">
              <div className="mb-12 space-y-4">
                <h2 className="text-4xl font-serif font-bold text-gray-900">Live Plant Monitor</h2>
                <div className="inline-flex items-center gap-2 bg-black text-white px-6 py-2 rounded-full animate-pulse">
                  <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                  <span className="font-medium text-sm uppercase tracking-wider">Tap any plant below to view details & controls</span>
                </div>
              </div>

              <Masonry
                items={plants}
                onItemClick={(item) => setSelectedPlant(item)}
                stagger={0.1}
                duration={0.8}
              />
            </div>
          </motion.div>
        ) : (
          /* Detailed Monitor View */
          <motion.div
            key="details"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            className="max-w-5xl mx-auto"
          >
            <button
              onClick={() => setSelectedPlant(null)}
              className="mb-8 flex items-center gap-2 text-gray-500 hover:text-green-600 font-bold transition-colors"
            >
              <ArrowLeft size={20} /> Back to Collection
            </button>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Visual Side */}
              <div className="relative bg-gradient-to-br from-green-50 to-white rounded-[3rem] p-12 flex items-center justify-center">
                <motion.img
                  layoutId={`plant-img-${selectedPlant.id}`}
                  src={selectedPlant.img}
                  className="w-full max-w-sm drop-shadow-2xl"
                  alt={selectedPlant.name}
                />
                <div className="absolute top-8 left-8">
                  <h2 className="text-3xl font-bold text-gray-800">{selectedPlant.name}</h2>
                  <p className="text-green-600 font-medium italic">{selectedPlant.latin}</p>
                </div>
              </div>

              {/* Controls Side */}
              <div className="space-y-8">
                <div className="mb-8">
                  <span className="text-sm font-bold text-green-600 uppercase tracking-widest mb-2 block">Live Monitoring</span>
                  <h2 className="text-4xl font-serif font-bold text-gray-900">Hydroponics Monitoring System</h2>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {/* pH Card */}
                  <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100 hover:shadow-lg transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-3 bg-white rounded-2xl shadow-sm text-blue-500">
                        <Droplets size={24} />
                      </div>
                      <Activity size={20} className="text-blue-300" />
                    </div>
                    <span className="text-gray-500 text-sm font-bold uppercase">pH Level</span>
                    <div className="text-4xl font-extrabold text-blue-600 mt-1">{selectedPlant.ph}</div>
                  </div>

                  {/* TDS Card */}
                  <div className="bg-orange-50 p-6 rounded-3xl border border-orange-100 hover:shadow-lg transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-3 bg-white rounded-2xl shadow-sm text-orange-500">
                        <Wind size={24} />
                      </div>
                      <Activity size={20} className="text-orange-300" />
                    </div>
                    <span className="text-gray-500 text-sm font-bold uppercase">TDS Level</span>
                    <div className="text-4xl font-extrabold text-orange-600 mt-1">{selectedPlant.tds}<span className="text-lg text-orange-400 ml-1">ppm</span></div>
                  </div>

                  {/* Humidity Card */}
                  <div className="bg-green-50 p-6 rounded-3xl border border-green-100 hover:shadow-lg transition-shadow col-span-2 flex items-center justify-between">
                    <div>
                      <span className="text-gray-500 text-sm font-bold uppercase">Humidity</span>
                      <div className="text-4xl font-extrabold text-green-600 mt-1">{selectedPlant.humidity}<span className="text-xl">%</span></div>
                    </div>
                    <div className="w-16 h-16 rounded-full border-4 border-green-200 flex items-center justify-center relative">
                      <span className="text-xs font-bold text-green-600">Good</span>
                    </div>
                  </div>
                </div>

                {/* Interactive Pump Control */}
                <div className="mt-8 bg-gray-900 rounded-[2rem] p-2 flex relative shadow-2xl">
                  <motion.div
                    className="absolute top-2 bottom-2 w-[calc(50%-8px)] bg-[#4F772D] rounded-[1.5rem] shadow-lg z-0"
                    animate={{
                      x: pumpStatus ? "100%" : "0%",
                      backgroundColor: pumpStatus ? "#4F772D" : "#ef4444"
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />

                  <button
                    onClick={() => setPumpStatus(false)}
                    className={`flex-1 relative z-10 py-6 rounded-[1.5rem] font-bold text-lg transition-colors flex items-center justify-center gap-2 ${!pumpStatus ? 'text-white' : 'text-gray-400 hover:text-white'}`}
                  >
                    <Power size={20} /> Pump OFF
                  </button>

                  <button
                    onClick={() => setPumpStatus(true)}
                    className={`flex-1 relative z-10 py-6 rounded-[1.5rem] font-bold text-lg transition-colors flex items-center justify-center gap-2 ${pumpStatus ? 'text-white' : 'text-gray-400 hover:text-white'}`}
                  >
                    <Activity size={20} className={pumpStatus ? 'animate-spin' : ''} /> Pump ON
                  </button>
                </div>

                <p className="text-xs text-gray-400 text-center mt-4">
                  *System automatically adjusts nutrient flow when Pump is active.
                </p>

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
