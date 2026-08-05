"use client";

import React, { useMemo } from "react";import Image from "next/image";
import Link from "next/link";


import {
  FiUser,
  FiCalendar,
  FiShield,
  FiDollarSign,
  FiGift,
} from "react-icons/fi";

// =========================
// HELPERS
// =========================
const Section = ({ className = "", children }) => (
  <section className={`w-full ${className}`}>{children}</section>
);

const Container = ({ className = "", children }) => (
  <div className={`mx-auto max-w-7xl px-4 md:px-8 ${className}`}>
    {children}
  </div>
);


// =========================
// MAIN COMPONENT
// =========================
export default function BodySection() {

  // =========================
  // 6 STEP PROCESS
  // =========================
  const promiseItems = useMemo(
    () => [
      {
  year: "01",
  date: "Step",
  icon: <FiUser className="text-lg" />,
  title: "Initial Consultation",
   desc: "Every project starts with a consultation to understand your lifestyle, preferences, design ideas, functional requirements, timeline, and budget. ",
},

      {
        year: "02",
        date: "Step",
        icon: <FiCalendar className="text-lg" />,
        title: "Site Visit & Space Assessment",
        desc:
          "Our designers visit your location to evaluate the existing layout, take accurate measurements, identify structural considerations, and other important things before starting the design work.",
      },

      {
        year: "03",
        date: "Step",
        icon: <FiShield className="text-lg" />,
        title: "3D Design & Material Selection",
        desc:
          "Our team develops a personalized interior concept and converts your vision into realistic 3D visualizations. We also help you select flooring, lighting, furniture, fabrics, cabinetry, colors, and other finishes to create a cohesive and functional interior.",
      },

      {
        year: "04",
        date: "Step",
        icon: <FiDollarSign className="text-lg" />,
        title: "Approvals & Project Planning",
        desc:
          "We also manage Dubai Municipality, Dubai Civil Defence (DCD), developer, and community approvals to ensure smooth coordination throughout the project.",
          
      },


      {
        year: "05",
        date: "Step",
        icon: <FiGift className="text-lg" />,
        title: "Interior Fit-Out & Project Execution",
        desc:
          "We have an in-house team to manage civil works, MEP services, custom joinery, flooring, painting, ceiling works, lighting installation, furniture placement, and final finishing.",
      },
       {
        year: "06",
        date: "Step",
        icon: <FiGift className="text-lg" />,
        title: "Final Styling & Project Handover",
        desc:
          "Before the space is handed over, we ensure that every detail is well inspected, professionally cleaned, and styled according to your choice and meets your expectations.",
      },
    ],
    []
  );

  // =========================
  // STATS
  // =========================
const stats = useMemo(
  () => [
    { value: "DCD & DM", label: "Approved Contractors" },
    { value: "8+", label: "Years of Experience" },
    { value: "200+", label: "Residential Projects" },
    { value: "50+", label: "Commercial Fit-Outs" },
    
  ],
  []
);

  return (
    <main className="w-full overflow-hidden">

      {/* =========================
          PROCESS SECTION
      ========================== */}
<Section className="relative bg-black py-8 md:py-10 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 opacity-10">
          <Image
            src="/images/bhd-4.png"
            alt="Background"
            fill
            className="object-cover"
          />
        </div>

        <Container className="relative z-10">

          {/* Heading */}
<div className="text-center mb-8">
                  <p className="text-[#743e38] uppercase tracking-[4px] text-sm mb-3">
              How We Work
            </p>

            <h2 className="text-3xl md:text-4xl font-semibold text-white">
              Our Interior Design Dubai Process
            </h2>

<p className="text-white/60 max-w-2xl mx-auto mt-3 text-sm leading-6">
              At Casa Kraft Interior design & Renovation, we believe that every project begins with a clear and transparent process. We have aligned our work process in such a way that it ends up bringing a perfect, refined and liveable space.

            </p>
          </div>

       {/* PROCESS GRID */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    {promiseItems.map((item, index) => (
    <div
      key={index}
     className="
  group
  relative
  bg-[#111]
  border
  border-white/10
  hover:border-[#743e38]/40
  p-4
  min-h-[145px]
  flex
  items-center
  overflow-hidden
  transition-all
  duration-500
"
    >
      {/* Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#743e38]/10 to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />

<div className="relative z-10 flex gap-4">
          {/* STEP NUMBER */}
        <div className="min-w-[60px] text-center">
<h3 className="text-xl font-bold text-[#743e38]">
              {item.year}
          </h3>

          <div className="w-[1px] h-10 bg-white/20 mx-auto my-2" />

          <p className="text-[10px] uppercase tracking-[3px] text-white font-medium">
            {item.date}
          </p>
        </div>

        {/* CONTENT */}
        <div>
          <div className="mb-3 text-[#743e38]">
            {item.icon}
          </div>

          <h3 className="text-base font-semibold text-white mb-1">
            {item.title}
          </h3>

        <p className="text-[13px] text-white/70 leading-6">
            {item.desc}
          </p>
        </div>
      </div>
    </div>
  ))}
</div>
</Container>     
 </Section>

      {/* =========================
          STATS SECTION
      ========================== */}
      <Section className="bg-black py-10">
        <Container>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">

            {stats.map((s, i) => (
           <div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-white/5 rounded-2xl scale-0 group-hover:scale-100 transition duration-500" />

                <div className="relative z-10 py-6 border border-white/10 bg-[#111]">

                 <p className="text-4xl font-semibold text-[#743e38]">
  {s.value}
</p>

                  <p className="text-sm text-white/60 mt-2 uppercase tracking-wide">
                    {s.label}
                  </p>

                </div>

              </div>
            ))}

          </div>

        </Container>
      </Section>

    </main>
      );
}
