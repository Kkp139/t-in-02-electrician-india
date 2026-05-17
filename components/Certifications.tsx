"use client";

import { motion } from "framer-motion";

const certs = [
  {
    icon: "🏛️",
    title: "Gujarat Electrical Contractor Licence",
    detail: "Licence No: GEC/AHM/2009/4872",
    issuer: "Gujarat Electricity Regulatory Commission",
  },
  {
    icon: "🔥",
    title: "Fire Safety Compliance Certificate",
    detail: "Valid up to: December 2026",
    issuer: "Gujarat Fire Prevention & Life Safety Dept.",
  },
  {
    icon: "☀️",
    title: "MNRE Certified Solar Installer",
    detail: "Registration No: MNRE/GJ/SI/7234",
    issuer: "Ministry of New & Renewable Energy",
  },
  {
    icon: "⚡",
    title: "IE Rules Compliance",
    detail: "Indian Electricity Rules 1956 Compliance",
    issuer: "Central Electricity Authority",
  },
] as const;

const stats = [
  { value: "200+", label: "Safety Audits Completed" },
  { value: "0", label: "Accident Record" },
  { value: "15+", label: "Years in Business" },
  { value: "100%", label: "Licensed Work" },
] as const;

const safetyPractices = [
  "ISI-marked wires & switches — no local market material",
  "ELCB/RCCB for shock protection in every installation",
  "Earthing tested with a digital earth tester",
  "Load calculation before every new installation",
  "IR testing on all new wiring",
  "Work only during permitted safe hours",
] as const;

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[#eab308] font-semibold uppercase tracking-widest text-sm mb-2">
            Licensed &amp; Certified
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1e3a5f] mb-4">
            Your Safety is Backed by Credentials
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            We are a fully licensed electrical contractor in Gujarat. Every job
            follows IS/IEC standards with zero compromise on safety.
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-14">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="text-center bg-[#f8fafc] rounded-2xl p-6 border border-gray-100"
            >
              <div className="text-4xl font-black text-[#1e3a5f] mb-1">{stat.value}</div>
              <div className="text-gray-500 text-sm font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Certificate cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {certs.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-[#1e3a5f] rounded-2xl p-6 text-white"
            >
              <div className="text-4xl mb-4">{cert.icon}</div>
              <h3 className="font-bold text-base mb-2 leading-tight">{cert.title}</h3>
              <p className="text-[#eab308] text-xs font-semibold mb-1">{cert.detail}</p>
              <p className="text-white/40 text-xs">{cert.issuer}</p>
            </motion.div>
          ))}
        </div>

        {/* Safety practices */}
        <div className="bg-[#f8fafc] rounded-2xl p-8 border border-gray-100">
          <h3 className="text-[#1e3a5f] font-black text-xl mb-6 flex items-center gap-2">
            <span className="text-2xl">🦺</span> Our Safety-First Practices
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {safetyPractices.map((practice) => (
              <div key={practice} className="flex items-start gap-3">
                <span className="text-[#eab308] mt-0.5 shrink-0">✓</span>
                <span className="text-gray-600 text-sm">{practice}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 pt-6 border-t border-gray-200 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <p className="text-gray-500 text-sm">
              Want to verify our licence?{" "}
              <a
                href="https://wa.me/919898977777"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1e3a5f] font-semibold underline"
              >
                WhatsApp us
              </a>{" "}
              — we share all documents upfront.
            </p>
            <a
              href="#booking"
              className="inline-flex items-center gap-2 bg-[#eab308] hover:bg-yellow-500 text-[#1e3a5f] font-bold px-6 py-3 rounded-xl transition-colors whitespace-nowrap"
            >
              Book Safety Audit
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
