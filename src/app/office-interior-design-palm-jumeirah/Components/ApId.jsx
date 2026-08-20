'use client';

import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';

// Swiper Component aur Styles
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

const stats = [
  { value: "8+", label: "Trusted Years" },
  { value: "100+", label: "In-House Designers" },
  { value: "200+", label: "Residential Projects" },
  { value: "50+", label: "Commercial Fit-Outs" },
];

const services = [
  {
    title: "Office Reception Design",
    image: "/images/office-reception-design-palm-jumeirah.webp",
    altText: "Modern office reception design in Palm Jumeirah",
    imageTitle: "Office Reception Design in Palm Jumeirah",
    desc: "Office reception design in Palm Jumeirah sets the first impression for clients and staff walking into a Golden Mile unit or a hotel business centre. Casa Kraft plans reception layout, branding elements, and materials at concept stage, before joinery is ordered.",
  },
  {
    title: "Meeting Room & Boardroom Design",
    image: "/images/meeting-boardroom-design-palm-jumeirah.webp",
    altText: "Modern meeting room and boardroom interior design in Palm Jumeirah",
    imageTitle: "Meeting Room & Boardroom Design",
    desc: "Meeting room design and executive boardroom layouts are built around acoustics, technology integration, and how many people the space genuinely needs to seat. A common overspend in smaller units is a boardroom sized for a headcount the business doesn't have yet.",
  },
  {
    title: "Workstation & Open-Plan Design",
    image: "/images/office-workstation-open-plan-design-palm-jumeirah.webp",
    altText: "Open-plan office workstation design in Palm Jumeirah",
    imageTitle: "Workstation & Open-Plan Office Design",
    desc: "Workstation planning for Golden Mile's more compact office floors focuses on flexible layouts that can be reconfigured as headcount changes, rather than fixed desking that locks the space into one configuration.",
  },
  {
    title: "Executive Office Design",
    image: "/images/executive-office-design-palm-jumeirah.webp",
    altText: "Luxury executive office interior design in Palm Jumeirah",
    imageTitle: "Executive Office Design in Palm Jumeirah",
    desc: "Executive office design projects typically pair a smaller, more private footprint with higher-end joinery and finishes than the open-plan areas around them; the brief is usually about a working private office rather than only a status marker.",
  },
  {
    title: "Custom Office Joinery",
    image: "/images/custom-office-joinery-palm-jumeirah.webp",
    altText: "Custom office joinery designed for an office in Palm Jumeirah",
    imageTitle: "Custom Office Joinery in Palm Jumeirah",
    desc: (
      <>
        <a 
          href="https://casakraftinteriors.ae/custom-furniture-joinery-dubai" 
          className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
        >
          Office joinery
        </a> comes out of Casa Kraft's own workshop: reception desks, storage walls, boardroom tables and branded partitions built to the exact unit rather than adapted from standard sizes. The same in-house capability works equally well for a compact serviced office or a full-floor Golden Mile project. 
      </>
    ),
  },
  {
    title: "Office Lighting & Partition Design",
    image: "/images/office-lighting-partition-design-palm-jumeirah.webp",
    altText: "Office lighting and partition design in Palm Jumeirah",
    imageTitle: "Office Lighting & Partition Design",
    desc: "Office lighting design and office partition design are planned together early, since partition placement determines how much natural light reaches the interior of a Golden Mile unit, a genuine constraint in a mid-rise mixed-use building rather than a full glass tower.",
  },
  {
    title: "Corporate & Boutique Office Design",
    image: "/images/boutique-office-design-palm-jumeirah.webp",
    altText: "Boutique office interior design in Palm Jumeirah",
    imageTitle: "Boutique Office Design in Palm Jumeirah",
    desc: "Casa Kraft designs both corporate office design projects for established businesses and boutique office design in Palm Jumeirah briefs for smaller teams, sales offices, and business-centre suites. The process is the same; the space plan is what changes.",
  },
];

const OfficeId = () => {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <section className="bg-[#111111] text-[#CFCFCF] px-4 sm:px-8 md:px-14 lg:px-20 pt-10 md:pt-16 pb-0 font-play mt-24 mb-0 overflow-x-hidden">
      <div className="mx-auto flex flex-col gap-20 max-w-7xl w-full">

        {/* 1. TOP STATS BAR */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-b border-[#2E2E2E] pb-10">
          {stats.map((item, i) => (
            <div
              key={i}
              className={`text-center py-4 px-2 ${
                i !== stats.length - 1 ? "md:border-r border-[#2E2E2E]" : ""
              }`}
            >
              <p className="font-play text-2xl md:text-3xl font-semibold text-white tracking-wide">
                {item.value}
              </p>
              <p className="text-[10px] sm:text-xs text-[#CFCFCF]/70 mt-1 uppercase tracking-widest font-normal">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* 2. MAIN INTRO SECTION */}
        <div className="space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="font-play text-3xl md:text-4xl text-white font-normal tracking-wide">
              Office Interior Design in Palm Jumeirah
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs sm:text-sm leading-relaxed text-[#CFCFCF]/90">
                At Casa Kraft Interior Design & Renovation, we offer office interior design in Palm Jumeirah, Dubai, creating office interiors that make a strong first impression. In contrast to the Business Bay and DIFC, where office interiors consist mainly of serviced offices and sales offices, office interiors in Palm Jumeirah emphasize boutique office designs, Golden Mile office design, and retail spaces. We offer professional design, renovation, and fit-out services under one roof, from concept development and 3D visualization through to authority approvals and execution.
              </p>

              {/* Key Facts List */}
              <div className="bg-[#181818]/95 border border-[#2E2E2E] p-6 rounded-sm shadow-xl">
                <h3 className="font-play text-lg text-white mb-4 font-normal border-b border-[#2E2E2E] pb-2">
                  Key Facts
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 text-xs text-[#CFCFCF]">
                  {[
                    {
                      bold: "8+ years delivering",
                      text: (
                        <>
                          <a 
                            href="https://casakraftinteriors.ae/interior-design-dubai" 
                            className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
                          >
                            interior design and fit-out projects across Dubai
                          </a>
                          {", including Palm Jumeirah"}
                        </>
                      )
                    },
                    { bold: "50+ commercial fit-outs", text: "completed alongside" },
                    { bold: "In-house design", text: " 3D rendering, and joinery  no outsourced core furniture production" },
                    { bold: "Approvals handled in-house", text: " including Nakheel, the master developer and approval authority for Palm Jumeirah" },
                    { bold: "Showroom at The Curve Building", text: " Sheikh Zayed Road, Dubai" },
                    { bold: "Book a free consultation", text: "to discuss your project with our team, with no commitment required." },
                    { bold: "200+ residential projects" },
                  ].map((fact, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-[#743e38]">✓</span>
                      <span>
                        <b className="text-white font-medium">{fact.bold}</b> {fact.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <a
                  href="/contact-us"
                  className="inline-block bg-[#743e38] text-white text-xs uppercase tracking-widest px-8 py-3.5 font-medium rounded-xs hover:bg-[#4e2825] transition-colors duration-300 shadow-lg"
                >
                  Contact Us
                </a>
              </div>
            </div>

            {/* Right Side Bento Grid Collage */}
            <div className="lg:col-span-6 grid grid-cols-12 gap-4 h-[420px]">
              <div className="col-span-7 relative h-full rounded-sm overflow-hidden border border-[#2E2E2E]">
                <Image
                  src="/images/palm-jumeirah-boutique-office-interior.webp"
                  alt="Boutique office interior design in Palm Jumeirah"
                  title="Palm Jumeirah Boutique Office Interior"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="col-span-5 grid grid-rows-2 gap-4 h-full">
                <div className="relative h-full rounded-sm overflow-hidden border border-[#2E2E2E]">
                  <Image
                    src="/images/office-reception-desk-palm-jumeirah.webp"
                    alt="Custom office reception desk in Palm Jumeirah"
                    title="Office Reception Desk Palm Jumeirah"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-full rounded-sm overflow-hidden border border-[#2E2E2E]">
                  <Image
                    src="/images/executive-boardroom-design-dubai.webp"
                    alt="Luxury executive boardroom interior design in Dubai"
                    title="Executive Boardroom Design Dubai"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 3. SERVICES SLIDER SECTION */}
        <div className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="font-play text-2xl sm:text-3xl md:text-4xl text-white font-normal">
              Luxury Offices interior design Services in Palm Jumeirah
            </h2>
            <p className="text-xs sm:text-sm text-[#CFCFCF]/80">
              Every service below is available as part of a turnkey office fit-out in Palm Jumeirah package or on its own. Casa Kraft manages the complete project under one team, allowing clients to keep design, joinery, approvals and execution within a single scope.
            </p>
          </div>

          <Swiper
            modules={[Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 },
            }}
            className="custom-swiper-theme !items-stretch w-full"
          >
            {services.map((service, i) => (
              <SwiperSlide key={i} className="!h-auto flex">
                <div
                  onClick={() => setSelectedService(service)}
                  className="bg-[#181818]/90 border border-[#2E2E2E] rounded-sm overflow-hidden flex flex-col w-full h-full hover:border-[#743e38] transition-all duration-300 group shadow-lg cursor-pointer"
                >
                  <div className="relative h-48 w-full shrink-0 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.altText}
                      title={service.imageTitle}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="text-[10px] text-white bg-[#743e38] px-3 py-1 uppercase tracking-widest rounded-xs">
                        View Details
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between text-center bg-[#181818]">
                    <div>
                      <h3 className="font-play text-white font-medium text-base mb-2 group-hover:text-[#743e38] transition-colors">
                        {service.title}
                      </h3>
                      <div className="text-xs text-[#CFCFCF]/70 leading-relaxed line-clamp-3">
                        {typeof service.desc === 'string' ? <p>{service.desc}</p> : service.desc}
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Full Details Modal */}
          {selectedService && (
            <div 
              className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
              onClick={() => setSelectedService(null)}
            >
              <div 
                className="bg-[#181818] border border-[#2E2E2E] max-w-3xl w-full rounded-sm overflow-hidden shadow-2xl relative my-auto max-h-[90vh] flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute top-4 right-4 z-10 bg-black/60 hover:bg-[#743e38] text-white w-8 h-8 rounded-full flex items-center justify-center transition-colors text-sm"
                >
                  ✕
                </button>

                <div className="relative h-64 sm:h-80 md:h-96 w-full shrink-0 bg-black">
                  <Image
                    src={selectedService.image}
                    alt={selectedService.altText || selectedService.title}
                    title={selectedService.imageTitle || selectedService.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="p-6 sm:p-8 space-y-4 overflow-y-auto">
                  <h3 className="font-play text-xl sm:text-2xl text-white font-medium border-b border-[#2E2E2E] pb-3">
                    {selectedService.title}
                  </h3>
                  <div className="text-xs sm:text-sm text-[#CFCFCF] leading-relaxed space-y-3 font-light">
                    {typeof selectedService.desc === 'string' ? (
                      <p>{selectedService.desc}</p>
                    ) : (
                      selectedService.desc
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 4. COST / CALLOUT SECTION (LAST SECTION WITH ZERO BOTTOM MARGIN) */}
        <div className="bg-[#181818]/90 border border-[#2E2E2E] p-6 sm:p-8 md:p-12 rounded-sm shadow-xl space-y-8 mb-0">
          <div className="pt-6 space-y-6">
            <div className="space-y-2">
              <h3 className="font-play text-xl sm:text-2xl text-white font-medium">
                Cost of Luxury Office Interiors in Palm Jumeirah
              </h3>
              <p className="text-xs sm:text-sm text-[#CFCFCF]/90 leading-relaxed">
                Cost depends primarily on scope; a light refurbishment of an existing Golden Mile unit costs meaningfully less than a full CAT A-to-CAT B turnkey fit-out, plus material quality, joinery volume, and MEP work involved.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-8 flex flex-col justify-between space-y-4 w-full overflow-hidden">
                <div className="overflow-x-auto border border-[#2E2E2E] rounded-sm w-full">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[500px]">
                    <thead>
                      <tr className="bg-[#111111] text-white font-play border-b border-[#2E2E2E]">
                        <th className="p-3.5 border-r border-[#2E2E2E]">Fit-Out Level</th>
                        <th className="p-3.5 border-r border-[#2E2E2E]">Typical Scope</th>
                        <th className="p-3.5">Estimated Cost (AED/sq ft)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#2E2E2E] text-[#CFCFCF]">
                      <tr className="hover:bg-[#222222]/50 transition-colors">
                        <td className="p-3.5 font-medium text-white border-r border-[#2E2E2E]">
                          Light Refurbishment (CAT A)
                        </td>
                        <td className="p-3.5 border-r border-[#2E2E2E]">
                          Flooring, ceiling tiles, basic lighting, minimal partitions
                        </td>
                        <td className="p-3.5 font-mono text-white whitespace-nowrap">
                          200 – 450
                        </td>
                      </tr>
                      <tr className="hover:bg-[#222222]/50 transition-colors">
                        <td className="p-3.5 font-medium text-white border-r border-[#2E2E2E]">
                          Standard Fit-Out (CAT B)
                        </td>
                        <td className="p-3.5 border-r border-[#2E2E2E]">
                          Custom partitions, workstations, upgraded lighting, joinery
                        </td>
                        <td className="p-3.5 font-mono text-white whitespace-nowrap">
                          450 – 800
                        </td>
                      </tr>
                      <tr className="hover:bg-[#222222]/50 transition-colors">
                        <td className="p-3.5 font-medium text-white border-r border-[#2E2E2E]">
                          Premium/Turnkey Fit-Out
                        </td>
                        <td className="p-3.5 border-r border-[#2E2E2E]">
                          Full joinery, branded finishes, MEP upgrades, bespoke design
                        </td>
                        <td className="p-3.5 font-mono text-white whitespace-nowrap">
                          800 – 1,500+
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className="text-xs sm:text-sm text-[#CFCFCF]/90 leading-relaxed">
                  These figures are drawn from current Dubai commercial fit-out market data across multiple sources; reported ranges vary considerably (as low as AED 130/sq ft for the lightest refurbishment to over AED 1,500/sq ft for premium turnkey work), so treat this as a planning reference, not a Casa Kraft rate card. {" "}
                  <a 
                    href="https://casakraftinteriors.ae/contact-us" 
                    className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
                  >
                    Book a consultation
                  </a>
                  {", "} for an office interior design cost Palm Jumeirah figure specific to your unit.
                </p>
              </div>

              <div className="lg:col-span-4 relative min-h-[320px] rounded-sm overflow-hidden border border-[#2E2E2E] w-full">
                <Image
                  src="/images/office-fitout-cost-estimation-dubai.webp"
                  alt="Office fit-out cost estimation for a Dubai commercial project"
                  title="Office Fit-Out Cost Estimation Dubai"
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-0 right-0 bg-[#743e38] text-white p-4 text-center min-w-[130px] shadow-lg">
                  <p className="text-lg font-bold">200+</p>
                  <p className="text-[10px] uppercase tracking-wider">Projects Done</p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="/contact-us"
                className="inline-block bg-[#743e38] text-white text-xs uppercase tracking-widest px-8 py-3 font-medium rounded-xs hover:bg-[#4e2825] transition-colors duration-300"
              >
                Contact Now
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default OfficeId;