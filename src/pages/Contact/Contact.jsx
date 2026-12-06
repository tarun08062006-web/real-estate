import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';

const Contact = () => {
    return (
        <div className="pt-24 pb-20">
            {/* Header */}
            <section className="py-20 bg-luxury-cream overflow-hidden relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-5xl md:text-6xl font-serif text-primary mb-6"
                    >
                        Let's Start a <span className="text-luxury-gold italic">Conversation</span>
                    </motion.h1>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                        Whether you're looking to acquire your dream estate or list a premium property, our experts are here to guide you every step of the way.
                    </p>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-luxury-gold/5 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-[-60px] relative z-20">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Contact Info Sidebar */}
                    <div className="lg:col-span-1 space-y-8">
                        <div className="bg-primary text-white p-10 rounded-2xl shadow-2xl">
                            <h3 className="text-2xl font-serif font-bold mb-8 text-luxury-gold">Contact Information</h3>

                            <div className="space-y-8">
                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-white/10 rounded-lg text-luxury-gold">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-400 uppercase tracking-widest font-bold mb-1">Phone</div>
                                        <div className="text-lg font-medium">+1 (555) 123-4567</div>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-white/10 rounded-lg text-luxury-gold">
                                        <Mail size={20} />
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-400 uppercase tracking-widest font-bold mb-1">Email</div>
                                        <div className="text-lg font-medium">concierge@luxeestates.com</div>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-white/10 rounded-lg text-luxury-gold">
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-400 uppercase tracking-widest font-bold mb-1">Office</div>
                                        <div className="text-lg font-medium">123 Elite Avenue,<br />Beverly Hills, CA 90210</div>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="p-3 bg-white/10 rounded-lg text-luxury-gold">
                                        <Clock size={20} />
                                    </div>
                                    <div>
                                        <div className="text-sm text-gray-400 uppercase tracking-widest font-bold mb-1">Hours</div>
                                        <div className="text-lg font-medium">Mon - Fri: 9AM - 6PM<br />Sat - Sun: By Appointment</div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12 pt-12 border-t border-white/10">
                                <div className="flex gap-4">
                                    {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                                        <a key={i} href="#" className="p-3 bg-white/5 rounded-full hover:bg-luxury-gold transition-all duration-300">
                                            <Icon size={20} />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Map Placeholder */}
                        <div className="bg-gray-200 h-64 rounded-2xl overflow-hidden relative group">
                            <img
                                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop"
                                alt="Map View"
                                className="w-full h-full object-cover grayscale opacity-50 group-hover:opacity-100 transition-opacity"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-luxury-gold/20 flex items-center gap-3">
                                    <MapPin className="text-luxury-gold" />
                                    <span className="font-bold text-primary">Get Directions</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2 bg-white p-10 md:p-16 rounded-2xl shadow-xl border border-gray-100">
                        <h2 className="text-3xl font-serif font-bold text-primary mb-8">Send a Message</h2>
                        <form className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-widest font-bold text-gray-400 pl-1">First Name</label>
                                    <input
                                        type="text"
                                        placeholder="John"
                                        className="w-full px-5 py-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-luxury-gold/20 focus:bg-white transition-all outline-none"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-widest font-bold text-gray-400 pl-1">Last Name</label>
                                    <input
                                        type="text"
                                        placeholder="Doe"
                                        className="w-full px-5 py-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-luxury-gold/20 focus:bg-white transition-all outline-none"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-widest font-bold text-gray-400 pl-1">Email Address</label>
                                    <input
                                        type="email"
                                        placeholder="john@example.com"
                                        className="w-full px-5 py-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-luxury-gold/20 focus:bg-white transition-all outline-none"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-widest font-bold text-gray-400 pl-1">Interest</label>
                                    <select className="w-full px-5 py-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-luxury-gold/20 focus:bg-white transition-all outline-none appearance-none">
                                        <option>Buying Properties</option>
                                        <option>Selling Properties</option>
                                        <option>Investment Consulting</option>
                                        <option>Property Management</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs uppercase tracking-widest font-bold text-gray-400 pl-1">Your Message</label>
                                <textarea
                                    rows="6"
                                    placeholder="Tell us how we can help you..."
                                    className="w-full px-5 py-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-luxury-gold/20 focus:bg-white transition-all outline-none resize-none"
                                ></textarea>
                            </div>

                            <button className="flex items-center justify-center gap-3 px-12 py-5 bg-primary text-white rounded-xl font-bold hover:bg-primary-light transition-all shadow-xl shadow-primary/20 group">
                                Send Message <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
