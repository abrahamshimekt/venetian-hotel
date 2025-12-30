"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Wifi,
  UtensilsCrossed,
  Car,
  Waves,
  Wind,
  Accessibility,
  Clock,
  Sparkles,
} from "lucide-react";

const amenities = [
  {
    icon: Wifi,
    name: "Free Wi-Fi",
    nameAm: "ነፃ ዋይፋይ",
    description: "High-speed internet throughout the property",
  },
  {
    icon: UtensilsCrossed,
    name: "Restaurant",
    nameAm: "ምግብ ቤት",
    description: "Paid breakfast and all-day dining options",
    note: "Paid",
  },
  {
    icon: Car,
    name: "Free Parking",
    nameAm: "ነፃ ማቆሚያ",
    description: "Secure on-site parking for all guests",
  },
  {
    icon: Waves,
    name: "Swimming Pool",
    nameAm: "መዋኛ ገንዳ",
    description: "Outdoor pool with sun loungers",
  },
  {
    icon: Wind,
    name: "Air Conditioning",
    nameAm: "አየር ማቀዝቀዣ",
    description: "Climate-controlled rooms for your comfort",
  },
  {
    icon: Accessibility,
    name: "Accessible",
    nameAm: "ለአካል ጉዳተኞች",
    description: "Wheelchair accessible facilities",
  },
  {
    icon: Clock,
    name: "24/7 Front Desk",
    nameAm: "24/7 አገልግሎት",
    description: "Round-the-clock assistance available",
  },
  {
    icon: Sparkles,
    name: "Daily Housekeeping",
    nameAm: "የዕለት ጽዳት",
    description: "Fresh linens and thorough cleaning daily",
  },
];

export default function Amenities() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="amenities" className="py-24 bg-cream-100 relative overflow-hidden" ref={ref}>
      {/* Decorative Background */}
      <div className="absolute inset-0 venetian-pattern" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-gold-200/30 to-transparent rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-gold-200/30 to-transparent rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold-600 text-sm font-medium uppercase tracking-[0.2em]">
            Hotel Features
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-charcoal-900 font-medium mt-4 mb-4">
            Premium Amenities
          </h2>
          <div className="decorative-line mx-auto mb-6" />
          <p className="text-charcoal-600 max-w-2xl mx-auto">
            Enjoy our carefully curated amenities designed to make your stay exceptional
          </p>
        </motion.div>

        {/* Amenities Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {amenities.map((amenity, index) => (
            <motion.div
              key={amenity.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group relative bg-white rounded-sm p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-cream-200"
            >
              {/* Note Badge */}
              {amenity.note && (
                <span className="absolute top-3 right-3 text-xs bg-venetian-terracotta/10 text-venetian-terracotta px-2 py-0.5 rounded-full">
                  {amenity.note}
                </span>
              )}

              {/* Icon */}
              <div className="w-14 h-14 bg-gradient-to-br from-cream-100 to-cream-200 rounded-sm flex items-center justify-center mb-4 group-hover:from-gold-100 group-hover:to-gold-200 transition-colors duration-300">
                <amenity.icon className="w-7 h-7 text-gold-600" />
              </div>

              {/* Content */}
              <h3 className="font-display text-lg text-charcoal-900 font-medium mb-1">
                {amenity.name}
              </h3>
              <p className="text-gold-600/80 text-xs mb-2">{amenity.nameAm}</p>
              <p className="text-charcoal-500 text-sm">{amenity.description}</p>

              {/* Hover Accent */}
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-gold-400 to-gold-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

