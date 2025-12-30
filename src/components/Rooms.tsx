"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Wifi, Wind, Bath, Users, Check, ArrowRight } from "lucide-react";

const rooms = [
  {
    name: "Standard Room",
    nameAm: "መደበኛ ክፍል",
    price: 3930,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
    features: ["Queen Bed", "City View", "25 sqm"],
    guests: 2,
  },
  {
    name: "Deluxe Room",
    nameAm: "ዴሊክስ ክፍል",
    price: 5200,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=1074&q=80",
    features: ["King Bed", "Pool View", "35 sqm"],
    guests: 2,
    popular: true,
  },
  {
    name: "Executive Suite",
    nameAm: "ኤግዜኩቲቭ ስዊት",
    price: 7800,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
    features: ["King Bed + Living", "Panoramic View", "55 sqm"],
    guests: 3,
  },
];

const amenityIcons = [
  { icon: Wifi, label: "Free Wi-Fi" },
  { icon: Wind, label: "Air Conditioning" },
  { icon: Bath, label: "Modern Bathroom" },
];

export default function Rooms() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="rooms" className="py-24 bg-charcoal-950 relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-900 to-charcoal-950" />
      <div className="absolute inset-0 venetian-pattern opacity-5" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold-400 text-sm font-medium uppercase tracking-[0.2em]">
            Accommodations
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-white font-medium mt-4 mb-4">
            Rooms & Suites
          </h2>
          <div className="decorative-line mx-auto mb-6" />
          <p className="text-charcoal-400 max-w-2xl mx-auto">
            Choose from our selection of elegantly appointed rooms designed for your comfort
          </p>
          <div className="mt-6 inline-flex items-center space-x-2 bg-gold-500/20 rounded-full px-6 py-2">
            <span className="text-gold-400 font-display text-lg">From ETB 3,930</span>
            <span className="text-charcoal-400">/ night</span>
          </div>
        </motion.div>

        {/* Room Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <motion.div
              key={room.name}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group relative bg-charcoal-900 rounded-sm overflow-hidden ${
                room.popular ? "ring-2 ring-gold-500" : ""
              }`}
            >
              {/* Popular Badge */}
              {room.popular && (
                <div className="absolute top-4 right-4 z-10 bg-gold-500 text-white text-xs font-medium px-3 py-1 rounded-full">
                  Most Popular
                </div>
              )}

              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-display text-xl text-white font-medium">
                      {room.name}
                    </h3>
                    <p className="text-gold-400/70 text-sm">{room.nameAm}</p>
                  </div>
                  <div className="flex items-center text-charcoal-400">
                    <Users className="w-4 h-4 mr-1" />
                    <span className="text-sm">{room.guests}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {room.features.map((feature) => (
                    <span
                      key={feature}
                      className="text-xs text-charcoal-400 bg-charcoal-800 px-2 py-1 rounded"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Amenities */}
                <div className="flex items-center space-x-4 mb-6 pb-6 border-b border-charcoal-800">
                  {amenityIcons.map((amenity) => (
                    <div
                      key={amenity.label}
                      className="flex items-center text-charcoal-500"
                      title={amenity.label}
                    >
                      <amenity.icon className="w-4 h-4" />
                    </div>
                  ))}
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-display text-white">
                      ETB {room.price.toLocaleString()}
                    </span>
                    <span className="text-charcoal-500 text-sm"> / night</span>
                  </div>
                  <button className="flex items-center space-x-1 text-gold-400 hover:text-gold-300 transition-colors">
                    <span className="text-sm font-medium">Book</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Features Strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            "Air-conditioned rooms",
            "Free Wi-Fi",
            "Modern bathrooms",
            "Long-stay options",
          ].map((feature) => (
            <div
              key={feature}
              className="flex items-center space-x-3 bg-charcoal-900/50 border border-charcoal-800 rounded-sm p-4"
            >
              <Check className="w-5 h-5 text-gold-500" />
              <span className="text-charcoal-300 text-sm">{feature}</span>
            </div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <button className="group inline-flex items-center space-x-2 px-8 py-4 border-2 border-gold-500 text-gold-400 font-medium rounded-sm hover:bg-gold-500 hover:text-white transition-all duration-300">
            <span>View All Rooms</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}

