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
    title: "Living & Entertainment Areas",
    image: "/images/luxury-penthouse-living-entertainment-area-dubai.webp",
    altText: "Luxury penthouse living and entertainment area Dubai",
    imageTitle: "Luxury Penthouse Living and Entertainment Area Dubai",
    desc: "This open-plan living area is designed for entertaining. Casa Kraft designs furnishings, lighting, and sightlines according to how they will be used – whether that's for a party of twelve people, a romantic evening in, or both in the same space.",
  },

  {
    title: (
      <Link href="/kitchen-interior-design-in-dubai" className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300">
        Kitchens
      </Link>
    ),
    image: "/images/luxury-penthouse-kitchen-interior-atlantis-the-royal.webp",
    altText: "Luxury penthouse kitchen interior in Atlantis The Royal Residences",
    imageTitle: "Luxury Penthouse Kitchen in Atlantis The Royal Residences",
    desc: "Kitchen interior design concentrates on upgrading materials by introducing stone or engineered-stone worktops, appliance panelling, and proper lighting in task, ambient and accent zones, as well as rearranging the kitchen where possible. First, the Casa Kraft team checks its feasibility with the building management.",
  },

  {
    title: (
      <Link href="/bedroom-interior-design-trends" className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300">
        Bedroom &amp; Bathrooms
      </Link>
    ),
    image: "/images/luxury-penthouse-master-bedroom-dubai.webp",
    altText: "Luxury penthouse master bedroom interior design Dubai",
    imageTitle: "Luxury Penthouse Master Bedroom Dubai",
    desc: "Primary suites are designed around storage, headboard joinery, and layered lighting, scaled to the larger room sizes typical of a penthouse layout. Bathrooms focus on stone selection, vanity joinery, and fixture upgrades built to hold up to daily use.",
  },

  {
    title: "Terraces & Pool Decks",
    image: "/images/penthouse-terrace-pool-deck-design-dubai.webp",
    altText: "Luxury penthouse terrace and pool deck design Dubai",
    imageTitle: "Luxury Penthouse Terrace and Pool Deck Dubai",
    desc: "Outdoor space gets the same design attention as the interior: weather-resistant furniture, planting, and shade structures selected at the 3D design stage, not bolted on after the interior is finished. For units with a private pool, deck materials and drainage are confirmed with building management before anything is ordered.",
  },

  {
    title: "Staircases & Multi-Level Circulation",
    image: "/images/luxury-penthouse-sculptural-staircase-dubai.webp",
    altText: "Sculptural staircase design in a luxury Dubai penthouse",
    imageTitle: "Sculptural Staircase Design for Luxury Penthouse",
    desc: "On duplex and triplex designs, the staircase is one of the earliest aspects that has to be designed, rather than one of the latest. The choice of materials, the staircase rails, and the light that ties the two storeys together must meet safety guidelines, while the location of the furniture must also be considered for each level.",
  },

  {
    title: "Custom Joinery & Furniture",
    image: "/images/bespoke-custom-joinery-penthouse-dubai.png",
    altText: "Bespoke custom joinery in a luxury Dubai penthouse",
    imageTitle: "Bespoke Custom Joinery for Luxury Penthouse",
    desc: "Each wardrobe, each set of stairs, TV unit, and custom-made furniture is designed, fabricated, and installed by the in-house joinery team at Casa Kraft and not by an external workshop, which ensures uniformity in finish and timeline management.",
  },

  {
    title: "Smart Home & Automation Integration",
    image: "/images/smart-home-automation-luxury-penthouse-dubai.png",
    altText: "Smart home automation integrated into a luxury Dubai penthouse",
    imageTitle: "Smart Home Automation in Luxury Penthouse Dubai",
    desc: "A premium penthouse interior design in Atlantis The Royal Residences is incomplete without automation. Casa Kraft integrates smart home systems from the design stage: lighting scenes controlled from a single panel or your phone, and disappearing audiovisual systems that blend into the architecture until called into service. For every smart home penthouse project, Casa Kraft selects automation partners whose technology has been tested.",
  },

  {
    title: "Luxury Lighting Design",
    image: "/images/luxury-penthouse-lighting-design-dubai.webp",
    altText: "Luxury penthouse lighting design in Dubai",
    imageTitle: "Luxury Penthouse Lighting Design Dubai",
    desc: "Lighting determines how a penthouse feels at every hour of the day. Ambient light sets the overall mood. Task light supports daily function without visual intrusion. Feature lighting creates the architectural drama that signals a truly designed space. For penthouse lighting design in Atlantis The Royal Residences, Dubai, we pay close attention to the relationship between interior lighting and the exterior skyline.",
  },
];

const pricingTiers = [
  {
    model: "Design-only",
    rate: "AED 75 – 400",
    includes: "Concept, space planning, 3D visualization, specification (fabrication/installation billed separately)",
  },
  {
    model: "Turnkey / full fit-out",
    rate: "AED 600 – 1,000+",
    includes: "Design, custom joinery, fabrication, installation, project management under one contract",
  },
  {
    model: "Luxury / ultra-luxury tier",
    rate: "AED 1,000 – 2,000+",
    includes: "Imported stone and materials, fully bespoke furniture and joinery, multi-level staircase work, full smart-home integration",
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
      Penthouse Interior Design in Atlantis The Royal Residences: Where Luxury Meets Design
    </h2>
  </div>

  <div className="space-y-6">
    {/* Top Text Paragraph */}
    <p className="text-xs sm:text-sm leading-relaxed text-[#CFCFCF]">
      Casa Kraft's penthouse interior design in Atlantis The Royal Residences revolves
      around the principles of how multi-level homes operate, not simply an enlarged plan
      of a traditional{" "}
      <Link
        href="/apartment-interior-design-atlantis-the-royal-residences"
        className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
      >
        apartment interior design
      </Link>{" "}
      scheme. The design of a one-level penthouse, as well as a duplex or triplex,
      undergoes the same internal process, which includes space planning, joinery, and
      installation, all executed by the same team from start to finish. Casa Kraft
      Interiors is a Dubai-based interior design and fit-out firm and handles all aspects
      of bespoke penthouse interior designs in premium areas of the city under one roof.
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
                bold: "Service",
                text: "— Interior design and fit-out for luxury penthouses in Atlantis The Royal Residences.",
              },
              {
                bold: "Types of penthouses",
                text: "— Single-level, duplex, triplex, Sky Courts, and Garden Suites.",
              },
              {
                bold: "Services",
                text: "— Space planning, 3D design, joinery, furniture, lighting, kitchen, bathroom, terrace, pool deck, and staircase design.",
              },
              {
                bold: "Technologies",
                text: "— Integration of smart-home and automation systems.",
              },
              {
                bold: "Materials",
                text: "— Natural stone, oak, walnut, brass, bronze, fine fabrics, and outdoor materials.",
              },
              {
                bold: "Trends",
                text: "— Warm minimalism, statement staircases, indoor-outdoor living spaces, and invisible technology.",
              },
              {
                bold: "Price & time frame",
                text: "— Pricing guidelines and an average 18–20 week project timeline.",
              },
              {
                bold: "Experience",
                text: "— Over 8 years of experience, over 200 residential projects, and an in-house design and joinery team.",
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
          to start your penthouse interior design in Atlantis The Royal Residences; the
          initial consultation and site visit are free, and you can leave at
          that point without any obligation.
        </p>
      </div>

      {/* Right Side Bento Grid (Matched Exactly to Key Facts Height) */}
      <div className="lg:col-span-6 grid grid-cols-12 gap-4 h-full min-h-[320px]">
        <div className="col-span-7 relative h-full rounded-sm overflow-hidden border border-[#2E2E2E]">
          <Image
            src="/images/luxury-multi-level-penthouse-interior-dubai.webp"
            alt="Multi-level luxury penthouse interior design in Dubai"
            title="Luxury Multi-Level Penthouse Interior Dubai"
            fill
            sizes="(max-width: 1024px) 100vw, 66vw"
            className="object-cover"
          />
        </div>

        <div className="col-span-5 grid grid-rows-2 gap-4 h-full">
          <div className="relative h-full rounded-sm overflow-hidden border border-[#2E2E2E]">
            <Image
              src="/images/penthouse-terrace-pool-deck-design-dubai.webp"
              alt="Luxury penthouse terrace and pool deck design Dubai"
              title="Luxury Penthouse Terrace and Pool Deck Dubai"
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover"
            />
          </div>
          <div className="relative h-full rounded-sm overflow-hidden border border-[#2E2E2E]">
            <Image
              src="/images/luxury-penthouse-marble-bathroom-dubai.webp"
              alt="Luxury marble penthouse bathroom interior Dubai"
              title="Luxury Penthouse Marble Bathroom Dubai"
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
              Get a Modern Penthouse Interior Design Solution by Casa Kraft
            </h2>
            <p className="text-xs sm:text-sm text-[#CFCFCF]/80">
              Every part of the residence is designed by the same in-house team, from the entertaining floor down to the terrace and the staircase that connects them.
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
        Penthouse Interior Design Cost & How It Compares to Apartment Interior Design
      </h3>

      {/* TODO: link "villa cost guide" below to the live villa cost page URL */}
      <p className="text-xs sm:text-sm text-white leading-relaxed">
        Casa Kraft's complete luxury penthouse interior design service is priced by
        scope rather than one flat rate; floor count, terrace work, and material tier
        all move the number. As a starting benchmark, using the same pricing model
        published on Casa Kraft's villa cost guide:
      </p>
    </div>

    {/* Table + Image */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

      {/* ================= PRICING TABLE ================= */}
      <div className="lg:col-span-8 flex flex-col">

        <div className="overflow-x-auto border border-[#2E2E2E] rounded-sm w-full">

          <table className="w-full text-left border-collapse text-[11px] sm:text-xs">

            {/* Table Header */}
            <thead>
              <tr className="bg-[#111111] text-white font-play border-b border-[#2E2E2E]">

                <th className="px-3 py-2 border-r border-[#2E2E2E]">
                  Pricing Model
                </th>

                <th className="px-3 py-2 border-r border-[#2E2E2E] whitespace-nowrap">
                  AED per sq ft
                </th>

                <th className="px-3 py-2">
                  What&apos;s Typically Included
                </th>

              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-[#2E2E2E] text-[#CFCFCF]">

              {pricingTiers.map((row, index) => (
                <tr
                  key={index}
                  className="hover:bg-[#222222]/50 transition-colors"
                >

                  <td className="px-3 py-2 font-medium text-white border-r border-[#2E2E2E]">
                    {row.model}
                  </td>

                  <td className="px-3 py-2 border-r border-[#2E2E2E] whitespace-nowrap">
                    {row.rate}
                  </td>

                  <td className="px-3 py-2">
                    {row.includes}
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

        {/* Cost Disclaimer */}
        <p className="mt-3 text-[11px] sm:text-xs text-[#CFCFCF]/70 leading-relaxed italic">
          Indicative rates only. Final pricing depends on floor count, terrace and
          pool-deck scope, materials, joinery, furniture, and building requirements.
          An itemized quote follows the site visit.
        </p>

      </div>

      {/* ================= RIGHT SIDE IMAGE ================= */}
      <div className="lg:col-span-4 relative min-h-[350px] lg:min-h-0 h-full rounded-sm overflow-hidden border border-[#2E2E2E] w-full">

        <Image
          src="/images/penthouse-interior-design-process-dubai.webp"
          alt="Penthouse interior design planning process in Dubai"
          title="Penthouse Interior Design and Planning Process Dubai"
          fill
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="object-cover"
        />

        {/* Project Counter */}
        <div className="absolute bottom-0 right-0 bg-[#743e38] text-white p-3 text-center min-w-[120px] shadow-lg">

          <p className="text-base font-bold">
            200+
          </p>

          <p className="text-[10px] uppercase tracking-wider">
            Projects Done
          </p>

        </div>

      </div>

    </div>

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