import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Landmark, Key, BarChart3, ShieldCheck, Headphones } from 'lucide-react';

const Services = () => {
    const services = [
        {
            icon: ShoppingBag,
            title: "Property Buying",
            description: "Our dedicated buying agents provide expert guidance and access to exclusive off-market listings, ensuring you find the perfect property at the right price.",
            features: ["Market analysis", "Direct negotiation", "Legal support", "Due diligence"]
        },
        {
            icon: Landmark,
            title: "Property Selling",
            description: "Leverage our 20 years of experience and global marketing reach to showcase your property to high-net-worth individuals worldwide.",
            features: ["Professional staging", "Areal photography", "Global marketing", "Strategic pricing"]
        },
        {
            icon: BarChart3,
            title: "Investment Consulting",
            description: "Data-driven insights and strategic advice for real estate investors looking to build or diversify their high-end property portfolios.",
            features: ["ROI projections", "Portfolio management", "Market trends", "Risk assessment"]
        },
        {
            icon: Key,
            title: "Property Management",
            description: "Comprehensive management services for homeowners and investors, ensuring your property is maintained to the highest standards.",
            features: ["Tenant screening", "Maintenance", "Financial reporting", "Legal compliance"]
        },
        {
            icon: ShieldCheck,
            title: "Security & Privacy",
            description: "Highest level of discretion and security consulting for high-profile clients and sensitive real estate transactions.",
            features: ["Discreet handling", "Secure transactions", "Privacy protection", "Legal anonymity"]
        },
        {
            icon: Headphones,
            title: "Global Concierge",
            description: "Beyond real estate, our concierge team assists with relocation, lifestyle management, and settling into your new luxury home.",
            features: ["Relocation service", "Interior design", "School placement", "Event planning"]
        }
    ];

    return (
        <div className="pt-24 pb-24">
            {/* Hero */}
            <section className="py-24 bg-primary text-white text-center">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-6xl font-serif mb-6"
                    >
                        Comprehensive <span className="text-luxury-gold italic">Real Estate</span> Solutions
                    </motion.h1>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto font-light">
                        Expert services tailored to the unique needs of the luxury property market.
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {services.map((service, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white p-10 rounded-2xl border border-gray-100 shadow-lg hover:shadow-2xl transition-all group"
                        >
                            <div className="w-16 h-16 bg-luxury-cream rounded-xl flex items-center justify-center text-luxury-gold mb-8 group-hover:bg-luxury-gold group-hover:text-white transition-colors duration-500">
                                <service.icon size={32} />
                            </div>
                            <h3 className="text-2xl font-serif font-bold text-primary mb-4">{service.title}</h3>
                            <p className="text-gray-500 leading-relaxed mb-8">{service.description}</p>
                            <ul className="space-y-3">
                                {service.features.map(feature => (
                                    <li key={feature} className="flex items-center gap-3 text-sm text-primary font-medium">
                                        <div className="w-1.5 h-1.5 bg-luxury-gold rounded-full" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-luxury-gold/5 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 rounded-3xl text-center">
                <h2 className="text-4xl font-serif text-primary mb-6">Need a Custom Strategy?</h2>
                <p className="text-gray-600 max-w-2xl mx-auto mb-10 text-lg">
                    Every client and property is unique. Contact us today to discuss your specific requirements and how we can achieve your goals.
                </p>
                <div className="flex justify-center gap-6">
                    <button className="btn-gold">Get a Free Consultation</button>
                    <button className="btn-outline">View Process</button>
                </div>
            </section>
        </div>
    );
};

export default Services;
