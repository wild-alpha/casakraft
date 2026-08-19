'use client';

import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';

// Swiper Component اور Styles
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
    title: "Living Room Interior Design",
    image: "/images/gp-4.png",
    altText: "gp-4",
    
    desc: "An apartment living room interior design in Dubai usually centers on making the main gathering space work for daily life and entertaining at once. Seating layout, media placement, and lighting are all planned around how the room actually gets used. Casa Kraft maps this out during the concept stage, before a single piece of furniture is chosen.",
  },
  {
    title: "Bedroom Interior Design",
    image: "/images/acacia-2.png",
    altText: "acacia-2",
   
    desc: (
      <>
        <a 
          href="https://casakraftinteriors.ae/bedroom-interior-design-trends" 
          className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
        >
          Apartment bedroom interior design trends
        </a>{" "}
        focus on maximizing storage without sacrificing floor space, as most Dubai apartment bedrooms are smaller than their villa counterparts.
      </>
    ),
  },
  {
    title: " Kitchen Interior Design",
    image: "/images/acacia-3.png",
    altText: "acacia-3",
    
    desc: (
      <>
        <a 
          href="https://casakraftinteriors.ae/kitchen-interior-design-in-dubai" 
          className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
        >
          Kitchen interior design
        </a>{" "}
        covers layout, cabinetry and finishes for the kitchen itself and Casa Kraft plans it alongside the rest of the apartment rather than as an isolated room. For a full kitchen renovation involving plumbing or structural changes see our dedicated kitchen renovation service instead.
      </>
    ),
  },
  {
    title: "Custom Joinery & Bespoke Furniture",
    image: "/images/executive-office-design-palm-jumeirah.webp",
    altText: "Luxury executive office interior design in Palm Jumeirah",
    
    desc: "Apartment joinery in Dubai comes out of Casa Kraft's own workshop: wardrobes, TV units, kitchen cabinetry and storage built to the exact unit rather than adapted from standard sizes. This is where luxury apartment interior design work in Dubai earns its name, and it's part of why Casa Kraft runs as a one-company, full-journey design and  build provider rather than a design studio that outsources the furniture.",
  },
  {
    title: "Lighting Design",
    image: "/images/bulgari-5.png",
    altText: "bulgari-5",
    
    desc: "Apartment lighting design does real work in a Dubai apartment, where natural light is often more limited than in a villa. Layered lighting tasks, ambient and accent shapes how a room reads day and night  and it's one of the first things Casa Kraft's designers plan for as part of every bespoke apartment interior design project,  not one of the last."
  },
  {
    title: "Curtains & Soft Furnishings",
    image: "/images/ca-6.png",
    altText: "ca-6",
    
    desc: "Apartment curtains and soft furnishing drapery, blinds, cushions and upholstery get planned as part of the same design as the joinery and furniture, not sourced separately afterward. See our dedicated curtains and blinds service for the full range.",
  },
];

const ApartmentId = () => {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <section className="bg-[#111111] text-[#CFCFCF] px-4 sm:px-8 md:px-14 lg:px-20 py-10 md:py-16 font-play my-24 overflow-x-hidden">
      <div className="mx-auto flex flex-col gap-24 max-w-7xl w-full">

        {/* 1. TOP STATS BAR */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-b border-[#2E2E2E] pb-10">
          {stats.map((item, i) => (
            <div
              key={i}
              className={`text-center py-4 px-2 ${
                i !== stats.length - 1 ? "border-r-0 sm:border-r border-[#2E2E2E]" : ""
              }`}
            >
              <p className="font-play text-xl sm:text-2xl md:text-3xl font-semibold text-white tracking-wide">
                {item.value}
              </p>
              <p className="text-[10px] sm:text-xs text-[#CFCFCF]/70 mt-1 uppercase tracking-widest font-normal">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* 2. MAIN INTRO SECTION */}
        <div className="space-y-8 sm:space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="font-play text-2xl sm:text-3xl md:text-4xl text-white font-normal tracking-wide">
              Apartment Interior Design in Dubai
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs sm:text-sm leading-relaxed text-[#CFCFCF]/90">
                A well-designed apartment in Dubai works around how you actually live in it, not the other way around. That's the idea behind apartment interior design in Dubai  space planning shaped by your daily routine, custom joinery built to the unit and furniture, materials and lighting chosen for that specific apartment rather than adapted from somewhere else. {" "}
                <a 
                  href="https://casakraftinteriors.ae/" 
                  className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
                >
                  Casa Kraft Interior Design & Renovation
                </a>
                {". "} is a Dubai-based luxury apartment interiors and residential fit-out company that delivers exactly this backed by 8+ years of experience and 200+ residential projects completed, running every project through the same in-house team from first consultation to final handover.
              </p>

              {/* Key Facts List */}
              <div className="bg-[#181818]/95 border border-[#2E2E2E] p-4 sm:p-6 rounded-sm shadow-xl">
                <h3 className="font-play text-base sm:text-lg text-white mb-4 font-normal border-b border-[#2E2E2E] pb-2">
                  Key Facts
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 text-xs text-[#CFCFCF]">
                  {[
                    { bold: "8+ years", text: "designing and delivering apartment interiors across Dubai" },
                    { bold: "200+ residential projects", text: " completed, including apartments, penthouses, and villas" },
                    { 
                      bold: (
                        <a 
                          href="https://casakraftinteriors.ae/gallery" 
                          className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
                        >
                          50+ commercial fit-outs completed
                        </a>
                      ), 
                      text: " alongside residential work" 
                    },
                    { bold: "Approvals handled in-house across Dubai Municipality", text: "Dubai Civil Defence, Nakheel, Emaar, Trakhees, and DDA" },
                    { bold: "Showroom at The Curve Building", text: "Sheikh Zayed Road, Dubai"  },
                    { bold: "In-house design, 3D rendering, and joinery", text: " no outsourced core furniture production" },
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
                  className="inline-block w-full sm:w-auto text-center bg-[#743e38] text-white text-xs uppercase tracking-widest px-8 py-3.5 font-medium rounded-xs hover:bg-[#4e2825] transition-colors duration-300 shadow-lg"
                >
                  Contact Us
                </a>
              </div>
            </div>

            {/* Right Side Bento Grid Collage */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-4 h-auto min-h-[300px] sm:h-[420px]">
              <div className="sm:col-span-7 relative h-[250px] sm:h-full rounded-sm overflow-hidden border border-[#2E2E2E]">
                <Image
                  src="/images/acacia-4.png"
                  alt="acacia-4"
                  
                  fill
                  className="object-cover"
                />
              </div>

              <div className="sm:col-span-5 grid grid-cols-1 sm:grid-rows-2 gap-4 h-auto sm:h-full">
                <div className="relative h-[180px] sm:h-full rounded-sm overflow-hidden border border-[#2E2E2E]">
                  <Image
                    src="/images/acacia-6.png"
                    alt="acacia-6"
                   
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-[180px] sm:h-full rounded-sm overflow-hidden border border-[#2E2E2E]">
                  <Image
                    src="/images/acacia-8.png"
                    alt="acacia-8"
                    
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 3. SERVICES SLIDER SECTION */}
        <div className="space-y-8 sm:space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="font-play text-2xl sm:text-3xl md:text-4xl text-white font-normal">
              Apartment Interior Design Services in Dubai
            </h2>
            <p className="text-xs sm:text-sm text-[#CFCFCF]/80">
              Apartment interior designers at Casa Kraft cover the whole apartment ,  not isolated rooms, working as one apartment interior design company in Dubai rather than handing pieces of the job to separate vendors. Every service below is available as part of a turnkey design and build package or on its own.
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

                <div className="relative h-48 sm:h-80 md:h-96 w-full shrink-0 bg-black">
                  <Image
                    src={selectedService.image}
                    alt={selectedService.altText || selectedService.title}
                   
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

        {/* 4. WHY APARTMENT INTERIOR DESIGN MATTERS */}
        <div className="bg-[#181818]/90 border border-[#2E2E2E] p-4 sm:p-8 md:p-12 rounded-sm shadow-xl space-y-8">
          <div className="pt-2 sm:pt-6 space-y-6">
            <div className="space-y-4">
              <h2 className="font-play text-xl sm:text-2xl text-white font-medium">
                Why Apartment Interior Design in Dubai Matters
              </h2>
              <p className="text-xs sm:text-sm text-[#CFCFCF]/90 leading-relaxed">
                Apartment interior design in Dubai matters because an apartment's layout, glazing and shared-building rules differ from a villa's floor plates are fixed and structural changes usually need building-management sign off. The design has to work with what the unit offers, not reshape it. Apartment interiors for investors in Dubai comes down to resale value and rental speed. For landlords, apartment interior design for landlords in Dubai is about tenant retention over years not a single sale. For tenants, apartment interior design for tenants in Dubai is usually a lighter refresh within lease terms. Is it worth it? For most owners, yes it outlasts DIY and costs less than redoing the work later.
              </p>

              <h3 className="font-play text-lg sm:text-xl text-white font-medium pt-2">
                Apartment Interior Design vs Renovation in Dubai
              </h3>
              <p className="text-xs sm:text-sm text-[#CFCFCF]/90 leading-relaxed">
                Apartment interiors vs. renovation in Dubai is a common point of confusion. Interior design covers layout, furniture, materials, and styling; renovation covers structural, civil and MEP work. Casa Kraft offers both under one roof, so it isn't really a hard choice between the two but knowing the difference sets the right budget and expectations from the start.
              </p>
            </div>

            {/* GRID CONTAINER FOR TABLE + IMAGE */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-8 flex flex-col justify-between space-y-4 w-full overflow-hidden">
                <div className="overflow-x-auto border border-[#2E2E2E] rounded-sm w-full">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[500px]">
                    <thead>
                      <tr className="bg-[#111111] text-white font-play border-b border-[#2E2E2E]">
                        <th className="p-3.5 border-r border-[#2E2E2E]">Aspect</th>
                        <th className="p-3.5 border-r border-[#2E2E2E]">Interior Design and Fit-Out</th>
                        <th className="p-3.5">Apartment Renovation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#2E2E2E] text-[#CFCFCF]">
                      <tr className="hover:bg-[#222222]/50 transition-colors">
                        <td className="p-3.5 font-medium text-white border-r border-[#2E2E2E]">
                          Main purpose
                        </td>
                        <td className="p-3.5 border-r border-[#2E2E2E]">
                          Design and implementation of the interior
                        </td>
                        <td className="p-3.5">
                          Broader upgrading of the existing apartment and its systems
                        </td>
                      </tr>
                      <tr className="hover:bg-[#222222]/50 transition-colors">
                        <td className="p-3.5 font-medium text-white border-r border-[#2E2E2E]">
                          Typical works
                        </td>
                        <td className="p-3.5 border-r border-[#2E2E2E]">
                          Space planning, finishes, ceilings, flooring, lighting, and joinery
                        </td>
                        <td className="p-3.5">
                          Demolition, major layout changes, bathroom or kitchen rebuilding, and extensive MEP upgrades
                        </td>
                      </tr>
                      <tr className="hover:bg-[#222222]/50 transition-colors">
                        <td className="p-3.5 font-medium text-white border-r border-[#2E2E2E]">
                          Structural work
                        </td>
                        <td className="p-3.5 border-r border-[#2E2E2E]">
                          Normally excluded
                        </td>
                        <td className="p-3.5">
                          May be included where technically permitted a
                        </td>
                      </tr>
                      <tr className="hover:bg-[#222222]/50 transition-colors">
                        <td className="p-3.5 font-medium text-white border-r border-[#2E2E2E]">
                          Approvals
                        </td>
                        <td className="p-3.5 border-r border-[#2E2E2E]">
                          Depends on the building and fixed works
                        </td>
                        <td className="p-3.5">
                          Usually more extensive
                        </td>
                      </tr>
                      <tr className="hover:bg-[#222222]/50 transition-colors">
                        <td className="p-3.5 font-medium text-white border-r border-[#2E2E2E]">
                          Best suited for
                        </td>
                        <td className="p-3.5 border-r border-[#2E2E2E]">
                          Developer-finished units and design-led upgrades
                        </td>
                        <td className="p-3.5">
                          Older units needing deeper structural or system changes
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="lg:col-span-4 relative min-h-[250px] sm:min-h-[320px] rounded-sm overflow-hidden border border-[#2E2E2E]">
                <Image
                  src="/images/ca-1.png"
                  alt="ca-1"
                 
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-0 right-0 bg-[#743e38] text-white p-3 sm:p-4 text-center min-w-[110px] sm:min-w-[130px] shadow-lg">
                  <p className="text-base sm:text-lg font-bold">200+</p>
                  <p className="text-[9px] sm:text-[10px] uppercase tracking-wider">Projects Done</p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="/contact-us"
                className="inline-block w-full sm:w-auto text-center bg-[#743e38] text-white text-xs uppercase tracking-widest px-8 py-3 font-medium rounded-xs hover:bg-[#4e2825] transition-colors duration-300"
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

export default ApartmentId;