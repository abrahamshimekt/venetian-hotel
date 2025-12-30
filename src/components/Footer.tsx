"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from "lucide-react";

const quickLinks = [
  { label: "Rooms & Rates", href: "#rooms" },
  { label: "Amenities", href: "#amenities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "/contact" },
];

const policies = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Cancellation Policy", href: "#" },
  { label: "FAQ", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal-950 text-charcoal-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <span className="font-display text-3xl font-semibold text-white">
                Venetian
              </span>
              <span className="block text-[10px] uppercase tracking-[0.3em] text-gold-500 -mt-1">
                Hotel
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              A stylish 4-star hotel in Bole, Addis Ababa, offering elegant rooms, 
              modern amenities, and exceptional Ethiopian hospitality.
            </p>
            <p className="text-gold-400 font-display">ቬኔሽያን ሆቴል | ቦሌ</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-medium text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-gold-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-medium text-lg mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm">
                  Bole, Addis Ababa<br />Ethiopia
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gold-500 flex-shrink-0" />
                <a href="tel:+251966417970" className="text-sm hover:text-gold-400 transition-colors">
                  +251 96 641 7970
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-gold-500 flex-shrink-0" />
                <a href="mailto:info@venetianhotel.et" className="text-sm hover:text-gold-400 transition-colors">
                  info@venetianhotel.et
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p>Check-in: 2:00 PM</p>
                  <p>Check-out: 12:00 PM</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Policies & Social */}
          <div>
            <h3 className="text-white font-medium text-lg mb-6">Policies</h3>
            <ul className="space-y-3 mb-8">
              {policies.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-gold-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="text-white font-medium text-lg mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-charcoal-900 rounded-full flex items-center justify-center hover:bg-gold-600 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-charcoal-900 rounded-full flex items-center justify-center hover:bg-gold-600 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-charcoal-900 rounded-full flex items-center justify-center hover:bg-gold-600 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Price Comparison */}
      <div className="border-t border-charcoal-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-wrap items-center justify-center gap-8 text-charcoal-500 text-sm">
            <span>Also available on:</span>
            <span className="hover:text-charcoal-300 cursor-pointer">Booking.com</span>
            <span className="hover:text-charcoal-300 cursor-pointer">Expedia</span>
            <span className="hover:text-charcoal-300 cursor-pointer">Agoda</span>
            <span className="hover:text-charcoal-300 cursor-pointer">TripAdvisor</span>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-charcoal-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-charcoal-500">
              © {new Date().getFullYear()} Venetian Hotel. All rights reserved.
            </p>
            <div className="flex items-center space-x-2">
              <span className="text-xs text-charcoal-600">Plus Code:</span>
              <span className="text-xs font-mono text-charcoal-400">XQVP+87 Addis Ababa</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

