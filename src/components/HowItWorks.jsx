import React from 'react';
import { motion } from 'framer-motion';
import { Settings, Activity, Smartphone, Sprout } from 'lucide-react';

const HowItWorks = () => {
    const steps = [
        {
            title: "Smart Sensors",
            icon: <Settings size={32} className="text-white" />,
            desc: "Continuous monitoring of pH, TDS, and water levels.",
            color: "bg-blue-500",
            shadow: "shadow-blue-200"
        },
        {
            title: "Auto-Dosing",
            icon: <Sprout size={32} className="text-white" />,
            desc: "Precise nutrient delivery based on real-time plant data.",
            color: "bg-green-500",
            shadow: "shadow-green-200"
        },
        {
            title: "Growth Tracking",
            icon: <Activity size={32} className="text-white" />,
            desc: "Visual analytics and alerts for optimal growth cycles.",
            color: "bg-purple-500",
            shadow: "shadow-purple-200"
        },
        {
            title: "Remote Control",
            icon: <Smartphone size={32} className="text-white" />,
            desc: "Manage your garden from anywhere via the app.",
            color: "bg-orange-500",
            shadow: "shadow-orange-200"
        }
    ];

    return (
        <div className="py-24 px-4 bg-white relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-gray-50 rounded-full blur-3xl -z-10 opacity-50"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-50 rounded-full blur-3xl -z-10 opacity-50"></div>

            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-20">
                    <span className="text-green-600 font-bold uppercase tracking-widest text-xs border border-green-200 px-3 py-1 rounded-full bg-green-50">System Workflow</span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mt-6">How It Works</h2>
                    <p className="text-gray-500 mt-4 max-w-2xl mx-auto">Our automated process ensures your plants get exactly what they need, when they need it.</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 px-4">
                    {steps.map((step, idx) => (
                        <div
                            key={idx}
                            className="group relative"
                        >
                            {/* 3D Cube Effect Container */}
                            <div className={`
                            relative z-20 bg-white rounded-[2rem] p-8 h-full min-h-[320px] flex flex-col items-center text-center
                            border border-gray-100 transition-all duration-500 ease-out
                            group-hover:-translate-y-4 group-hover:shadow-2xl ${step.shadow}
                        `}>
                                {/* Icon Box */}
                                <div className={`
                                w-20 h-20 ${step.color} rounded-2xl flex items-center justify-center shadow-lg mb-8
                                transform rotate-3 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500
                            `}>
                                    {step.icon}
                                </div>

                                <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h3>
                                <p className="text-gray-500 leading-relaxed text-sm font-medium">{step.desc}</p>

                                {/* Bottom Indicator */}
                                <div className="mt-auto pt-8">
                                    <div className={`w-12 h-1.5 ${step.color} rounded-full opacity-20 group-hover:opacity-100 transition-opacity`}></div>
                                </div>
                            </div>

                            {/* Depth Layer (Cube Shadow) */}
                            <div className={`
                            absolute inset-0 top-4 left-4 rounded-[2rem] -z-10
                            ${step.color} opacity-0 group-hover:opacity-100
                            transition-all duration-500 blur-sm
                        `}></div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HowItWorks;
