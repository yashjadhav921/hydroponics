import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-[#1e293b] text-white pt-20 pb-10 rounded-t-[3rem] mt-20 relative overflow-hidden">
            {/* Abstract Background Shapes */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-green-500 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-[80px]"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="col-span-1 md:col-span-2 space-y-6">
                        <h2 className="text-3xl font-serif font-bold flex items-center gap-2">
                            <span className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                                <span className="text-white text-xl">H</span>
                            </span>
                            HydroMind
                        </h2>
                        <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                            Revolutionizing indoor gardening with smart, automated hydroponic systems.
                            Grow fresh, healthy plants all year round with minimal effort and maximum efficiency.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-green-500 transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-green-500 transition-colors">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-green-500 transition-colors">
                                <Linkedin size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-green-500 transition-colors">
                                <Facebook size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-bold text-xl mb-6">Quick Links</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li><a href="#" className="hover:text-green-400 transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-green-400 transition-colors">Our Technology</a></li>
                            <li><a href="#" className="hover:text-green-400 transition-colors">Plant Collection</a></li>
                            <li><a href="#" className="hover:text-green-400 transition-colors">Success Stories</a></li>
                            <li><a href="#" className="hover:text-green-400 transition-colors">Blog</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-bold text-xl mb-6">Contact Us</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li className="flex items-start gap-3">
                                <MapPin size={20} className="mt-1 text-green-500" />
                                <span>123 Green Valley Rd,<br />Eco City, CA 90210</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={20} className="text-green-500" />
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={20} className="text-green-500" />
                                <span>hello@hydromind.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
                    <p>&copy; 2026 HydroMind Systems. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
