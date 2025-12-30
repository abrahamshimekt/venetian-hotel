"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Star, MapPin, Plane, Building2, Award } from "lucide-react";

export default function Overview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const highlights = [
    { icon: MapPin, text: "Prime Bole Location" },
    { icon: Plane, text: "Near Airport" },
    { icon: Building2, text: "Modern Amenities" },
    { icon: Award, text: "4-Star Service" },
  ];

  return (
    <section id="overview" className="py-24 bg-cream-50 relative overflow-hidden" ref={ref}>
      {/* Background Pattern */}
      <div className="absolute inset-0 venetian-pattern" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/3] rounded-sm overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80"
                alt="Venetian Hotel Lobby"
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/30 to-transparent" />
            </div>
            {/* Floating Rating Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-6 -right-6 bg-white rounded-sm shadow-xl p-6"
            >
              <div className="flex items-center space-x-3">
                <div className="w-14 h-14 bg-gradient-to-br from-gold-500 to-gold-600 rounded-sm flex items-center justify-center">
                  <Star className="w-7 h-7 text-white fill-white" />
                </div>
                <div>
                  <div className="text-2xl font-display font-semibold text-charcoal-900">4.2</div>
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${i < 4 ? "fill-gold-500 text-gold-500" : "fill-gold-200 text-gold-200"}`}
                      />
                    ))}
                  </div>
                  <div className="text-xs text-charcoal-500 mt-1">146+ Reviews</div>
                </div>
              </div>
            </motion.div>
            {/* Decorative Frame */}
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-gold-300/30 rounded-sm -z-10" />
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="inline-block mb-4">
              <span className="text-gold-600 text-sm font-medium uppercase tracking-[0.2em]">
                Welcome to
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl text-charcoal-900 font-medium mb-2">
              Venetian Hotel
            </h2>
            <p className="text-gold-600 font-display text-xl mb-6">ቬኔሽያን ሆቴል | ቦሌ</p>
            
            <div className="decorative-line mb-8" />
            
            <p className="text-charcoal-600 text-lg leading-relaxed mb-8">
              Venetian Hotel is a stylish 4-star hotel located in Bole, Addis Ababa, 
              offering elegant rooms, modern amenities, and excellent access to Bole 
              International Airport, shopping centers, and city attractions.
            </p>
            
            <p className="text-charcoal-500 leading-relaxed mb-8">
              Experience the perfect blend of European-inspired luxury and authentic 
              Ethiopian hospitality. Whether you&apos;re here for business, leisure, or 
              an extended stay, we ensure your comfort with our premium services and 
              prime location in the heart of Addis Ababa&apos;s most vibrant district.
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="flex items-center space-x-3 p-4 bg-cream-100 rounded-sm"
                >
                  <item.icon className="w-5 h-5 text-gold-600" />
                  <span className="text-charcoal-700 text-sm font-medium">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

