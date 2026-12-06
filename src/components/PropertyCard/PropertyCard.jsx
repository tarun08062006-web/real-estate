import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, BedDouble, Bath, Square, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils';

const PropertyCard = ({ property }) => {
    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="premium-card group"
        >
            <div className="relative h-64 overflow-hidden">
                <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-primary text-white px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                    {property.type}
                </div>
                <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 text-primary font-bold shadow-lg">
                    {formatCurrency(property.price)}
                </div>
            </div>

            <div className="p-6">
                <div className="flex items-center text-gray-500 text-sm mb-2">
                    <MapPin size={14} className="mr-1 text-luxury-gold" />
                    {property.location}
                </div>
                <h3 className="text-xl font-serif font-bold text-primary mb-3 group-hover:text-luxury-gold transition-colors">
                    {property.title}
                </h3>

                <div className="grid grid-cols-3 gap-4 border-y border-gray-100 py-4 mb-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                        <BedDouble size={18} className="text-luxury-gold" />
                        <span>{property.beds} Beds</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Bath size={18} className="text-luxury-gold" />
                        <span>{property.baths} Baths</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Square size={16} className="text-luxury-gold" />
                        <span>{property.sqft} sqft</span>
                    </div>
                </div>

                <Link
                    to={`/properties/${property.id}`}
                    className="flex items-center justify-between text-primary font-semibold hover:text-luxury-gold transition-colors"
                >
                    View Details
                    <ArrowRight size={18} className="transition-transform group-hover:translate-x-2" />
                </Link>
            </div>
        </motion.div>
    );
};

export default PropertyCard;
