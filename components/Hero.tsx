"use client";

import { motion } from "framer-motion";

const counters = [
  { value: "2000+", label: "Jobs Done" },
  { value: "15 Yrs", label: "Experience" },
  { value: "Licensed", label: "Contractor" },
  { value: "24/7", label: "Emergency" },
] as const;

export default function Hero() {
  return (
    <section className="relative bg-[#1e3a5f] overflow-hidden">
      {/* Yellow glow background effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#eab308]/10 rounded-full blur-3xl" />
        <div className="absolute top-10 right-10 w-40 h-40 bg-[#eab308]/5 rounded-full blur-2xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: headline + CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-[#eab308]/20 border border-[#eab308]/40 rounded-full px-4 py-1.5 mb-6">
              <span className="text-[#eab308] text-sm font-semibold">⚡ Gujarat Certified Electrical Contractor</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
              Licensed
              <br />
              <span className="text-[#eab308]">Electrician</span>
              <br />
              <span className="text-white/90 text-3xl sm:text-4xl lg:text-5xl">
                Your Safety Is Our Priority
              </span>
            </h1>

            <p className="text-white/70 text-lg mb-8 leading-relaxed">
              15+ years of trusted electrical services across Gujarat. Residential,
              commercial &amp; solar installations. Fully licensed, insured &amp; safety
              certified — serving Ahmedabad, Surat, Vadodara &amp; Rajkot.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/919898977777?text=Hi%20VoltPro!%20I%20need%20electrical%20work%20done."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white font-bold text-lg px-8 py-4 rounded-xl transition-all hover:scale-105 shadow-lg shadow-green-900/30"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.555 4.118 1.524 5.847L0 24l6.335-1.508A11.946 11.946 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.8 9.8 0 01-5.017-1.381l-.36-.214-3.727.977.996-3.648-.235-.374A9.77 9.77 0 012.182 12C2.182 6.58 6.58 2.182 12 2.182S21.818 6.58 21.818 12 17.42 21.818 12 21.818z" />
                </svg>
                WhatsApp Us
              </a>
              <a
                href="tel:+919898977777"
                className="flex items-center justify-center gap-3 bg-[#eab308] hover:bg-yellow-500 text-[#1e3a5f] font-bold text-lg px-8 py-4 rounded-xl transition-all hover:scale-105 shadow-lg shadow-yellow-900/20"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                </svg>
                +91 98989 77777
              </a>
            </div>

            <p className="text-white/40 text-sm mt-4">
              Available 8 AM – 9 PM daily · 24/7 for emergencies
            </p>
          </motion.div>

          {/* Right: stats card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-4"
          >
            <div className="bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl p-8">
              <h3 className="text-[#eab308] text-sm font-semibold uppercase tracking-widest mb-6">
                Why Choose VoltPro?
              </h3>
              <div className="grid grid-cols-2 gap-6">
                {counters.map((item) => (
                  <div key={item.label} className="text-center">
                    <div className="text-3xl sm:text-4xl font-black text-white mb-1">
                      {item.value}
                    </div>
                    <div className="text-white/50 text-sm">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#f97316]/10 border border-[#f97316]/30 rounded-2xl p-5 flex items-center gap-4">
              <div className="bg-[#f97316] rounded-full p-3 shrink-0">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
                </svg>
              </div>
              <div>
                <p className="text-[#f97316] font-bold text-sm">24/7 Emergency Service</p>
                <p className="text-white/60 text-sm">Call anytime for urgent electrical issues</p>
              </div>
            </div>

            <div className="bg-[#eab308]/10 border border-[#eab308]/30 rounded-2xl p-5 flex items-center gap-4">
              <div className="text-3xl">☀️</div>
              <div>
                <p className="text-[#eab308] font-bold text-sm">Solar Installation Specialists</p>
                <p className="text-white/60 text-sm">30% government subsidy available</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-12">
          <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 28C840 36 960 40 1080 36C1200 32 1320 20 1380 14L1440 8V60H0Z" fill="#f8fafc" />
        </svg>
      </div>
    </section>
  );
}
