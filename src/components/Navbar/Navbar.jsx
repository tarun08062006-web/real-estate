import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { cn } from '../../utils';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Properties', path: '/properties' },
        { name: 'About', path: '/about' },
        { name: 'Services', path: '/services' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav
            className={cn(
                'fixed top-0 left-0 w-full z-50 transition-all duration-500',
                isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'
            )}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <Link to="/" className="flex flex-col items-center">
                        <span className={cn(
                            "text-2xl font-serif font-bold tracking-tighter transition-colors duration-300",
                            isScrolled ? "text-primary" : "text-white"
                        )}>
                            LUXE<span className="text-luxury-gold italic">ESTATES</span>
                        </span>
                        <span className={cn(
                            "text-[10px] uppercase tracking-[0.3em] font-medium transition-colors duration-300",
                            isScrolled ? "text-gray-500" : "text-gray-300"
                        )}>
                            Since 2004
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={cn(
                                    "nav-link",
                                    isScrolled ? "text-primary" : "text-white",
                                    location.pathname === link.path && "after:w-full"
                                )}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <button className="btn-gold !py-2 !px-6 text-sm">
                            Contact Us
                        </button>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className={cn(
                                "p-2 rounded-md transition-colors",
                                isScrolled ? "text-primary" : "text-white"
                            )}
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
                    >
                        <div className="px-4 pt-2 pb-6 space-y-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className="block px-3 py-4 text-base font-medium text-primary hover:text-luxury-gold border-b border-gray-50"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="pt-4 flex flex-col space-y-3">
                                <a href="tel:+1555123456" className="flex items-center text-primary text-sm">
                                    <Phone size={16} className="mr-2 text-luxury-gold" /> +1 (555) 123-456
                                </a>
                                <a href="mailto:info@luxeestates.com" className="flex items-center text-primary text-sm">
                                    <Mail size={16} className="mr-2 text-luxury-gold" /> info@luxeestates.com
                                </a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
