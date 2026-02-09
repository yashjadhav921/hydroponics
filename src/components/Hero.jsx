import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf, Sprout } from 'lucide-react';

const Hero = () => {
    return (
        <div className="relative w-full h-screen overflow-hidden flex items-center justify-center">
            {/* Background with animated gradients */}
            <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-blue-50 -z-20"></div>
            <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-green-300/30 blur-[100px] rounded-full animate-pulse-slow"></div>
            <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-300/20 blur-[120px] rounded-full animate-pulse-slow" style={{ animationDelay: '2s' }}></div>

            <div className="glass-panel w-11/12 max-w-6xl mx-auto p-8 rounded-3xl md:p-12 relative z-10 flex flex-col md:flex-row items-center gap-12 border border-white/40 shadow-2xl bg-white/30 backdrop-blur-lg">

                {/* Text Content */}
                <div className="flex-1 space-y-6 text-center md:text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold tracking-wide mb-4 border border-green-200 shadow-sm">
                            <Sprout className="inline-block w-4 h-4 mr-2" />
                            Smart Farming 2.0
                        </span>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
                            Elevate Your <span className="text-green-600">Gardening Game</span> <br />
                            with Hydroponics
                        </h1>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-lg text-gray-600 leading-relaxed max-w-xl"
                    >
                        Monitor pH levels, nutrients, and environment in real-time.
                        Automate your grow system for healthier plants and bigger yields using our innovative ESP32-powered dashboard.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="flex gap-4 justify-center md:justify-start"
                    >
                        <button className="px-8 py-3 bg-green-600 text-white font-bold rounded-2xl shadow-lg hover:bg-green-700 hover:shadow-green-500/30 transition transform hover:-translate-y-1 flex items-center gap-2">
                            Get Started <ArrowRight size={20} />
                        </button>
                        <button className="px-8 py-3 bg-white/80 text-gray-700 font-bold rounded-2xl shadow-sm border border-white hover:bg-white inset-0 backdrop-blur transition transform hover:-translate-y-1">
                            Learn More
                        </button>
                    </motion.div>
                </div>

                {/* Hero Visual/Illustration */}
                <div className="flex-1 w-full max-w-md relative">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="relative z-10"
                    >
                        {/* Abstract Glassmorphism Plant Representation since generate_image failed */}
                        <div className="aspect-square bg-gradient-to-tr from-green-200 to-emerald-100 rounded-[3rem] shadow-inner border border-white/50 flex items-center justify-center overflow-hidden relative">
                            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556955112-28cde3817b0a?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-40"></div>
                            <Leaf size={160} className="text-green-600 drop-shadow-2xl animate-pulse-slow" />

                            {/* Floating Elements */}
                            <motion.div
                                animate={{ y: [0, -20, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                                className="absolute top-10 right-10 p-4 glass-card rounded-2xl flex items-center gap-2 bg-white/80"
                            >
                                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                                <span className="font-bold text-sm text-gray-700">Water 98%</span>
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 20, 0] }}
                                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                                className="absolute bottom-12 left-8 p-4 glass-card rounded-2xl flex items-center gap-2 bg-white/80"
                            >
                                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                                <span className="font-bold text-sm text-gray-700">Light 12h</span>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Decorative blobs */}
                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-yellow-300/30 rounded-full blur-3xl -z-10"></div>
                    <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-300/30 rounded-full blur-3xl -z-10"></div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
