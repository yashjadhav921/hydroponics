import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Calendar, Droplet } from 'lucide-react';

const Plants = () => {
    const plants = [
        {
            name: "Lettuce",
            botanical: "Lactuca Sativa",
            image: "https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?q=80&w=800&auto=format&fit=crop",
            water: "Low",
            light: "Medium"
        },
        {
            name: "Coriander",
            botanical: "Cilantro",
            image: "https://images.unsplash.com/photo-1589923188900-85dae5233271?q=80&w=800&auto=format&fit=crop",
            water: "Medium",
            light: "High"
        },
        {
            name: "Spinach",
            botanical: "Amaranthus", // Note: Usually Spinacia oleracea, but matching image text sort of
            image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?q=80&w=800&auto=format&fit=crop",
            water: "High",
            light: "Low"
        }
    ];

    return (
        <div className="py-16">
            <div className="container mx-auto px-6">
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <span className="text-orange-500 font-bold uppercase tracking-wider text-sm flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-orange-500"></span> Recommendation
                        </span>
                        <h3 className="text-3xl font-bold text-gray-800 mt-2">Optimal Plants</h3>
                    </div>
                    <a href="#" className="hidden md:block text-gray-400 hover:text-green-600 transition-colors">see all</a>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {plants.map((plant, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -5 }}
                            className="glass-card bg-white/60 p-4 rounded-3xl overflow-hidden relative group border border-white/70 shadow-sm hover:shadow-xl transition-all"
                        >
                            <div className="h-48 rounded-2xl overflow-hidden mb-4 relative">
                                <img
                                    src={plant.image}
                                    alt={plant.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute top-2 right-2 bg-white/80 backdrop-blur rounded-full p-2">
                                    <Leaf className="w-4 h-4 text-green-600" />
                                </div>
                            </div>

                            <div className="px-2 pb-2">
                                <h4 className="text-xl font-bold text-gray-800">{plant.name}</h4>
                                <p className="text-sm text-gray-500 italic mb-4">({plant.botanical})</p>

                                <div className="flex justify-between items-center text-xs text-gray-500 bg-gray-50 rounded-xl p-3">
                                    <div className="flex items-center gap-1">
                                        <Droplet className="w-3 h-3 text-blue-400" />
                                        <span>{plant.water} Water</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Calendar className="w-3 h-3 text-orange-400" />
                                        <span>14 Days</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Plants;
