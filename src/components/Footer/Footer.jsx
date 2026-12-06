import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-primary text-white pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="space-y-6">
                        <Link to="/" className="flex flex-col">
                            <span className="text-2xl font-serif font-bold tracking-tighter">
                                LUXE<span className="text-luxury-gold italic">ESTATES</span>
                            </span>
                            <span className="text-[10px] uppercase tracking-[0.3em] font-medium text-gray-400">
                                Since 2004
                            </span>
                        </Link>
                        <p className="text-gray-400 leading-relaxed">
                            Redefining luxury real estate with over 20 years of excellence. We connect distinguished clients with the world's most exceptional properties.
                        </p>
                        <div className="flex space-x-4">
                            {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="p-2 bg-white/5 rounded-full hover:bg-luxury-gold transition-colors">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-serif font-bold mb-6 border-b border-luxury-gold w-fit">Quick Links</h4>
                        <ul className="space-y-4 text-gray-400">
                            {['Home', 'Properties', 'About Us', 'Services', 'Contact'].map((link) => (
                                <li key={link}>
                                    <Link to={`/${link.toLowerCase().replace(' ', '-')}`} className="hover:text-luxury-gold transition-colors">
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-lg font-serif font-bold mb-6 border-b border-luxury-gold w-fit">Services</h4>
                        <ul className="space-y-4 text-gray-400">
                            {['Property Buying', 'Property Selling', 'Investment Consulting', 'Property Management', 'Valuation Services'].map((link) => (
                                <li key={link}>
                                    <a href="#" className="hover:text-luxury-gold transition-colors">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-serif font-bold mb-6 border-b border-luxury-gold w-fit">Get In Touch</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li className="flex items-start gap-3">
                                <MapPin size={20} className="text-luxury-gold shrink-0" />
                                <span>123 Elite Avenue, Beverly Hills, CA 90210</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={20} className="text-luxury-gold shrink-0" />
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={20} className="text-luxury-gold shrink-0" />
                                <span>info@luxeestates.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
                    <p>© 2024 LUXE ESTATES. All rights reserved.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
