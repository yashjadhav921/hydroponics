import React, { useRef, useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

const CardNav = ({ items, logo, logoAlt, baseColor, menuColor, buttonBgColor, buttonTextColor }) => {
    const containerRef = useRef(null);
    const contentRef = useRef(null);
    const [isOpen, setIsOpen] = useState(false);
    const [tl, setTl] = useState(null);

    const { contextSafe } = useGSAP({ scope: containerRef });

    // Initialize timeline
    useGSAP(() => {
        const timeline = gsap.timeline({ paused: true });

        // 1. Expand the container height/width
        timeline.to(containerRef.current, {
            height: "auto",
            duration: 0.6,
            ease: "power3.inOut",
        });

        // 2. Animate the cards in
        timeline.from(".nav-card", {
            y: 20,
            opacity: 0,
            stagger: 0.1,
            duration: 0.4,
            ease: "power2.out",
        }, "-=0.3");

        setTl(timeline);
    }, { scope: containerRef });

    const toggle = contextSafe(() => {
        if (!tl) return;

        // Toggle state immediately
        setIsOpen(prev => !prev);

        // Control timeline based on the *next* state (which is !isOpen)
        if (!isOpen) {
            tl.play();
        } else {
            tl.reverse();
        }
    });

    return (
        <div className="fixed top-4 left-0 w-full z-50 px-4 md:px-8 flex justify-center">
            <div
                ref={containerRef}
                className="w-full max-w-7xl bg-white shadow-2xl overflow-hidden relative"
                style={{
                    borderRadius: "24px",
                    height: "80px", // Initial closed height
                    backgroundColor: baseColor
                }}
            >
                {/* Header Section */}
                <div className="flex items-center justify-between px-6 py-4 h-[80px]">
                    {/* Hamburger / Close Toggle */}
                    <button
                        onClick={toggle}
                        className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors focus:outline-none"
                        style={{ color: menuColor }}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>

                    {/* Logo */}
                    <div className="flex items-center justify-center">
                        {logo}
                    </div>

                    {/* CTA Button */}
                    <button
                        className="px-6 py-2.5 rounded-full font-semibold text-sm transition-transform hover:scale-105 active:scale-95 hidden md:block"
                        style={{ backgroundColor: buttonBgColor, color: buttonTextColor }}
                    >
                        Get Started
                    </button>

                    {/* Mobile spacer if button hidden */}
                    <div className="w-10 md:hidden"></div>
                </div>

                {/* Expanded Content Section */}
                <div ref={contentRef} className="px-4 pb-4 md:px-6 md:pb-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {items.map((item, idx) => (
                            <div
                                key={idx}
                                className="nav-card p-6 md:p-8 rounded-[20px] flex flex-col justify-between min-h-[300px] group transition-all hover:scale-[1.01]"
                                style={{ backgroundColor: item.bgColor, color: item.textColor }}
                            >
                                {/* Title */}
                                <h3 className="text-3xl font-bold mb-8">{item.label}</h3>

                                {/* Links */}
                                <ul className="space-y-4">
                                    {item.links.map((link, lIdx) => (
                                        <li key={lIdx}>
                                            <a href="#" className="flex items-center gap-2 text-lg font-medium opacity-70 hover:opacity-100 transition-opacity">
                                                <ArrowUpRight size={18} />
                                                {link.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CardNav;
