"use client";

import { motion } from "framer-motion";

const reviews = [
  {
    name: "Rajesh Patel",
    city: "Ahmedabad",
    job: "Complete House Wiring",
    rating: 5,
    text: "Excellent work by VoltPro team! They rewired my entire 3BHK in just 2 days. Very neat conduit work, all ISI-marked materials used. No mess left behind. Highly recommended!",
    initial: "R",
  },
  {
    name: "Priya Shah",
    city: "Surat",
    job: "Solar Panel Installation",
    rating: 5,
    text: "Got 3kW solar system installed. VoltPro handled everything — from DISCOM approval to net metering. My electricity bill dropped from ₹4,500 to ₹600. Best decision ever!",
    initial: "P",
  },
  {
    name: "Mehul Desai",
    city: "Ahmedabad",
    job: "Office Electrical Work",
    rating: 5,
    text: "Hired for our new office setup — 50 workstations, server room, conference room wiring. Professional team, completed on time, and within budget. Safety audit report provided.",
    initial: "M",
  },
  {
    name: "Kavita Joshi",
    city: "Vadodara",
    job: "MCB Panel Upgrade",
    rating: 5,
    text: "Was having frequent tripping issues. VoltPro did a full load calculation and upgraded our DB panel with proper RCCB and MCBs. No issues since then. Quick and affordable!",
    initial: "K",
  },
  {
    name: "Suresh Mehta",
    city: "Surat",
    job: "EV Charging Point",
    rating: 5,
    text: "Installed EV charger for my new car. Very knowledgeable team — explained earthing requirements, load balancing. Proper copper wiring with dedicated circuit. Great service!",
    initial: "S",
  },
  {
    name: "Anita Sharma",
    city: "Rajkot",
    job: "Factory Electrical Audit",
    rating: 4,
    text: "Did a comprehensive safety audit of our garment factory. Found 3 critical hazards we were unaware of. Detailed report with photos. Repairs done quickly and professionally.",
    initial: "A",
  },
] as const;

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-4 h-4 ${star <= rating ? "text-[#eab308]" : "text-gray-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[#eab308] font-semibold uppercase tracking-widest text-sm mb-2">
            Customer Reviews
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1e3a5f] mb-4">
            Trusted by 2,000+ Customers
          </h2>
          <div className="flex items-center justify-center gap-3 mb-4">
            <StarRating rating={5} />
            <span className="text-2xl font-black text-[#1e3a5f]">4.9</span>
            <span className="text-gray-400">/ 5.0 overall rating</span>
          </div>
          <p className="text-gray-500">Across Ahmedabad, Surat, Vadodara &amp; Rajkot</p>
        </div>

        {/* Review cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:border-[#eab308]/30 transition-colors"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#1e3a5f] rounded-full flex items-center justify-center text-white font-bold">
                    {review.initial}
                  </div>
                  <div>
                    <p className="font-bold text-[#1e3a5f] text-sm">{review.name}</p>
                    <p className="text-gray-400 text-xs">{review.city}</p>
                  </div>
                </div>
                <StarRating rating={review.rating} />
              </div>
              <div className="inline-block bg-[#eab308]/10 text-[#1e3a5f] text-xs font-semibold px-2 py-0.5 rounded-full mb-3">
                {review.job}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">{review.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <a
            href="https://wa.me/919898977777?text=Hi%20VoltPro!%20I%20need%20electrical%20work%20done."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-4 rounded-xl transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.555 4.118 1.524 5.847L0 24l6.335-1.508A11.946 11.946 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.8 9.8 0 01-5.017-1.381l-.36-.214-3.727.977.996-3.648-.235-.374A9.77 9.77 0 012.182 12C2.182 6.58 6.58 2.182 12 2.182S21.818 6.58 21.818 12 17.42 21.818 12 21.818z" />
            </svg>
            Join 2,000+ Happy Customers
          </a>
        </div>
      </div>
    </section>
  );
}
