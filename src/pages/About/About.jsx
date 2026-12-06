import React from 'react';
import { motion } from 'framer-motion';
import { Award, Target, Eye, CheckCircle2 } from 'lucide-react';
import { TEAM } from '../../data/mockData';

const About = () => {
    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="relative py-32 bg-primary overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <img
                        src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
                        className="w-full h-full object-cover"
                        alt="Office"
                    />
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-6xl font-serif mb-6"
                    >
                        A Legacy of <span className="text-luxury-gold italic">Excellence</span>
                    </motion.h1>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto font-light leading-relaxed">
                        Founded on the principles of integrity and unmatched personalized service, LUXE ESTATES has redefined luxury living for two decades.
                    </p>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-8">
                            <span className="text-luxury-gold uppercase tracking-widest font-bold">Our Story</span>
                            <h2 className="text-4xl font-serif text-primary">20 Years of Shaping Dreams</h2>
                            <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
                                <p>
                                    In 2004, Alexander Vance recognized a gap in the luxury real estate market—a need for a more personalized, discreet, and analytical approach to high-end property transactions.
                                </p>
                                <p>
                                    What started as a boutique office in Beverly Hills has grown into a global powerhouse, representing some of the most iconic residences in the world. Our journey has been defined by the deep relationships we build with our clients and our unwavering commitment to their success.
                                </p>
                            </div>
                            <div className="grid grid-cols-2 gap-6 pt-6">
                                <div className="border-l-4 border-luxury-gold pl-4">
                                    <div className="text-3xl font-bold text-primary">2004</div>
                                    <div className="text-sm text-gray-500 uppercase tracking-tighter">Year Founded</div>
                                </div>
                                <div className="border-l-4 border-luxury-gold pl-4">
                                    <div className="text-3xl font-bold text-primary">$2B+</div>
                                    <div className="text-sm text-gray-500 uppercase tracking-tighter">Total Sales</div>
                                </div>
                            </div>
                        </div>
                        <div className="relative">
                            <img
                                src="https://images.unsplash.com/photo-1577412647305-991150c7d163?q=80&w=2070&auto=format&fit=crop"
                                alt="Architecture"
                                className="rounded-lg shadow-2xl relative z-10"
                            />
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-luxury-gold border-8 border-white p-6 rounded-full flex items-center justify-center text-white font-serif italic text-2xl z-20 text-center leading-tight">
                                20 Years
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission/Vision */}
            <section className="py-24 bg-luxury-cream">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            { icon: Target, title: 'Our Mission', content: 'To provide unparalleled expertise and exceptional service that empowers our clients to achieve their real estate dreams with confidence and peace of mind.' },
                            { icon: Eye, title: 'Our Vision', content: 'To remain the global benchmark for luxury real estate, setting the standard for innovation, integrity, and personalized client care.' },
                            { icon: Award, title: 'Our Values', content: 'Integrity, discretion, and excellence are not just words to us—they are the foundation upon which every interaction and transaction is built.' }
                        ].map((item, i) => (
                            <div key={i} className="bg-white p-10 rounded-lg shadow-md hover:shadow-xl transition-all group">
                                <item.icon className="text-luxury-gold mb-6 group-hover:scale-110 transition-transform" size={40} />
                                <h3 className="text-2xl font-serif font-bold mb-4">{item.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{item.content}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <span className="text-luxury-gold uppercase tracking-widest font-bold block mb-4">Our Leadership</span>
                        <h2 className="text-4xl font-serif text-primary">Meet the Experts</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
                        {TEAM.map((member, i) => (
                            <div key={i} className="text-center group">
                                <div className="relative overflow-hidden rounded-lg mb-6 aspect-[4/5]">
                                    <img
                                        src={member.photo}
                                        alt={member.name}
                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                                    />
                                </div>
                                <h3 className="text-2xl font-serif font-bold text-primary mb-1">{member.name}</h3>
                                <p className="text-luxury-gold font-medium uppercase tracking-widest text-sm mb-4">{member.role}</p>
                                <p className="text-gray-500 max-w-xs mx-auto text-sm">{member.bio}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline/Milestones */}
            <section className="py-24 bg-primary text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-serif text-center mb-20">Growing Our Legacy</h2>
                    <div className="space-y-12 max-w-3xl mx-auto">
                        {[
                            { year: '2004', event: 'First office opened in Beverly Hills by Alexander Vance.' },
                            { year: '2010', event: 'Expanded to New York City and London markets.' },
                            { year: '2015', event: 'Launched the Global Concierge division for ultra-high-net-worth clients.' },
                            { year: '2024', event: 'Celebrating 20 years of excellence and $2B in total sales.' }
                        ].map((milestone, i) => (
                            <div key={i} className="flex gap-8 group">
                                <div className="text-3xl font-serif text-luxury-gold font-bold w-24 shrink-0 transition-transform group-hover:scale-110">{milestone.year}</div>
                                <div className="relative pl-8 border-l border-white/20 pb-8">
                                    <div className="absolute left-[-5px] top-2 w-[10px] h-[10px] bg-luxury-gold rounded-full" />
                                    <div className="text-xl font-light text-gray-300">{milestone.event}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
