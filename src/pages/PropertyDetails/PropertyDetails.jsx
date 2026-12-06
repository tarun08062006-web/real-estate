import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    MapPin, BedDouble, Bath, Square, ChevronLeft,
    Share2, Heart, Check, Phone, Mail, ArrowRight
} from 'lucide-react';
import { PROPERTIES } from '../../data/mockData';
import { formatCurrency } from '../../utils';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const PropertyDetails = () => {
    const { id } = useParams();
    const property = PROPERTIES.find(p => p.id === parseInt(id));

    if (!property) {
        return (
            <div className="pt-40 pb-20 text-center">
                <h2 className="text-2xl font-serif">Property not found</h2>
                <Link to="/properties" className="text-luxury-gold mt-4 inline-block hover:underline">Back to listings</Link>
            </div>
        );
    }

    return (
        <div className="pt-24 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Navigation & Actions */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                    <Link to="/properties" className="flex items-center text-gray-500 hover:text-primary transition-colors text-sm uppercase tracking-widest font-bold">
                        <ChevronLeft size={18} className="mr-2" /> Back to listings
                    </Link>
                    <div className="flex gap-4">
                        <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                            <Share2 size={16} /> Share
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                            <Heart size={16} /> Save
                        </button>
                    </div>
                </div>

                {/* Gallery */}
                <div className="mb-12 rounded-2xl overflow-hidden shadow-2xl">
                    <Swiper
                        modules={[Navigation, Pagination]}
                        navigation
                        pagination={{ clickable: true }}
                        className="h-[500px] md:h-[700px]"
                    >
                        {property.gallery.map((img, i) => (
                            <SwiperSlide key={i}>
                                <img src={img} alt={`Slide ${i}`} className="w-full h-full object-cover" />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

                {/* Main Content Info */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Left Column - Details */}
                    <div className="lg:col-span-2 space-y-12">
                        <div>
                            <div className="flex flex-wrap items-center gap-4 mb-4">
                                <span className="bg-primary text-white px-3 py-1 text-xs font-bold uppercase">{property.type}</span>
                                <span className="text-luxury-gold font-bold text-2xl">{formatCurrency(property.price)}</span>
                            </div>
                            <h1 className="text-4xl md:text-5xl font-serif text-primary mb-4 leading-tight">{property.title}</h1>
                            <div className="flex items-center text-gray-500 text-lg">
                                <MapPin size={20} className="text-luxury-gold mr-2" /> {property.location}
                            </div>
                        </div>

                        {/* Quick Specs */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-y border-gray-100">
                            <div className="space-y-1 text-center md:text-left">
                                <div className="text-gray-400 text-xs uppercase tracking-widest font-bold">Bedrooms</div>
                                <div className="flex items-center justify-center md:justify-start gap-2 text-primary font-bold text-xl">
                                    <BedDouble className="text-luxury-gold" /> {property.beds}
                                </div>
                            </div>
                            <div className="space-y-1 text-center md:text-left">
                                <div className="text-gray-400 text-xs uppercase tracking-widest font-bold">Bathrooms</div>
                                <div className="flex items-center justify-center md:justify-start gap-2 text-primary font-bold text-xl">
                                    <Bath className="text-luxury-gold" /> {property.baths}
                                </div>
                            </div>
                            <div className="space-y-1 text-center md:text-left">
                                <div className="text-gray-400 text-xs uppercase tracking-widest font-bold">Area Size</div>
                                <div className="flex items-center justify-center md:justify-start gap-2 text-primary font-bold text-xl">
                                    <Square className="text-luxury-gold" size={18} /> {property.sqft} <span className="text-sm font-normal text-gray-400">sqft</span>
                                </div>
                            </div>
                            <div className="space-y-1 text-center md:text-left">
                                <div className="text-gray-400 text-xs uppercase tracking-widest font-bold">Property ID</div>
                                <div className="text-primary font-bold text-xl underline decoration-luxury-gold/30">#LX-{property.id}00{property.id}</div>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="space-y-6">
                            <h3 className="text-2xl font-serif font-bold text-primary">Overview</h3>
                            <div className="text-gray-600 leading-relaxed text-lg whitespace-pre-line">
                                {property.description}
                                <br /><br />
                                This exceptional property offers a rare combination of sophistication, comfort, and state-of-the-art amenities. Designed by world-renowned architects, every detail has been meticulously crafted to provide the ultimate luxury living experience.
                            </div>
                        </div>

                        {/* Amenities */}
                        <div className="space-y-6">
                            <h3 className="text-2xl font-serif font-bold text-primary">Amenities</h3>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-8">
                                {property.amenities.map(item => (
                                    <div key={item} className="flex items-center gap-3 text-gray-600">
                                        <div className="w-6 h-6 bg-luxury-gold/10 rounded-full flex items-center justify-center shrink-0">
                                            <Check size={14} className="text-luxury-gold" />
                                        </div>
                                        {item}
                                    </div>
                                ))}
                                {['Security System', 'Wine Cellar', 'Garden', 'Smart Home'].map(item => (
                                    <div key={item} className="flex items-center gap-3 text-gray-600">
                                        <div className="w-6 h-6 bg-luxury-gold/10 rounded-full flex items-center justify-center shrink-0">
                                            <Check size={14} className="text-luxury-gold" />
                                        </div>
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Contact Card & Inquiry */}
                    <div className="space-y-8">
                        {/* Agent Card */}
                        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 sticky top-32">
                            <h3 className="text-xl font-serif font-bold text-primary mb-6">Contact Specialist</h3>
                            <div className="flex items-center gap-4 mb-8">
                                <img src={property.agent.photo} alt={property.agent.name} className="w-20 h-20 rounded-full object-cover border-2 border-luxury-gold/20" />
                                <div>
                                    <h4 className="font-bold text-primary leading-tight">{property.agent.name}</h4>
                                    <p className="text-sm text-gray-500">Luxury Property Expert</p>
                                    <div className="flex gap-2 mt-1">
                                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                        <span className="text-[10px] text-green-600 font-bold uppercase tracking-widest">Active Now</span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3 mb-8">
                                <button className="w-full flex items-center justify-center gap-3 py-4 bg-primary text-white rounded-xl font-bold hover:bg-primary-light transition-all">
                                    <Phone size={20} /> Call Expert
                                </button>
                                <button className="w-full flex items-center justify-center gap-3 py-4 bg-white text-primary border border-primary rounded-xl font-bold hover:bg-gray-50 transition-all">
                                    <Mail size={20} /> Message
                                </button>
                            </div>

                            {/* Inquiry Form */}
                            <div className="space-y-4">
                                <h4 className="font-bold text-gray-400 uppercase tracking-widest text-[10px]">Request a Private Showing</h4>
                                <input type="text" placeholder="Full Name" className="w-full px-4 py-3 bg-gray-50 border-none rounded-lg focus:ring-1 focus:ring-luxury-gold outline-none text-sm" />
                                <input type="email" placeholder="Email Address" className="w-full px-4 py-3 bg-gray-50 border-none rounded-lg focus:ring-1 focus:ring-luxury-gold outline-none text-sm" />
                                <textarea placeholder="Message" rows="4" className="w-full px-4 py-3 bg-gray-50 border-none rounded-lg focus:ring-1 focus:ring-luxury-gold outline-none text-sm resize-none"></textarea>
                                <button className="w-full py-4 bg-luxury-gold text-white rounded-xl font-bold hover:brightness-110 transition-all shadow-lg shadow-gold/20">
                                    Send Inquiry
                                </button>
                                <p className="text-[10px] text-gray-400 text-center">By clicking, you agree to our Terms of Use and Privacy Policy.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PropertyDetails;
