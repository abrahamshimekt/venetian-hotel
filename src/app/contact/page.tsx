"use client";

import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Globe,
  MessageCircle,
  Send,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const contactInfo = [
  {
    icon: Phone,
    label: "Phone",
    value: "+251 96 641 7970",
    href: "tel:+251966417970",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@venetianhotel.et",
    href: "mailto:info@venetianhotel.et",
  },
  {
    icon: Globe,
    label: "Website",
    value: "bookdirect.com",
    href: "https://bookdirect.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Bole, Addis Ababa, Ethiopia",
    href: "https://maps.google.com/?q=Bole,Addis+Ababa,Ethiopia",
  },
];

const hotelPolicies = [
  { label: "Check-in", value: "2:00 PM", icon: Clock },
  { label: "Check-out", value: "12:00 PM", icon: Clock },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <main className="min-h-screen bg-cream-50">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-charcoal-950 overflow-hidden">
        <div className="absolute inset-0 venetian-pattern opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <Link
              href="/"
              className="inline-flex items-center space-x-2 text-gold-400 hover:text-gold-300 transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm">Back to Home</span>
            </Link>
            <h1 className="font-display text-4xl md:text-6xl text-white font-medium mb-4">
              Contact Us
            </h1>
            <p className="text-charcoal-400 max-w-2xl mx-auto">
              We&apos;re here to assist you. Reach out for reservations, inquiries, or any assistance you need.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 relative">
        <div className="absolute inset-0 venetian-pattern" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="font-display text-3xl text-charcoal-900 font-medium mb-8">
                Get in Touch
              </h2>

              <div className="space-y-6 mb-12">
                {contactInfo.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex items-start space-x-4 p-4 bg-white rounded-sm border border-cream-200 hover:border-gold-300 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-gold-500 to-gold-600 rounded-sm flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-charcoal-500 text-sm">{item.label}</p>
                      <p className="text-charcoal-900 font-medium">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Check-in/Check-out */}
              <div className="bg-charcoal-950 rounded-sm p-8">
                <h3 className="font-display text-xl text-white font-medium mb-6">
                  Hotel Hours
                </h3>
                <div className="grid grid-cols-2 gap-6">
                  {hotelPolicies.map((policy) => (
                    <div key={policy.label} className="text-center">
                      <div className="w-14 h-14 bg-gold-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                        <policy.icon className="w-6 h-6 text-gold-400" />
                      </div>
                      <p className="text-charcoal-400 text-sm">{policy.label}</p>
                      <p className="text-white font-display text-xl">{policy.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* WhatsApp CTA */}
              <motion.a
                href="https://wa.me/251966417970"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-8 flex items-center justify-center space-x-3 w-full py-4 bg-gradient-to-r from-green-500 to-green-600 text-white font-medium rounded-sm hover:from-green-600 hover:to-green-700 transition-all shadow-lg"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Chat on WhatsApp</span>
              </motion.a>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h2 className="font-display text-3xl text-charcoal-900 font-medium mb-8">
                Send a Message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-charcoal-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-cream-300 rounded-sm focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-cream-300 rounded-sm focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-charcoal-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-cream-300 rounded-sm focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-colors"
                      placeholder="+251 9XX XXX XXX"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal-700 mb-2">
                      Subject
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-cream-300 rounded-sm focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-colors"
                    >
                      <option value="">Select a subject</option>
                      <option value="reservation">Room Reservation</option>
                      <option value="inquiry">General Inquiry</option>
                      <option value="feedback">Feedback</option>
                      <option value="corporate">Corporate Booking</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-charcoal-700 mb-2">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-cream-300 rounded-sm focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none transition-colors resize-none"
                    placeholder="How can we help you?"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitted}
                  className="w-full flex items-center justify-center space-x-2 px-8 py-4 bg-gradient-to-r from-gold-600 to-gold-500 text-white font-medium rounded-sm hover:from-gold-700 hover:to-gold-600 transition-all shadow-lg shadow-gold-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitted ? (
                    <span>Message Sent!</span>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>

              {/* Map */}
              <div className="mt-12 aspect-video rounded-sm overflow-hidden shadow-xl">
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
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}

