"use client";

import { motion } from "framer-motion";

const benefits = [
  {
    icon: "🏛️",
    title: "30% Government Subsidy",
    description:
      "Under PM Surya Ghar Muft Bijli Yojana — up to ₹78,000 subsidy for rooftop solar. We handle all paperwork.",
  },
  {
    icon: "💰",
    title: "Payback in 4–5 Years",
    description:
      "Typical 3kW system saves ₹1,500/month on electricity bills. Full ROI within 4-5 years, then 20 years of free power.",
  },
  {
    icon: "🛡️",
    title: "25-Year Panel Warranty",
    description:
      "MNRE approved Tier-1 panels with 25-year performance warranty and 5-year product warranty.",
  },
  {
    icon: "🌱",
    title: "Zero Carbon Footprint",
    description:
      "Reduce your carbon emissions significantly. Contribute to India's renewable energy mission.",
  },
] as const;

const steps = [
  { step: "01", title: "Free Site Survey", desc: "We visit your property, assess rooftop area, shadow analysis & load calculation." },
  { step: "02", title: "System Design", desc: "Custom solar design, panel layout, inverter sizing — tailored to your consumption." },
  { step: "03", title: "Installation", desc: "Professional installation by certified technicians in 1-2 days." },
  { step: "04", title: "Net Metering", desc: "We apply for DISCOM net metering so you can export excess power & earn credits." },
  { step: "05", title: "Enjoy Savings", desc: "Start saving from day one. Monitor your production via mobile app." },
] as const;

export default function SolarSection() {
  return (
    <section id="solar" className="py-20 bg-[#1e3a5f] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#eab308]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#eab308]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#eab308]/20 border border-[#eab308]/40 rounded-full px-4 py-1.5 mb-4">
            <span className="text-[#eab308] text-sm font-semibold">☀️ Solar Energy Solutions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Solar Installation —{" "}
            <span className="text-[#eab308]">Save on Electricity Bills</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg">
            Gujarat gets 300+ sunny days a year. Harness that free energy with a professional
            rooftop solar system — and cut your electricity bill by up to 90%.
          </p>
        </div>

        {/* Benefits grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-[#eab308]/40 transition-colors"
            >
              <div className="text-4xl mb-3">{benefit.icon}</div>
              <h3 className="text-white font-bold text-base mb-2">{benefit.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Process */}
        <div className="mb-16">
          <h3 className="text-center text-white font-black text-2xl mb-10">
            Our Installation Process
          </h3>
          <div className="flex flex-col lg:flex-row gap-0 relative">
            {/* connector line on desktop */}
            <div className="hidden lg:block absolute top-8 left-0 right-0 h-0.5 bg-[#eab308]/20 z-0" />
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="relative flex-1 flex flex-col items-center text-center px-4 mb-8 lg:mb-0"
              >
                <div className="relative z-10 bg-[#eab308] text-[#1e3a5f] w-16 h-16 rounded-full flex items-center justify-center font-black text-xl mb-4 shadow-lg shadow-yellow-900/20">
                  {step.step}
                </div>
                <h4 className="text-white font-bold text-base mb-2">{step.title}</h4>
                <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="bg-[#eab308] rounded-2xl p-8 sm:p-10 text-center">
          <h3 className="text-[#1e3a5f] font-black text-2xl sm:text-3xl mb-3">
            Get Your Free Solar Quote Today
          </h3>
          <p className="text-[#1e3a5f]/70 mb-6 text-lg">
            No obligation. Free site visit in Ahmedabad, Surat, Vadodara &amp; Rajkot.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/919898977777?text=Hi%20VoltPro!%20I%20am%20interested%20in%20solar%20installation.%20Please%20share%20details."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#1e3a5f] hover:bg-[#152d4a] text-white font-bold text-lg px-8 py-4 rounded-xl transition-colors"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.555 4.118 1.524 5.847L0 24l6.335-1.508A11.946 11.946 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.8 9.8 0 01-5.017-1.381l-.36-.214-3.727.977.996-3.648-.235-.374A9.77 9.77 0 012.182 12C2.182 6.58 6.58 2.182 12 2.182S21.818 6.58 21.818 12 17.42 21.818 12 21.818z" />
              </svg>
              WhatsApp for Free Quote
            </a>
            <a
              href="#booking"
              className="inline-flex items-center justify-center gap-2 bg-white/20 hover:bg-white/30 text-[#1e3a5f] font-bold text-lg px-8 py-4 rounded-xl transition-colors border border-[#1e3a5f]/20"
            >
              Book Site Survey
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
