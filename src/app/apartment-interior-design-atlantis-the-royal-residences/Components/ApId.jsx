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
    title: "Living & Dining Spaces",
    image: "/images/atlantis-the-royal-apartment-living-room-design.webp",
    altText: "Contemporary living room design in Atlantis The Royal Residences",
    imageTitle: "Atlantis The Royal Residences Apartment Living Room Design",
    desc: "Open-plan living and dining areas in the building always come with a standard finish from the developer, one colour scheme and one arrangement of furniture used throughout the floor. Atlantis The Royal Residences Apartment Living Room Design by Casa Kraft incorporates a more elegant design that is practical for the space.",
  },

  {
    title: (
      <Link href="/kitchen-interior-design-in-dubai" className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300">
        Kitchens
      </Link>
    ),
    image: "/images/atlantis-the-royal-apartment-kitchen-interior-design.webp",
    altText: "Luxury kitchen interior design in Atlantis The Royal Residences, Dubai",
    imageTitle: "Luxury Kitchen Interior Design in Atlantis The Royal Residences",
    desc: "The kitchen interior design of Atlantis The Royal Residences apartment involves the modernization of countertops, appliances, lights and spatial planning. Casa Kraft ensures that plumbing is feasible and management approval is secured for quotations to be provided.",
  },

  {
    title: (
      <Link href="/bedroom-interior-design-trends" className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300">
        Bedroom &amp; Bathroom Design
      </Link>
    ),
    image: "/images/atlantis-the-royal-apartment-bedroom-dressing-area.webp",
    altText: "Bespoke bedroom and dressing area in Atlantis The Royal Residences",
    imageTitle: "Bespoke Bedroom and Dressing Design",
    desc: "Primary suites are designed around storage, headboard joinery, and layered lighting. Bathrooms focus on stone selection, vanity joinery, and fixture upgrades built to hold up to daily use.",
  },

  {
    title: "Lighting Design",
    image: "/images/atlantis-the-royal-apartment-lighting-design.webp",
    altText: "Layered lighting design in an Atlantis The Royal Residences apartment",
    imageTitle: "Layered Lighting Design for Atlantis The Royal Residences Apartments",
    desc: "In the case of an apartment, the lighting will be functional for Atlantis The Royal Residences Apartment because natural lighting is lower in apartments than in villas. The type of lighting that a room gets helps determine the mood during daytime and nighttime, which is among the first concerns in the mind of Casa Kraft's designers.",
  },

  {
    title: (
      <Link href="/customized-curtains-blinds-dubai" className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300">
        Curtains &amp; Soft Furnishings
      </Link>
    ),
    image: "/images/atlantis-the-royal-apartment-soft-furnishings.webp",
    altText: "Luxury curtains and soft furnishings in Atlantis The Royal Residences",
    imageTitle: "Luxury Curtains and Soft Furnishings",
    desc: "Apartment curtains and soft furnishings: drapery, blinds, cushions, and upholstery are planned as part of the same design as the joinery and furniture, not sourced separately afterward. See our dedicated curtains and blinds service for the full range.",
  },

  {
    title: "Custom Joinery & Bespoke Furniture",
    image: "/images/atlantis-the-royal-apartment-custom-joinery.webp",
    altText: "Custom walnut joinery in an Atlantis The Royal Residences apartment",
    imageTitle: "Custom Joinery for Atlantis The Royal Residences Apartments",
    desc: "Wardrobes, TV units, kitchen cabinetry and bespoke furniture are designed, built and installed by Casa Kraft's own in-house joinery team rather than a third-party workshop, which keeps finish quality and delivery timelines under one roof.",
  },
];

const costFactors = [
  {
    factor: "Apartment Size",
    covers: "Total floor area in scope",
    cost: "AED 300–800+ / sq. ft.",
  },
  {
    factor: "Number of Rooms",
    covers: "Single room vs. full multi-bedroom apartment",
    cost: "AED 50,000–150,000+ per major room",
  },
  {
    factor: "Custom Joinery",
    covers: "Wardrobes, kitchens, TV units, feature walls, and custom furniture",
    cost: "AED 2,500–8,000+ per linear metre",
  },
  {
    factor: "Material Selection",
    covers: "Marble, porcelain, wood, metal, and imported finishes",
    cost: "AED 100–500+ / sq. ft. for selected finishes",
  },
  {
    factor: "Kitchen & Bathroom Work",
    covers: "Renovation, fixtures, finishes, and possible layout changes",
    cost: "AED 50,000–200,000+ per space",
  },
  {
    factor: "Furniture",
    covers: "Custom, designer, and ready-made furniture",
    cost: "AED 50,000–250,000+",
  },
  {
    factor: "Imported Materials",
    covers: "European and international materials and products",
    cost: "+10–30% depending on specification",
  },
  {
    factor: "Lighting",
    covers: "Decorative, architectural, and integrated lighting",
    cost: "AED 20,000–80,000+",
  },
  {
    factor: "Smart-Home Requirements",
    covers: "Lighting, climate, shading, audio, and automation",
    cost: "AED 30,000–150,000+",
  },
  {
    factor: "Design Complexity & Project Scope",
    covers: "Refresh vs. complete custom fit-out",
    cost: "AED 250,000–1,000,000+ total project",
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
      Apartment Design in Atlantis The Royal Residences
    </h2>
  </div>

  <div className="space-y-6">
    {/* Top Text Paragraph */}
    <p className="text-xs sm:text-sm leading-relaxed text-[#CFCFCF]">
      At Casa Kraft Interiors, our{" "}
      <Link
        href="/apartment-interior-design-dubai"
        className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
      >
        apartment interior design
      </Link>{" "}
      in Atlantis The Royal Residences is tailored to the client's needs and preferences
      rather than sticking to a conventional layout. Whether you need a living
      room redesign or a full interior design for a multi-bedroom apartment,
      every project follows a carefully managed in-house process. From 3D design
      planning to custom joinery and handover, we handle everything with the
      utmost precision.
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
                bold: "8+ Years of Experience",
                text: "— Designing, renovating, and fitting out homes across Dubai, with experience working with Atlantis The Royal Residences's approval and building-management processes specifically.",
              },
              {
                bold: (
                  <Link
                    href="/gallery"
                    className="text-white font-medium hover:underline"
                  >
                    200+ Completed Residential Projects
                  </Link>
                ),
                text: "— A portfolio spanning villas, apartments, and penthouses across Dubai's premium communities.",
              },
              {
                bold: "In-House Design Team",
                text: "— Concept, 3D visualization, and material selection are handled by Casa Kraft's own designers, never outsourced.",
              },
              {
                bold: "In-House Joinery Team",
                text: "— Custom wardrobes, kitchens, and furniture are built and installed by the same company that designed them, which keeps finish quality and delivery timelines under one roof.",
              },
              {
                bold: "Turnkey Project Management",
                text: "— One team, one point of contact, from first consultation through final styling.",
              },
              {
                bold: "Building-Approval & NOC Management",
                text: "— Casa Kraft prepares and submits the NOC application on your behalf, so you don't have to manage the approval process separately.",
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
          to start your apartment interior design in Atlantis The Royal Residences; the
          initial consultation and site visit are free, with no commitment
          required.
        </p>
      </div>

      {/* Right Side Bento Grid (Matched Exactly to Key Facts Height) */}
      <div className="lg:col-span-6 grid grid-cols-12 gap-4 h-full min-h-[320px]">
        <div className="col-span-7 relative h-full rounded-sm overflow-hidden border border-[#2E2E2E]">
          <Image
            src="/images/atlantis-the-royal-apartment-living-dining-interior.webp"
            alt="Open-plan living and dining interior in Atlantis The Royal Residences"
            title="Open-Plan Living and Dining in Atlantis The Royal Residences"
            fill
            sizes="(max-width: 1024px) 100vw, 66vw"
            className="object-cover"
          />
        </div>

        <div className="col-span-5 grid grid-rows-2 gap-4 h-full">
          <div className="relative h-full rounded-sm overflow-hidden border border-[#2E2E2E]">
            <Image
              src="/images/atlantis-the-royal-apartment-master-bedroom-design.webp"
              alt="Luxury master bedroom interior in Atlantis The Royal Residences, Dubai"
              title="Luxury Master Bedroom Design in Atlantis The Royal Residences"
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover"
            />
          </div>
          <div className="relative h-full rounded-sm overflow-hidden border border-[#2E2E2E]">
            <Image
              src="/images/atlantis-the-royal-apartment-bathroom-design.webp"
              alt="Luxury bathroom design in Atlantis The Royal Residences, Dubai"
              title="Luxury Bathroom Interior Design in Atlantis The Royal Residences"
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </div>

    {/* Bottom Button Section */}
    <div className="pt-2">
      <Link
        href="/contact-us"
        className="inline-block bg-[#743e38] text-white text-xs uppercase tracking-widest px-8 py-3.5 font-medium rounded-xs hover:bg-[#4e2825] transition-colors duration-300 shadow-lg"
      >
        Contact Us
      </Link>
    </div>
  </div>
</div>

        {/* 3. SERVICES SLIDER SECTION */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="font-play text-2xl sm:text-3xl md:text-4xl text-white font-normal">
              Luxury Design Solutions for Atlantis The Royal Residences Apartment
            </h2>
            <p className="text-xs sm:text-sm text-[#CFCFCF]/80">
              Casa Kraft offers interior design services for all layouts within the building, including Sky Court apartment interiors, one- to five-bedroom layouts, and duplex apartment interiors in Atlantis The Royal Residences.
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
                      sizes="(max-width: 768px) 100vw, 25vw"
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
                    sizes="(max-width: 1024px) 100vw, 50vw"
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

    {/* Section Heading */}
    <div className="space-y-2">
      <h3 className="font-play text-xl sm:text-2xl text-white font-medium">
        Budget & Cost Factors
      </h3>

      <p className="text-xs sm:text-sm text-white leading-relaxed">
        Casa Kraft doesn't publish a flat rate for apartment interior design
        at this address because costs vary depending on the project scope.
        An itemized quote is provided after the site visit.
      </p>
    </div>

    {/* Table + Image */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

      {/* ================= COST TABLE ================= */}
      <div className="lg:col-span-8 flex flex-col">

        <div className="overflow-x-auto border border-[#2E2E2E] rounded-sm w-full">

          <table className="w-full text-left border-collapse text-[11px] sm:text-xs">

            {/* Table Header */}
            <thead>
              <tr className="bg-[#111111] text-white font-play border-b border-[#2E2E2E]">

                <th className="px-3 py-2 border-r border-[#2E2E2E]">
                  Cost Factor
                </th>

                <th className="px-3 py-2 border-r border-[#2E2E2E]">
                  What It Covers
                </th>

                <th className="px-3 py-2 whitespace-nowrap">
                  Approx. Cost
                </th>

              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-[#2E2E2E] text-[#CFCFCF]">

              {costFactors.map((row, index) => (
                <tr
                  key={index}
                  className="hover:bg-[#222222]/50 transition-colors"
                >

                  <td className="px-3 py-2 font-medium text-white border-r border-[#2E2E2E]">
                    {row.factor}
                  </td>

                  <td className="px-3 py-2 border-r border-[#2E2E2E]">
                    {row.covers}
                  </td>

                  <td className="px-3 py-2 whitespace-nowrap">
                    {row.cost}
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

        {/* Cost Disclaimer */}
        <p className="mt-3 text-[11px] sm:text-xs text-[#CFCFCF]/70 leading-relaxed italic">
          Indicative costs only. Final pricing depends on the apartment size,
          scope, materials, joinery, furniture, and building requirements.
        </p>

      </div>

      {/* ================= RIGHT SIDE IMAGE ================= */}
      <div className="lg:col-span-4 relative min-h-[350px] lg:min-h-0 h-full rounded-sm overflow-hidden border border-[#2E2E2E] w-full">

        <Image
          src="/images/atlantis-the-royal-apartment-interior-design-completed.webp"
          alt="Completed luxury apartment interior in Atlantis The Royal Residences, Dubai"
          title="Completed Atlantis The Royal Residences Apartment Interior"
          fill
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="object-cover"
        />

        {/* Project Counter */}
        <div className="absolute bottom-0 right-0 bg-[#743e38] text-white p-3 text-center min-w-[120px] shadow-lg">

          <p className="text-base font-bold">
            200+
          </p>

          <p className="text-[9px] uppercase tracking-wider">
            Projects Done
          </p>

        </div>

      </div>

    </div>

    {/* ================= CTA ================= */}
    <div className="pt-2">
      <Link
        href="/contact-us"
        className="inline-block bg-[#743e38] text-white text-xs uppercase tracking-widest px-8 py-3 font-medium rounded-xs hover:bg-[#4e2825] transition-colors duration-300"
      >
        Contact Now
      </Link>
    </div>

  </div>
</div>

      </div>
    </section>
  );
};

export default ApartmentId;