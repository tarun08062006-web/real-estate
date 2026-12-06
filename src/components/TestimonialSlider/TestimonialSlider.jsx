import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, Navigation } from 'swiper/modules';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../../data/mockData';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const TestimonialSlider = () => {
    return (
        <div className="w-full max-w-5xl mx-auto py-12">
            <Swiper
                modules={[Pagination, Autoplay, Navigation]}
                spaceBetween={30}
                slidesPerView={1}
                pagination={{ clickable: true }}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                className="pb-16"
            >
                {TESTIMONIALS.map((testimonial) => (
                    <SwiperSlide key={testimonial.id}>
                        <div className="flex flex-col items-center text-center px-6">
                            <div className="mb-8 p-4 bg-luxury-gold/10 rounded-full">
                                <Quote size={40} className="text-luxury-gold" />
                            </div>
                            <p className="text-xl md:text-2xl font-serif italic text-primary leading-relaxed mb-10 max-w-3xl">
                                "{testimonial.content}"
                            </p>
                            <div className="flex flex-col items-center">
                                <img
                                    src={testimonial.avatar}
                                    alt={testimonial.name}
                                    className="w-16 h-16 rounded-full object-cover mb-4 border-2 border-luxury-gold p-1"
                                />
                                <h4 className="font-bold text-lg text-primary">{testimonial.name}</h4>
                                <p className="text-sm text-gray-500 uppercase tracking-widest">{testimonial.role}</p>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default TestimonialSlider;
