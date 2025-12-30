"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Phone, MessageCircle } from "lucide-react";
import Link from "next/link";

export default function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 relative overflow-hidden" ref={ref}>
      {/* Background Image */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/90 via-charcoal-950/80 to-charcoal-950/90" />
        <div className="absolute inset-0 venetian-pattern opacity-10" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Decorative Element */}
          <div className="inline-flex items-center space-x-4 mb-8">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-gold-500" />
            <span className="text-gold-400 text-sm uppercase tracking-[0.3em]">
              Start Your Journey
            </span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-gold-500" />
          </div>

          <h2 className="font-display text-4xl md:text-6xl text-white font-medium mb-6 leading-tight">
            Your Comfortable Stay
            <br />
            <span className="text-gold-400">in Bole Starts Here</span>
          </h2>

          <p className="text-charcoal-300 text-lg max-w-2xl mx-auto mb-10">
            Experience the perfect blend of elegance and comfort. Book directly with us for the best rates and exclusive perks.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              href="#rooms"
              className="group relative px-10 py-4 bg-gradient-to-r from-gold-600 to-gold-500 text-white font-medium rounded-sm overflow-hidden shadow-xl shadow-gold-500/30 hover:shadow-gold-500/50 transition-shadow"
            >
              <span className="relative z-10">Book Now</span>
              <div className="absolute inset-0 bg-gradient-to-r from-gold-700 to-gold-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </Link>
            <Link
              href="/contact"
              className="group flex items-center space-x-2 px-10 py-4 border-2 border-cream-100/30 text-cream-100 font-medium rounded-sm hover:bg-cream-100 hover:text-charcoal-900 transition-all duration-300"
            >
              <Phone className="w-5 h-5" />
              <span>Contact Hotel</span>
            </Link>
          </div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-6"
          >
            {["Best Price Guaranteed", "Free Cancellation", "Secure Booking"].map((badge) => (
              <div
                key={badge}
                className="flex items-center space-x-2 text-charcoal-400"
              >
                <div className="w-2 h-2 bg-gold-500 rounded-full" />
                <span className="text-sm">{badge}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

