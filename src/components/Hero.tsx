"use client";

import { motion } from "framer-motion";
import { Star, MapPin, Award, ChevronDown } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/60 via-charcoal-950/40 to-charcoal-950/70" />
        <div className="absolute inset-0 venetian-pattern opacity-20" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6"
        >
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-gold-500/20 backdrop-blur-sm border border-gold-400/30 rounded-full px-4 py-2 mb-8">
            <Award className="w-4 h-4 text-gold-400" />
            <span className="text-gold-200 text-sm font-medium">
              Best Price Guaranteed
            </span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl text-white font-medium mb-6 leading-tight"
        >
          Elegant Comfort
          <br />
          <span className="text-gold-400">in the Heart of Bole</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 text-cream-200 mb-8"
        >
          <div className="flex items-center space-x-1">
            {[...Array(4)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-gold-400 text-gold-400" />
            ))}
            <span className="ml-2 text-sm">4-Star Hotel</span>
          </div>
          <span className="hidden sm:inline text-gold-500">•</span>
          <div className="flex items-center space-x-1">
            <MapPin className="w-4 h-4 text-gold-400" />
            <span className="text-sm">Prime Bole Location</span>
          </div>
          <span className="hidden sm:inline text-gold-500">•</span>
          <span className="text-sm">Exceptional Guest Experience</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-cream-300/80 text-lg max-w-2xl mx-auto mb-10 font-light"
        >
          ቬኔሽያን ሆቴል | ቦሌ - Where European elegance meets Ethiopian warmth
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="#rooms"
            className="group relative px-8 py-4 bg-gradient-to-r from-gold-600 to-gold-500 text-white font-medium rounded-sm overflow-hidden shadow-xl shadow-gold-500/30 hover:shadow-gold-500/50 transition-shadow"
          >
            <span className="relative z-10">Check Availability</span>
            <div className="absolute inset-0 bg-gradient-to-r from-gold-700 to-gold-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </Link>
          <Link
            href="#rooms"
            className="group px-8 py-4 border-2 border-cream-100/30 text-cream-100 font-medium rounded-sm hover:bg-cream-100 hover:text-charcoal-900 transition-all duration-300"
          >
            Book Direct & Save
          </Link>
        </motion.div>

        {/* Rating Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-12 inline-flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3"
        >
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < 4 ? "fill-gold-400 text-gold-400" : "fill-gold-400/30 text-gold-400/30"
                }`}
              />
            ))}
          </div>
          <span className="text-white font-medium">4.2 / 5</span>
          <span className="text-cream-300/70 text-sm">(146+ Reviews)</span>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <Link
          href="#overview"
          className="flex flex-col items-center text-cream-300/60 hover:text-gold-400 transition-colors"
        >
          <span className="text-xs uppercase tracking-widest mb-2">Discover</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="w-6 h-6" />
          </motion.div>
        </Link>
      </motion.div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-gold-400/20 rounded-full animate-float hidden lg:block" />
      <div className="absolute bottom-32 right-16 w-24 h-24 border border-gold-400/10 rounded-full animate-float hidden lg:block" style={{ animationDelay: "2s" }} />
    </section>
  );
}

