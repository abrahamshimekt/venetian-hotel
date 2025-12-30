"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Plane, Church, ShoppingBag, Navigation } from "lucide-react";

const nearbyPlaces = [
  {
    icon: Plane,
    name: "Bole International Airport",
    distance: "10 min drive",
    description: "Easy access for international travelers",
  },
  {
    icon: Church,
    name: "Medhane Alem Cathedral",
    distance: "5 min walk",
    description: "Africa's largest Ethiopian Orthodox church",
  },
  {
    icon: ShoppingBag,
    name: "Edna Mall",
    distance: "8 min walk",
    description: "Shopping, dining & entertainment",
  },
  {
    icon: ShoppingBag,
    name: "Bole Medhane Alem",
    distance: "3 min walk",
    description: "Restaurants, cafes & nightlife",
  },
];

export default function Location() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="location" className="py-24 bg-cream-50 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold-600 text-sm font-medium uppercase tracking-[0.2em]">
            Find Us
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-charcoal-900 font-medium mt-4 mb-4">
            Prime Location in Bole
          </h2>
          <div className="decorative-line mx-auto mb-6" />
          <p className="text-charcoal-600 max-w-2xl mx-auto">
            Perfectly situated in the heart of Addis Ababa&apos;s most vibrant district
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square lg:aspect-[4/3] rounded-sm overflow-hidden shadow-2xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.5669837824!2d38.7799!3d8.9948!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sBole%2C%20Addis%20Ababa%2C%20Ethiopia!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
            {/* Location Card Overlay */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-6 left-6 right-6 bg-white rounded-sm shadow-xl p-6"
            >
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-gold-500 to-gold-600 rounded-sm flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-display text-lg text-charcoal-900 font-medium">
                    Bole, Addis Ababa
                  </h3>
                  <p className="text-charcoal-500 text-sm">Ethiopia</p>
                  <p className="text-gold-600 text-sm mt-1 font-mono">Plus Code: XQVP+87</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Nearby Places */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="font-display text-2xl text-charcoal-900 font-medium mb-8">
              What&apos;s Nearby
            </h3>

            <div className="space-y-6">
              {nearbyPlaces.map((place, index) => (
                <motion.div
                  key={place.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="flex items-start space-x-4 p-4 bg-white rounded-sm border border-cream-200 hover:border-gold-300 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-cream-100 rounded-sm flex items-center justify-center flex-shrink-0">
                    <place.icon className="w-6 h-6 text-gold-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-charcoal-900">{place.name}</h4>
                      <span className="text-sm text-gold-600 font-medium">
                        {place.distance}
                      </span>
                    </div>
                    <p className="text-charcoal-500 text-sm mt-1">{place.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Get Directions Button */}
            <motion.a
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              href="https://maps.google.com/?q=Bole,Addis+Ababa,Ethiopia"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-gold-600 to-gold-500 text-white font-medium rounded-sm hover:from-gold-700 hover:to-gold-600 transition-all shadow-lg shadow-gold-500/20"
            >
              <Navigation className="w-5 h-5" />
              <span>Get Directions</span>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

