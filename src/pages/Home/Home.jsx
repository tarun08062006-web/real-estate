import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import HeroSection from '../../components/HeroSection/HeroSection';
import PropertyCard from '../../components/PropertyCard/PropertyCard';
import TestimonialSlider from '../../components/TestimonialSlider/TestimonialSlider';
import { PROPERTIES } from '../../data/mockData';
import { Award, Home as HomeIcon, Users, Briefcase } from 'lucide-react';

const StatItem = ({ icon: Icon, value, label, delay }) => {
    const { ref, inView } = useInView({ triggerOnce: true });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay }}
            className="flex flex-col items-center text-center p-8"
        >
            <div className="mb-4 text-luxury-gold">
                <Icon size={48} strokeWidth={1} />
            </div>
            <div className="text-4xl font-serif font-bold text-primary mb-2">{value}</div>
            <div className="text-sm uppercase tracking-[0.2em] text-gray-500 font-medium">{label}</div>
        </motion.div>
    );
};

const Home = () => {
    return (
        <div className="overflow-x-hidden">
            <HeroSection />

            {/* Featured Properties */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-luxury-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Exclusivity</span>
                        <h2 className="section-title">Featured Properties</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto">
                            Discover our hand-picked selection of the most prestigious properties currently available on the market.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {PROPERTIES.map((property) => (
                            <PropertyCard key={property.id} property={property} />
                        ))}
                    </div>

                    <div className="mt-16 text-center">
                        <button className="btn-outline">Browse All Listings</button>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 bg-luxury-cream">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        <StatItem icon={Briefcase} value="20+" label="Years Experience" delay={0.1} />
                        <StatItem icon={HomeIcon} value="500+" label="Properties Sold" delay={0.2} />
                        <StatItem icon={Users} value="1000+" label="Happy Clients" delay={0.3} />
                        <StatItem icon={Award} value="15+" label="Global Awards" delay={0.4} />
                    </div>
                </div>
            </section>

            {/* Experience Section */}
            <section className="py-24 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="lg:w-1/2 relative">
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                                className="relative z-10"
                            >
                                <img
                                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop"
                                    alt="Modern Mansion"
                                    className="rounded-lg shadow-2xl"
                                />
                            </motion.div>
                            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-luxury-gold/10 -z-10 rounded-full blur-3xl" />
                        </div>

                        <div className="lg:w-1/2 space-y-8">
                            <span className="text-luxury-gold uppercase tracking-[0.3em] text-xs font-bold block">Our Legacy</span>
                            <h2 className="text-4xl md:text-5xl font-serif text-primary leading-tight">
                                Two Decades of Excellence in <span className="italic">Luxury Real Estate</span>
                            </h2>
                            <p className="text-gray-600 leading-relaxed text-lg">
                                Since 2004, LUXE ESTATES has been at the forefront of the premium property market. Our commitment to integrity, discretion, and unparalleled service has made us the trusted partner for high-net-worth individuals worldwide.
                            </p>
                            <ul className="space-y-4">
                                {['Direct access to off-market properties', 'Expert negotiation strategies', 'Global network of luxury partners'].map((item) => (
                                    <li key={item} className="flex items-center gap-3 font-medium text-primary">
                                        <div className="w-2 h-2 bg-luxury-gold rounded-full" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <button className="btn-primary">Learn Our Story</button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
                    <span className="text-luxury-gold uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Kind Words</span>
                    <h2 className="section-title">What Our Clients Say</h2>
                </div>
                <TestimonialSlider />
            </section>

            {/* Partners/Brands */}
            <section className="py-20 border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="text-center text-gray-400 uppercase tracking-widest text-sm mb-12">Our Strategic Partners</p>
                    <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
                        {/* Simple text logos for now */}
                        {['FORBES', 'VOGUE', 'ARCHITECTURAL DIGEST', 'THE WALL STREET JOURNAL'].map(brand => (
                            <span key={brand} className="text-xl font-bold tracking-tighter">{brand}</span>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
