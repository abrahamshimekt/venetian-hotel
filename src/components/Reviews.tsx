"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Michael T.",
    location: "London, UK",
    rating: 5,
    text: "I stayed at the Venetian Hotel for 10 days and had a truly wonderful experience. The location is excellent, the staff is incredibly friendly, and the rooms are spotless. Highly recommend for business travelers!",
    source: "Google",
    date: "November 2024",
  },
  {
    name: "Sarah K.",
    location: "Nairobi, Kenya",
    rating: 4,
    text: "Great value for money! The hotel is well-maintained and the breakfast was delicious. Walking distance to many restaurants and the airport is just 10 minutes away. Will definitely come back.",
    source: "Booking.com",
    date: "October 2024",
  },
  {
    name: "David A.",
    location: "Washington, USA",
    rating: 5,
    text: "Perfect location in Bole. The room was spacious and comfortable with all modern amenities. The staff went above and beyond to make our stay memorable. Ethiopian hospitality at its finest!",
    source: "TripAdvisor",
    date: "September 2024",
  },
];

const platforms = [
  { name: "Google", rating: 4.2, reviews: 89 },
  { name: "TripAdvisor", rating: 4.0, reviews: 34 },
  { name: "Booking.com", rating: 4.3, reviews: 23 },
];

export default function Reviews() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="reviews" className="py-24 bg-charcoal-950 relative overflow-hidden" ref={ref}>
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
            Testimonials
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-white font-medium mt-4 mb-4">
            Guest Reviews
          </h2>
          <div className="decorative-line mx-auto mb-6" />
          <p className="text-charcoal-400 max-w-2xl mx-auto">
            Discover what our guests are saying about their experience at Venetian Hotel
          </p>
        </motion.div>

        {/* Platform Ratings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-6 mb-16"
        >
          {platforms.map((platform) => (
            <div
              key={platform.name}
              className="flex items-center space-x-3 bg-charcoal-900/50 border border-charcoal-800 rounded-full px-6 py-3"
            >
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(platform.rating)
                        ? "fill-gold-400 text-gold-400"
                        : "fill-charcoal-700 text-charcoal-700"
                    }`}
                  />
                ))}
              </div>
              <span className="text-white font-medium">{platform.rating}</span>
              <span className="text-charcoal-500">|</span>
              <span className="text-charcoal-400 text-sm">{platform.name}</span>
              <span className="text-charcoal-600 text-sm">({platform.reviews})</span>
            </div>
          ))}
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="relative bg-charcoal-900/50 border border-charcoal-800 rounded-sm p-8 hover:border-gold-500/30 transition-colors"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 w-10 h-10 text-gold-500/20" />

              {/* Stars */}
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < review.rating
                        ? "fill-gold-400 text-gold-400"
                        : "fill-charcoal-700 text-charcoal-700"
                    }`}
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-charcoal-300 leading-relaxed mb-6 relative z-10">
                &ldquo;{review.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center justify-between pt-4 border-t border-charcoal-800">
                <div>
                  <p className="text-white font-medium">{review.name}</p>
                  <p className="text-charcoal-500 text-sm">{review.location}</p>
                </div>
                <div className="text-right">
                  <p className="text-gold-400 text-sm font-medium">{review.source}</p>
                  <p className="text-charcoal-600 text-xs">{review.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-charcoal-400 mb-4">
            Share your experience with us
          </p>
          <a
            href="https://g.page/r/venetian-hotel/review"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 text-gold-400 hover:text-gold-300 transition-colors"
          >
            <span className="text-sm font-medium">Leave a Review</span>
            <Star className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

