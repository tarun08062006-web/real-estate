import React from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin } from 'lucide-react';

const HeroSection = () => {
    return (
        <section className="relative h-screen w-full overflow-hidden">
            {/* Background Image with Overlay */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
                style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop')`,
                }}
            >
                <div className="absolute inset-0 bg-black/40" />
            </div>

            {/* Content */}
            <div className="relative h-full flex flex-col justify-center items-center text-center px-4">
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-luxury-gold uppercase tracking-[0.4em] text-sm font-semibold mb-6"
                >
                    Luxury Real Estate Excellence
                </motion.span>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="text-white text-5xl md:text-7xl lg:text-8xl font-serif max-w-5xl leading-tight mb-8"
                >
                    Trusted Real Estate Experts with <span className="text-luxury-gold italic">20+ Years</span> of Experience
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="w-full max-w-4xl glass-card p-2 rounded-lg flex flex-col md:flex-row gap-2"
                >
                    <div className="flex-1 flex items-center px-4 border-b md:border-b-0 md:border-r border-gray-100">
                        <MapPin className="text-luxury-gold mr-3" size={20} />
                        <input
                            type="text"
                            placeholder="Where would you like to live?"
                            className="bg-transparent border-none focus:ring-0 w-full py-4 text-primary"
                        />
                    </div>
                    <div className="flex-1 flex items-center px-4">
                        <Search className="text-luxury-gold mr-3" size={20} />
                        <select className="bg-transparent border-none focus:ring-0 w-full py-4 text-primary appearance-none">
                            <option>Property Type</option>
                            <option>Mansion</option>
                            <option>Penthouse</option>
                            <option>Villa</option>
                        </select>
                    </div>
                    <button className="btn-gold !py-4 px-10 flex items-center justify-center gap-2">
                        Search <Search size={18} />
                    </button>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="mt-12 flex gap-6"
                >
                    <button className="btn-gold">View Properties</button>
                    <button className="btn-outline !border-white !text-white hover:!bg-white hover:!text-primary">Contact Us</button>
                </motion.div>
            </div>

            {/* Down Arrow */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
            >
                <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
                    <div className="w-1 h-2 bg-white/50 rounded-full" />
                </div>
            </motion.div>
        </section>
    );
};

export default HeroSection;
