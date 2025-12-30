"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Globe } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { href: "#rooms", label: "Rooms", labelAm: "ክፍሎች" },
  { href: "#amenities", label: "Amenities", labelAm: "አገልግሎቶች" },
  { href: "#gallery", label: "Gallery", labelAm: "ፎቶዎች" },
  { href: "#location", label: "Location", labelAm: "አድራሻ" },
  { href: "#reviews", label: "Reviews", labelAm: "አስተያየቶች" },
  { href: "/contact", label: "Contact", labelAm: "አግኙን" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState<"en" | "am">("en");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass-effect shadow-lg border-b border-gold-200/30"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex flex-col">
            <span className="font-display text-2xl font-semibold text-charcoal-900 tracking-wide">
              Venetian
            </span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-gold-600 -mt-1">
              Hotel
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-charcoal-700 hover:text-gold-600 transition-colors relative group"
              >
                {lang === "en" ? link.label : link.labelAm}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold-500 transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === "en" ? "am" : "en")}
              className="flex items-center space-x-1 text-sm text-charcoal-600 hover:text-gold-600 transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span>{lang === "en" ? "አማ" : "EN"}</span>
            </button>

            {/* Phone */}
            <a
              href="tel:+251966417970"
              className="flex items-center space-x-2 text-sm text-charcoal-600 hover:text-gold-600 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>+251 96 641 7970</span>
            </a>

            {/* Book Now Button */}
            <Link
              href="#rooms"
              className="px-6 py-2.5 bg-gradient-to-r from-gold-600 to-gold-500 text-white text-sm font-medium rounded-sm hover:from-gold-700 hover:to-gold-600 transition-all shadow-lg shadow-gold-500/20"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-charcoal-700"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass-effect border-t border-gold-200/30"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block py-2 text-charcoal-700 hover:text-gold-600 transition-colors font-medium"
                >
                  {lang === "en" ? link.label : link.labelAm}
                </Link>
              ))}
              <div className="pt-4 border-t border-cream-300">
                <button
                  onClick={() => setLang(lang === "en" ? "am" : "en")}
                  className="flex items-center space-x-2 text-sm text-charcoal-600 mb-4"
                >
                  <Globe className="w-4 h-4" />
                  <span>{lang === "en" ? "አማርኛ" : "English"}</span>
                </button>
                <a
                  href="tel:+251966417970"
                  className="flex items-center space-x-2 text-sm text-charcoal-600 mb-4"
                >
                  <Phone className="w-4 h-4" />
                  <span>+251 96 641 7970</span>
                </a>
                <Link
                  href="#rooms"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center px-6 py-3 bg-gradient-to-r from-gold-600 to-gold-500 text-white font-medium rounded-sm"
                >
                  Book Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

