"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Tab = "residential" | "commercial" | "solar";

const services = {
  residential: [
    {
      icon: "🔌",
      name: "House Wiring",
      price: "₹3,000+",
      description: "Complete new wiring or rewiring for homes. ISI-marked materials, neat concealed conduit work.",
    },
    {
      icon: "⚡",
      name: "MCB / DB Repair & Upgrade",
      price: "₹800+",
      description: "Faulty MCB replacement, distribution board upgrade, overload protection.",
    },
    {
      icon: "🌀",
      name: "Fan Fitting & Repair",
      price: "₹300+",
      description: "Ceiling fan installation, speed regulator fitting, wobbling repair.",
    },
    {
      icon: "💡",
      name: "Light Points & Fixtures",
      price: "₹250+",
      description: "New light point wiring, LED batten / downlight installation, outdoor lights.",
    },
    {
      icon: "🔧",
      name: "Switches & Sockets",
      price: "₹150+",
      description: "Modular switches, USB sockets, RCCB, earthing check & repair.",
    },
    {
      icon: "❄️",
      name: "AC Wiring & Power Point",
      price: "₹600+",
      description: "Dedicated AC power point, copper wiring, stabilizer connection.",
    },
  ],
  commercial: [
    {
      icon: "🏢",
      name: "Office Wiring",
      price: "₹15,000+",
      description: "Complete commercial wiring, cable management, workstation points, UPS wiring.",
    },
    {
      icon: "🏭",
      name: "Industrial Control Panels",
      price: "₹20,000+",
      description: "MCC / PCC panel fabrication, DOL & star-delta starters, VFD installation.",
    },
    {
      icon: "⚡",
      name: "Power Distribution",
      price: "₹10,000+",
      description: "LT panel, bus bar trunking, cable trays, armoured cable laying.",
    },
    {
      icon: "🔍",
      name: "Electrical Safety Audit",
      price: "₹5,000+",
      description: "Comprehensive audit report, IR testing, earthing check, compliance certificate.",
    },
    {
      icon: "🔋",
      name: "Generator & UPS Integration",
      price: "₹8,000+",
      description: "DG set synchronisation, ATS panel, battery bank, changeover switch.",
    },
    {
      icon: "💡",
      name: "LED Lighting Projects",
      price: "₹12,000+",
      description: "Warehouse & showroom LED retrofit, energy audit, lux level design.",
    },
  ],
  solar: [
    {
      icon: "☀️",
      name: "Solar Panel Installation",
      price: "₹45,000+",
      description: "On-grid / off-grid rooftop solar. MNRE approved panels with 25-year warranty.",
    },
    {
      icon: "🔌",
      name: "Inverter & Battery Setup",
      price: "₹12,000+",
      description: "Solar inverter commissioning, battery bank wiring, MPPT charge controller.",
    },
    {
      icon: "📊",
      name: "Net Metering",
      price: "₹3,500+",
      description: "DGVCL / UGVCL net metering application, bi-directional meter, grid tie-up.",
    },
    {
      icon: "🚗",
      name: "EV Charging Point",
      price: "₹8,000+",
      description: "Home & commercial EV charger installation, dedicated circuit, smart charging.",
    },
    {
      icon: "📋",
      name: "Subsidy & Documentation",
      price: "₹2,000+",
      description: "PM Surya Ghar subsidy application, DISCOM paperwork, inspection support.",
    },
    {
      icon: "🔧",
      name: "Solar AMC & Repair",
      price: "₹4,000/yr",
      description: "Annual maintenance contract, panel cleaning, inverter health check.",
    },
  ],
} as const;

const tabs: { key: Tab; label: string }[] = [
  { key: "residential", label: "🏠 Residential" },
  { key: "commercial", label: "🏢 Commercial" },
  { key: "solar", label: "☀️ Solar" },
];

export default function Services() {
  const [activeTab, setActiveTab] = useState<Tab>("residential");

  return (
    <section id="services" className="py-20 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[#eab308] font-semibold uppercase tracking-widest text-sm mb-2">
            What We Do
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1e3a5f] mb-4">
            Our Electrical Services
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Complete electrical solutions for homes, offices &amp; industries across Gujarat.
            Transparent pricing, no hidden charges.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                activeTab === tab.key
                  ? "bg-[#1e3a5f] text-white shadow-md"
                  : "bg-white text-[#1e3a5f] border border-[#1e3a5f]/20 hover:border-[#1e3a5f]/50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services[activeTab].map((service) => (
              <div
                key={service.name}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md border border-gray-100 hover:border-[#eab308]/40 transition-all group"
              >
                <div className="text-4xl mb-3">{service.icon}</div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-[#1e3a5f] font-bold text-lg leading-tight">
                    {service.name}
                  </h3>
                  <span className="bg-[#eab308]/10 text-[#1e3a5f] font-bold text-sm px-2 py-0.5 rounded-lg whitespace-nowrap shrink-0">
                    {service.price}
                  </span>
                </div>
                <p className="text-gray-500 text-sm mb-4 leading-relaxed">
                  {service.description}
                </p>
                <a
                  href="https://wa.me/919898977777?text=Hi%20VoltPro!%20I%20need%20electrical%20work%20done."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-green-600 font-semibold text-sm hover:text-green-700 group-hover:gap-3 transition-all"
                >
                  WhatsApp for Quote
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <a
            href="#booking"
            className="inline-flex items-center gap-2 bg-[#1e3a5f] hover:bg-[#152d4a] text-white font-bold px-8 py-4 rounded-xl transition-colors"
          >
            Book a Service
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
