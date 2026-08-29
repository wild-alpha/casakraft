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
  { value: "100+", label: "In-house specialists" },
  { value: "200+", label: "Residential Projects" },
  { value: "50+", label: "Commercial Fit-Outs" },
];

const services = [
  {
    title: "Living Room Interior Design",
    image: "/images/living-room-interior-design-palm-jumeirah.webp",
    altText: "Contemporary luxury living room in a Palm Jumeirah apartment",
    imageTitle: "Luxury Living Room Interior Palm Jumeirah",
    desc: "Interior design of living rooms for apartments in Palm Jumeirah is typically based on ensuring that the main activity area serves both functional and social purposes, taking into account the arrangement of seating, placement of electronic equipment, and even lighting design. At Casa Kraft, this process starts right from the concept phase, without selecting any pieces of furniture yet.",
  },
  
  {
    title: (
      <a href="https://casakraftinteriors.ae/bedroom-interior-design-trends" className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300">
        Bedroom Interior Design 
      </a>
    ),
    image: "/images/bedroom-interior-design-palm-jumeirah.webp",
    altText: "Luxury master bedroom interior in a Palm Jumeirah apartment with sea views",
    imageTitle: "Luxury Bedroom Interior Palm Jumeirah",
    desc: "Bedroom design involves as much of an understanding of the balance of storage and space as aesthetics, since bedrooms are more cramped in apartments than villas.",
  },

{
    title: (
      <a href="https://casakraftinteriors.ae/kitchen-interior-design-in-dubai" className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300">
        Kitchen Interior Design 
      </a>
    ),
    image: "/images/luxury-apartment-kitchen-palm-jumeirah.webp",
    altText: "Bespoke contemporary kitchen interior in a luxury Palm Jumeirah apartment",
    imageTitle: "Luxury Apartment Kitchen Palm Jumeirah",
    desc: " Kitchen interior design covers layout, cabinetry, and finishes for the kitchen itself, and Casa Kraft plans it alongside the rest of the apartment rather than as an isolated room. For a full kitchen renovation involving plumbing or structural changes, see our dedicated kitchen renovation service instead.",
  },

  {
    title: (
      <a href="https://casakraftinteriors.ae/" className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300">
        Custom Joinery & Bespoke Furniture
      </a>
    ),
    image: "/images/bespoke-apartment-joinery-palm-jumeirah.webp",
    altText: "Bespoke custom joinery and built-in storage in a Palm Jumeirah apartment",
    imageTitle: "Bespoke Apartment Joinery Palm Jumeirah",
    desc: "Apartment joinery comes out of Casa Kraft's own workshop: wardrobes, TV units, kitchen cabinetry, and storage built to the exact unit rather than adapted from standard sizes.",
  },
  {
    title: "Lighting Design",
    image: "/images/apartment-lighting-design-palm-jumeirah.webp",
    altText: "Sculptural pendant and layered architectural lighting in a luxury Palm Jumeirah apartment",
    imageTitle: "Luxury Apartment Lighting Design Palm Jumeirah",
    desc: "Lighting is very significant when designing apartments in Palm Jumeirah since the amount of natural light available in the apartment is less compared to that in a villa. Proper lighting design will go a long way in defining the mood in the apartment during both the daytime and nighttime.",
  },
  {
    title: (
      <a href="https://casakraftinteriors.ae/customized-curtains-blinds-dubai" className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300">
        Curtains & Soft Furnishings
      </a>
    ),
    image: "/images/apartment-curtains-soft-furnishings-palm-jumeirah copy.webp",
    altText: "Floor-to-ceiling curtains and luxury soft furnishings in a Palm Jumeirah apartment",
    imageTitle: "Apartment Curtains and Soft Furnishings Palm Jumeirah",
    desc: "Apartment curtains and soft furnishings: drapery, blinds, cushions, and upholstery get planned as part of the same design as the joinery and furniture, not sourced separately afterward. See our dedicated curtains and blinds service for the full range.",
  },
];

const ApartmentId = () => {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <section className="bg-[#111111] text-[#CFCFCF] px-4 sm:px-8 md:px-14 lg:px-20 pt-10 md:pt-16 pb-0 font-play mt-[0.5in] mb-0 overflow-x-hidden">
      <div className="mx-auto flex flex-col gap-[0.5in] max-w-7xl w-full">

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
<div className="space-y-6">
  <div className="text-center max-w-3xl mx-auto space-y-3">
    <h2 className="font-play text-3xl md:text-4xl text-white font-normal tracking-wide">
      Luxury Living Starts with Apartment Interior Design in Palm Jumeirah
    </h2>
  </div>

  <div className="space-y-6">
    {/* Top Text Paragraph */}
    <p className="text-xs sm:text-sm leading-relaxed text-[#CFCFCF]">
      A Luxury{" "}
      <a
        href="https://casakraftinteriors.ae/palm-jumeirah-apartment"
        className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
      >
        Apartment Design in Palm Jumeirah
      </a>{" "}
      is not only about creating an aesthetically pleasing environment but
      one that reflects your lifestyle by optimising the space, sunlight,
      storage, and vistas of the apartment itself. At Casa Kraft
      Interiors, we undertake apartment interior design projects in Palm
      Jumeirah that take into consideration the individual needs of each
      property and include interior design plans, joinery, furniture,
      materials and lighting. Our 8+ years of experience and over 200
      residential projects completed put us in a position to offer luxury
      interior design solutions for apartments.
    </p>

    {/* Equal Height Section: Key Facts Box & Images Grid */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
      {/* Left Key Facts Table/Box */}
      <div className="lg:col-span-6 bg-[#181818]/95 border border-[#2E2E2E] p-6 rounded-sm shadow-xl flex flex-col justify-between">
        <div>
          <h3 className="font-play text-lg text-white mb-4 font-normal border-b border-[#2E2E2E] pb-2">
            Key Facts
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 text-xs text-[#CFCFCF]">
            {[
              {
                bold: "8+ Years of Residential Design Experience",
                text: "— Luxury apartment and villa interiors across Dubai.",
              },
              {
                bold: (
                  <a
                    href="https://casakraftinteriors.ae/gallery"
                    className="text-white font-medium hover:underline"
                  >
                    200+ Residential Projects Completed
                  </a>
                ),
                text: "— Experience across apartments, villas, penthouses and other high-end residences.",
              },
              {
                bold: "In-House Joinery & Bespoke Furniture",
                text: "— Custom wardrobes, kitchens, TV units and built-in storage produced to suit each property.",
              },
              {
                bold: "Design & Fit-Out Under One Roof",
                text: "— From space planning and 3D design to materials, joinery, execution and handover.",
              },
              {
                bold: "Dubai Approval & NOC Coordination",
                text: "— Experience coordinating requirements with Dubai Municipality, Dubai Civil Defence, Trakhees and DDA.",
              },
              {
                bold: "Dubai Showroom",
                text: "— Visit the Casa Kraft showroom at The Curve Building on Sheikh Zayed Road to review materials and finishes.",
              },
            ].map((fact, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-[#743e38]">✓</span>
                <span>
                  {typeof fact.bold === "string" ? (
                    <b className="text-white font-medium">{fact.bold}</b>
                  ) : (
                    fact.bold
                  )}{" "}
                  {fact.text}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-4 pt-3 border-t border-[#2E2E2E] text-xs text-[#CFCFCF]">
          <b className="text-white font-medium">Book a free consultation</b>{" "}
          to start your{" "}
          <a
            href="https://casakraftinteriors.ae/apartment-interior-design-dubai"
            className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
          >
            apartment interior design
          </a>{" "}
          project; no commitment required.
        </p>
      </div>

      {/* Right Side Bento Grid (Matched Exactly to Key Facts Height) */}
      <div className="lg:col-span-6 grid grid-cols-12 gap-4 h-full min-h-[320px]">
        <div className="col-span-7 relative h-full rounded-sm overflow-hidden border border-[#2E2E2E]">
          <Image
            src="/images/contemporary-majlis-apartment-design-palm-jumeirah.webp"
            alt="Contemporary majlis-inspired seating area in a luxury Palm Jumeirah apartment"
            title="Contemporary Majlis Apartment Design Palm Jumeirah"
            fill
            className="object-cover"
          />
        </div>

        <div className="col-span-5 grid grid-rows-2 gap-4 h-full">
          <div className="relative h-full rounded-sm overflow-hidden border border-[#2E2E2E]">
            <Image
              src="/images/gp-1.png"
              alt="gp-1"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative h-full rounded-sm overflow-hidden border border-[#2E2E2E]">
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

    {/* Bottom Button Section */}
    <div className="pt-2">
      <a
        href="/contact-us"
        className="inline-block bg-[#743e38] text-white text-xs uppercase tracking-widest px-8 py-3.5 font-medium rounded-xs hover:bg-[#4e2825] transition-colors duration-300 shadow-lg"
      >
        Contact Us
      </a>
    </div>
  </div>
</div>

        {/* 3. SERVICES SLIDER SECTION */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="font-play text-2xl sm:text-3xl md:text-4xl text-white font-normal">
              Complete {" "}
              <a 
                href="https://casakraftinteriors.ae/modern-apartment-interior-design" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
             Apartment Interior Design
              </a>
              {" "} Solutions in Palm Jumeirah
            </h2>
            <p className="text-xs sm:text-sm text-[#CFCFCF]/80">
              Casa Kraft's apartment interior design team in Palm Jumeirah manages the project as one coordinated service rather than splitting design, joinery, and execution between multiple vendors. Every service below is available as part of a turnkey apartment interior design package or on its own.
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
        Apartment Interior Design Pricing
      </h3>
      <p className="text-xs sm:text-sm text-white leading-relaxed">
        Apartment interior design cost in Palm Jumeirah depends on the apartment's size, style of design, material choices, and how much fit-out work is included alongside the design. Casa Kraft provides a tailored apartment interior design quote after an initial site inspection rather than a fixed price list. For an apartment renovation cost breakdown specifically, see our dedicated apartment renovation cost page.
      </p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      <div className="lg:col-span-8 flex flex-col h-full overflow-hidden">
        <div className="overflow-x-auto border border-[#2E2E2E] rounded-sm w-full h-full flex flex-col justify-between">
          <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[500px] h-full">
            <thead>
              <tr className="bg-[#111111] text-white font-play border-b border-[#2E2E2E]">
                <th className="p-3.5 border-r border-[#2E2E2E]">Cost Factor</th>
                <th className="p-3.5 border-r border-[#2E2E2E]">Tends Toward Lower Cost</th>
                <th className="p-3.5">Tends Toward Higher Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2E2E2E] text-[#CFCFCF]">
              <tr className="hover:bg-[#222222]/50 transition-colors">
                <td className="p-3.5 font-medium text-white border-r border-[#2E2E2E]">
                  Scope
                </td>
                <td className="p-3.5 border-r border-[#2E2E2E]">
                  Design-only, no structural work
                </td>
                <td className="p-3.5">
                  Full fit-out with structural/MEP changes
                </td>
              </tr>
              <tr className="hover:bg-[#222222]/50 transition-colors">
                <td className="p-3.5 font-medium text-white border-r border-[#2E2E2E]">
                  Finish level
                </td>
                <td className="p-3.5 border-r border-[#2E2E2E]">
                  Standard materials and fixtures
                </td>
                <td className="p-3.5">
                  Premium or bespoke materials and fixtures
                </td>
              </tr>
              <tr className="hover:bg-[#222222]/50 transition-colors">
                <td className="p-3.5 font-medium text-white border-r border-[#2E2E2E]">
                  Joinery volume
                </td>
                <td className="p-3.5 border-r border-[#2E2E2E]">
                  Minimal built-in storage
                </td>
                <td className="p-3.5">
                  Extensive custom joinery throughout
                </td>
              </tr>
              <tr className="hover:bg-[#222222]/50 transition-colors">
                <td className="p-3.5 font-medium text-white border-r border-[#2E2E2E]">
                  Unit size
                </td>
                <td className="p-3.5 border-r border-[#2E2E2E]">
                  Studio or 1-bedroom
                </td>
                <td className="p-3.5">
                  3+ bedroom apartment
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="lg:col-span-4 relative h-full min-h-[320px] rounded-sm overflow-hidden border border-[#2E2E2E] w-full">
        <Image
          src="/images/acacia-1.png"
          alt="acacia-1"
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

export default ApartmentId;