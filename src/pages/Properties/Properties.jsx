import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Search, SlidersHorizontal, Grid, List as ListIcon } from 'lucide-react';
import PropertyCard from '../../components/PropertyCard/PropertyCard';
import { PROPERTIES } from '../../data/mockData';

const Properties = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filters, setFilters] = useState({
        type: 'All',
        priceRange: 'All',
        beds: 'All'
    });

    const propertyTypes = ['All', 'Mansion', 'Villa', 'Penthouse', 'Estate'];
    const priceRanges = [
        { label: 'All', min: 0, max: Infinity },
        { label: '$1M - $2M', min: 1000000, max: 2000000 },
        { label: '$2M - $4M', min: 2000000, max: 4000000 },
        { label: '$4M+', min: 4000000, max: Infinity }
    ];

    const filteredProperties = useMemo(() => {
        return PROPERTIES.filter(property => {
            const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                property.location.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesType = filters.type === 'All' || property.type === filters.type;

            const selectedPriceRange = priceRanges.find(r => r.label === filters.priceRange);
            const matchesPrice = property.price >= selectedPriceRange.min && property.price <= selectedPriceRange.max;

            const matchesBeds = filters.beds === 'All' || property.beds >= parseInt(filters.beds);

            return matchesSearch && matchesType && matchesPrice && matchesBeds;
        });
    }, [searchTerm, filters]);

    return (
        <div className="pt-32 pb-24 bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-serif text-primary mb-4">Exceptional Listings</h1>
                    <p className="text-gray-500">Discover the world's most desirable real estate opportunities.</p>
                </div>

                {/* Filter Bar */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-10">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        {/* Search */}
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search location or title..."
                                className="w-full pl-10 pr-4 py-3 bg-gray-50 border-none rounded-lg focus:ring-2 focus:ring-luxury-gold outline-none text-sm"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        {/* Type Filter */}
                        <div className="relative">
                            <select
                                className="w-full px-4 py-3 bg-gray-50 border-none rounded-lg focus:ring-2 focus:ring-luxury-gold outline-none text-sm appearance-none"
                                value={filters.type}
                                onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                            >
                                {propertyTypes.map(type => <option key={type} value={type}>{type} Type</option>)}
                            </select>
                        </div>

                        {/* Price Filter */}
                        <div className="relative">
                            <select
                                className="w-full px-4 py-3 bg-gray-50 border-none rounded-lg focus:ring-2 focus:ring-luxury-gold outline-none text-sm appearance-none"
                                value={filters.priceRange}
                                onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
                            >
                                {priceRanges.map(range => <option key={range.label} value={range.label}>{range.label} Price</option>)}
                            </select>
                        </div>

                        {/* Beds Filter */}
                        <div className="relative">
                            <select
                                className="w-full px-4 py-3 bg-gray-50 border-none rounded-lg focus:ring-2 focus:ring-luxury-gold outline-none text-sm appearance-none"
                                value={filters.beds}
                                onChange={(e) => setFilters({ ...filters, beds: e.target.value })}
                            >
                                <option value="All">All Bedrooms</option>
                                <option value="2">2+ Bedrooms</option>
                                <option value="4">4+ Bedrooms</option>
                                <option value="6">6+ Bedrooms</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Results Info */}
                <div className="flex justify-between items-center mb-8">
                    <p className="text-gray-500 font-medium">
                        Showing <span className="text-primary">{filteredProperties.length}</span> properties
                    </p>
                    <div className="flex items-center gap-4">
                        <button className="p-2 text-luxury-gold bg-white rounded-md shadow-sm border border-gray-100">
                            <Grid size={18} />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-primary transition-colors">
                            <ListIcon size={18} />
                        </button>
                    </div>
                </div>

                {/* Property Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    <AnimatePresence mode="popLayout">
                        {filteredProperties.length > 0 ? (
                            filteredProperties.map((property) => (
                                <motion.div
                                    key={property.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <PropertyCard property={property} />
                                </motion.div>
                            ))
                        ) : (
                            <div className="col-span-full py-20 text-center">
                                <div className="text-gray-300 mb-4 flex justify-center">
                                    <SlidersHorizontal size={64} />
                                </div>
                                <h3 className="text-xl font-medium text-gray-600">No properties found</h3>
                                <p className="text-gray-400">Try adjusting your filters to find more properties.</p>
                                <button
                                    onClick={() => { setSearchTerm(''); setFilters({ type: 'All', priceRange: 'All', beds: 'All' }) }}
                                    className="mt-6 text-luxury-gold font-bold hover:underline"
                                >
                                    Reset all filters
                                </button>
                            </div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default Properties;
