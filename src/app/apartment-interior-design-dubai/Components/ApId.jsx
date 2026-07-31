'use client';

import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: "8+", label: "Trusted Years" },
  { value: "100+", label: "Employees" },
  { value: "200+", label: "Residential Projects" },
  { value: "50+", label: "Commercial Fit-Outs" },
];

const services = [
  {
    title: "→ Living Room Interior Design",
    desc: "An apartment living room interior design in Dubai usually centers on making the main gathering space work for daily life and entertaining at once. Seating layout, media placement, and lighting are all planned around how the room actually gets used. Casa Kraft maps this out during the concept stage, before a single piece of furniture is chosen.",
  },
  {
    title: "→ Bedroom Interior Design",
    desc: (
      <>
        <a
          href="https://casakraftinteriors.ae/bedroom-interior-design-trends"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#B89D6A] hover:underline"
        >
          Apartment bedroom interior design trends
        </a>{" "}
        focus on maximizing storage without sacrificing floor space, as most Dubai apartment bedrooms are smaller than their villa counterparts.
      </>
    ),
  },
  {
    title: "→ Kitchen Interior Design",
    desc: (
      <>
        <a
          href="https://casakraftinteriors.ae/kitchen-interior-design-in-dubai"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#B89D6A] hover:underline"
        >
          Kitchen interior design
        </a>{" "}
        covers layout, cabinetry and finishes for the kitchen itself and Casa Kraft plans it alongside the rest of the apartment rather than as an isolated room. For a full kitchen renovation involving plumbing or structural changes see our dedicated kitchen renovation service instead.
      </>
    ),
  },
  {
    title: "→ Custom Joinery & Bespoke Furniture",
    desc: "Apartment joinery in Dubai comes out of Casa Kraft's own workshop: wardrobes, TV units, kitchen cabinetry and storage built to the exact unit rather than adapted from standard sizes. This is where luxury apartment interior design work in Dubai earns its name, and it's part of why Casa Kraft runs as a one-company, full-journey design and build provider rather than a design studio that outsources the furniture.",
  },
  {
    title: "→ Lighting Design",
    desc: "Apartment lighting design does real work in a Dubai apartment, where natural light is often more limited than in a villa. Layered lighting tasks, ambient and accent shapes how a room reads day and night and it's one of the first things Casa Kraft's designers plan for as part of every bespoke apartment interior design project, not one of the last.",
  },
  {
    title: "→ Curtains & Soft Furnishings",
    desc: "Apartment curtains and soft furnishing drapery, blinds, cushions and upholstery get planned as part of the same design as the joinery and furniture, not sourced separately afterward. See our dedicated curtains and blinds service for the full range.",
  },
];

const ApId = () => {
  return (
    <section className="bg-[#0D0E0D] text-[#C8B9A7] px-6 sm:px-10 md:px-16 lg:px-28 xl:px-40 py-16 font-sans">
      <div className="mx-auto flex flex-col gap-16">

        {/* TRUST BAR */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center border border-[#3B382B] bg-[#121312] py-6 px-4 rounded-none hover:border-[#B89D6A]/60 transition duration-300"
            >
              <p className="text-3xl md:text-4xl font-semibold text-[#B89D6A]">
                {item.value}
              </p>
              <p className="text-[11px] text-[#C8B9A7] mt-1.5 uppercase tracking-[0.15em] font-medium">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* MAIN HEADING & INTRO */}
        <div className="space-y-8 max-w-4xl mx-auto text-left">
          <h1 className="text-3xl md:text-5xl font-normal text-white text-center font-serif leading-tight">
            Apartment Interior Design in  <span className="text-[#B89D6A]">Dubai</span>
          </h1>

          <div className="text-sm sm:text-base leading-relaxed text-[#C8B9A7] space-y-4 font-light text-center">
            <p>
              A well-designed apartment in Dubai works around how you actually live in it, not the other way around. That's the idea behind apartment interior design in Dubai — space planning shaped by your daily routine, custom joinery built to the unit and furniture, materials and lighting chosen for that specific apartment rather than adapted from somewhere else.
            
              
              <a href="https://casakraftinteriors.ae/" className="font-bold hover:underline text-[#B89D6A]">
Casa Kraft Interior Design & Renovation </a> is a Dubai-based luxury apartment interiors and residential fit-out company that delivers exactly this backed by 8+ years of experience and 200+ residential projects completed, running every project through the same in-house team from first consultation to final handover.
            </p>
          </div>

          {/* KEY FACTS SECTION */}
          <div className="bg-[#121312] border border-[#3B382B] p-6 md:p-10 rounded-none mt-12">
            <h3 className="text-xl md:text-2xl font-serif text-white mb-6 font-normal border-b border-[#3B382B] pb-4">
              Key Facts
            </h3>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5 text-sm md:text-base text-[#C8B9A7] font-light">
              {[
                { bold: "8+ Years", text: "designing and delivering apartment interiors across Dubai" },
                { bold: "200+ Residential Projects", text: "completed, including apartments, penthouses, and villas." },
                { bold: <a 
  href="https://casakraftinteriors.ae/gallery" 
  className="font-bold hover:underline text-[#B89D6A]"
  target="_blank" 
  rel="noopener noreferrer"
>
  50+ commercial fit-outs completed
</a>, text: "completed alongside residential work." },
                { bold: "In-house design,", text: "3D rendering, and joinery – no outsourced core furniture production." },
                { bold: "Approvals handled in-house", text: "across Dubai Municipality, Dubai Civil Defence, Nakheel, Emaar, Trakhees, and DDA." },
                { bold: "Showroom at The Curve Building,", text: "Sheikh Zayed Road, Dubai." },
              ].map((fact, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-[#B89D6A] font-bold mt-1">✓</span>
                  <span>
                    <b className="text-white font-medium">{fact.bold}</b> {fact.text}
                  </span>
                </li>
              ))}
            </ul>

            {/* CALL TO ACTION LINE */}
            <div className="mt-10 pt-6 border-t border-[#3B382B] text-center">
              <p className="text-white font-serif text-base md:text-lg italic">
                Book a free consultation to start your apartment interior design Dubai project with no commitment required.
              </p>
            </div>
          </div>
        </div>

        {/* SERVICES SECTION */}
        <div className="space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-2xl md:text-4xl font-serif font-normal text-white">
              Apartment Interior Design <span className="text-[#B89D6A]">Services in Dubai</span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#C8B9A7] font-light">
              Apartment interior designers at Casa Kraft cover the whole apartment, not isolated rooms, working as one apartment interior design company in Dubai rather than handing pieces of the job to separate vendors. Every service below is available as part of a turnkey design and build package or on its own.
            </p>
          </div>

          {/* SERVICES GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                viewport={{ once: true, margin: "-50px" }}
                className="bg-[#121312] border border-[#3B382B] p-7 rounded-none hover:border-[#B89D6A]/60 transition duration-300"
              >
                <h3 className="text-[#B89D6A] font-serif font-medium mb-3.5 text-base sm:text-lg">
                  {item.title}
                </h3>
                <div className="text-[#C8B9A7] text-xs sm:text-sm leading-relaxed font-light space-y-2 services-desc">
                  {typeof item.desc === 'string' ? <p>{item.desc}</p> : item.desc}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default ApId;