'use client';

import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';

// Swiper Component اور Styles (Pagination اور Navigation دونوں کو ہٹا دیا گیا ہے)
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
    title: "Space Planning & Layout Design",
    image: "/images/space-planning-layout-design-penthouse-dubai.jpeg",
    alt: "Open plan penthouse living room layout design with Burj Khalifa view by Casa Kraft",
    desc: "The open plan penthouse interior design begins with how the living, dining and entertainment spaces are connected in an extra-large floor plan. At Casa Kraft, we first plan the visual connection to the Burj Khalifa view, the Marina skyline or the coastline before arranging the furniture to ensure that the movement is seamless without breaking up the sense of scale.",
  },
  {
    title: "Maximizing Natural Light and Views",
    image: "/images/maximizing-natural-light-views-penthouse-dubai.jpeg",
    alt: "Penthouse bedroom with natural light maximization and Marina skyline view",
    desc: "To fully enjoy views of the marina, coastline or skyline from your Dubai penthouse, position furniture away from windows. Solar motorized shades allow regulating light levels and protecting you from glare but preserving views. White flooring, reflective finishes of ceilings, mirrors and glossy joinery finishes make daylight spread throughout your interiors, creating a bright and airy atmosphere. Casa Kraft analyzes your daylight, glare and views on every site visit.",
  },
  {
    title: "Custom Joinery & Bespoke Furniture",
    image: "/images/custom-joinery-bespoke-furniture-penthouse-dubai.jpeg",
    alt: "Bespoke custom wood joinery and entertainment unit for luxury penthouse interior",
    desc: "Custom joinery for penthouses requires more attention compared to an ordinary flat since ready-made furniture cannot fit double height or oddly shaped spaces. Wardrobes, bar sections, entertainment sections, and kitchen joinery are tailored according to the size of the unit with high-quality finishes, which is also what makes a bespoke penthouse interior in Palm Jumeirah, Dubai, look intentional rather than simply furnished.",
  },
  {
    title: "Kitchen & Bathroom Design",
    image: "/images/luxury-kitchen-bathroom-design-penthouse-dubai.jpeg",
    alt: "Luxury penthouse kitchen design featuring large Italian marble island by Casa Kraft",
    desc: "Kitchen and bathroom design of a penthouse in Palm Jumeirah usually trend towards larger islands, stone or engineered marble tops, and spa style master bathroom design finished in luxurious style. Selection of materials is usually done in parallel with the joinery scheme and not after it.",
  },
  {
    title: "Living Space & Bedroom Design",
    image: "/images/living-space-master-bedroom-design-palm-jumeirah.jpeg",
    alt: "Luxury master penthouse bedroom design with sea views in Palm Jumeirah Dubai",
    desc: "Design of the penthouse living room and master bedroom in Palm Jumeirah are typically the two rooms that require more time from clients when designing as both have to consider view lines and natural lighting rather than working against them. Designing of furniture sizing, lighting levels, and window treatments is done based on particular glazing and ceiling height.",
  },
  {
    title: "Terrace & Outdoor Living Design",
    image: "/images/terrace-outdoor-living-design-penthouse-dubai.jpeg",
    alt: "Luxury penthouse outdoor terrace design with weather-resistant materials in Palm Jumeirah",
    desc: "Penthouse terrace designs must withstand heat, wind, and UV radiation while maintaining a sense of continuity with the interiors. Casa Kraft spacifies weather resistant materials, shade systems, and plants that share the same materials as the rooms behind the glazing.",
  },
  {
    title: "Smart Home & Automation Integration",
    image: "/images/smart-home-automation-integration-penthouse.jpeg",
    alt: "Smart home automation touch panel integrated into luxury penthouse interior joinery",
    desc: "Smart home penthouse projects in Dubai now typically include lighting scenarios, climate zones, audio, and security systems should now be included in the early stages of design rather than after construction begins, because integrating these systems into the finished joinery work is expensive and often visually messy.",
  },
  {
    title: "3D Visualization & Concept Design",
    image: "/images/3d-visualization-concept-design-penthouse.jpeg",
    alt: "Photorealistic 3D visualization render for penthouse interior design by Casa Kraft",
    desc: "3D visualization for the penthouse interior designs in Palm Jumeirah is done before placing any order on every Casa Kraft project so that the client can see the layout, finish, and lighting of the penthouse in advance, instead of using only the mood board.",
  },
  {
    title: "Full Fit-Out & Renovation & Approvals",
    image: "/images/full-fit-out-renovation-approvals-penthouse-dubai.jpeg",
    alt: "Turnkey penthouse interior fit-out and renovation completed in Palm Jumeirah Dubai",
    desc: "Penthouse fit-out in Dubai covers both new-build turnkey design-and-build work and penthouse renovation for owners updating an older unit. Casa Kraft is responsible for carrying out the fit-outs along with the approval for the penthouse fit-out from Dubai Municipality, developer NOC, and Civil Defense.",
  },
];

const PenthouseId = () => {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <section className="bg-[#111111] text-[#CFCFCF] px-4 sm:px-8 md:px-14 lg:px-20 py-16 font-play space-y-20">
      <div className="mx-auto flex flex-col gap-20 max-w-7xl">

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
              Transform Your Space with Expert Penthouse Interior Design in Palm Jumeirah
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs sm:text-sm leading-relaxed text-[#CFCFCF]/90">
                Luxury penthouse spaces need careful consideration of planning, material selection, and execution in order to make them elegant living spaces. Penthouse interior design in Palm Jumeirah will cost approximately from AED 400 to AED 900 per square foot depending on the finish grade, and the entire process normally takes around 10 to 20 weeks from start to completion of the entire process. {" "}
        <a 
          href="https://casakraftinteriors.ae/" 
          className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
        >
          Casa Kraft Interior Design & Renovation
        </a>
        {", "} is a Dubai-based interior design and fit-out firm and handles all aspects of bespoke penthouse interior designs in premium areas of the city under one roof.
              </p>

              {/* Key Facts List */}
              <div className="bg-[#181818]/95 border border-[#2E2E2E] p-6 rounded-sm shadow-xl">
                <h3 className="font-play text-lg text-white mb-4 font-normal border-b border-[#2E2E2E] pb-2">
                  Key Facts
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 text-xs text-[#CFCFCF]">
                  {[
                    { bold: "8+ Years", text: "designing luxury residential interiors in Dubai" },
                    { bold: (
    <a 
      href="https://casakraftinteriors.ae/gallery" 
      className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
    >
      200+ residential projects
    </a>
  ), 
  text: "completed, including villa, apartment, and penthouse interior design" 
},
                    { bold: "Showroom at The Curve Building,", text: "Sheikh Zayed Road, Dubai" },
                    { bold: "In-house approvals for Dubai Municipality,", text: " Dubai Civil Defence, Trakhees, and DDA" },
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
      src="/images/luxury-penthouse-interior-design-palm-jumeirah-dubaii.jpeg"
      alt="Luxury penthouse interior design in Palm Jumeirah Dubai featuring double-height ceiling and panoramic skyline views by Casa Kraft"
      fill
      className="object-cover"
    />
  </div>

  <div className="col-span-5 grid grid-rows-2 gap-4 h-full">
    <div className="relative h-full rounded-sm overflow-hidden border border-[#2E2E2E]">
      <Image
        src="/images/casa-kraft-showroom-material-selection-dubai.jpeg"
        alt="Interior design material samples and 3D penthouse plans at Casa Kraft showroom Sheikh Zayed Road Dubai"
        fill
        className="object-cover"
      />
    </div>
    <div className="relative h-full rounded-sm overflow-hidden border border-[#2E2E2E]">
      <Image
        src="/images/luxury-penthouse-terrace-design-palm-jumeirah.jpeg"
        alt="Bespoke luxury penthouse terrace design with biophilic elements in Palm Jumeirah Dubai by Casa Kraft"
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
              Palm Jumeirah Penthouse Interior Design Services We Offer
            </h2>
            <p className="text-xs sm:text-sm text-[#CFCFCF]/80">
              Penthouse interior design services in Palm Jumeirah usually span several disciplines at once as part of a turnkey interior fit-out, rather than a single narrow scope. Casa KraftW`1	's work on penthouse briefs typically includes:
            </p>
          </div>

          {/* Swiper Slider without Arrows and Dots */}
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
            className="custom-swiper-theme !items-stretch"
          >
            {services.map((item, i) => (
              <SwiperSlide key={i} className="!h-auto flex">
                <div
                  onClick={() => setSelectedService(item)}
                  className="bg-[#181818]/90 border border-[#2E2E2E] rounded-sm overflow-hidden flex flex-col w-full h-full hover:border-[#743e38] transition-all duration-300 group shadow-lg cursor-pointer"
                >
                  <div className="relative h-48 w-full shrink-0 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Hover effect overlay */}
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="text-[10px] text-white bg-[#743e38] px-3 py-1 uppercase tracking-widest rounded-xs">
                        View Details
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between text-center bg-[#181818]">
                    <div>
                      <h3 className="font-play text-white font-medium text-base mb-2 group-hover:text-[#743e38] transition-colors">
                        {item.title}
                      </h3>
                      <div className="text-xs text-[#CFCFCF]/70 leading-relaxed line-clamp-3">
                        {typeof item.desc === 'string' ? <p>{item.desc}</p> : item.desc}
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Full Details Modal (When clicked) */}
          {selectedService && (
            <div 
              className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
              onClick={() => setSelectedService(null)}
            >
              <div 
                className="bg-[#181818] border border-[#2E2E2E] max-w-3xl w-full rounded-sm overflow-hidden shadow-2xl relative my-auto"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute top-4 right-4 z-10 bg-black/60 hover:bg-[#743e38] text-white w-8 h-8 rounded-full flex items-center justify-center transition-colors text-sm"
                >
                  ✕
                </button>

                {/* Large Image View */}
                <div className="relative h-64 sm:h-80 md:h-96 w-full bg-black">
                  <Image
                    src={selectedService.image}
                    alt={selectedService.title}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Full Content View */}
                <div className="p-6 sm:p-8 space-y-4 max-h-[40vh] overflow-y-auto">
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

       {/* 4. COST / CALLOUT SECTION */}
<div className="bg-[#181818]/90 border border-[#2E2E2E] p-6 sm:p-8 md:p-12 rounded-sm shadow-xl space-y-8">
  
  {/* PROJECT COST SECTION: TABLE ON LEFT, PICTURE ON RIGHT */}
  <div className="pt-6 space-y-6">
    <div className="space-y-2">
      <h3 className="font-play text-xl sm:text-2xl text-white font-medium">
        Palm Jumeirah Penthouse Interior Design Pricing Guide
      </h3>
      <p className="text-xs sm:text-sm text-[#CFCFCF]/90 leading-relaxed">
        Penthouse interior design cost in Dubai depends on the finish level, the extent of custom joinery, and whether smart home automation is included. Understanding the price per sq ft up front helps set a realistic budget before design work starts. These are indicative Dubai market ranges; get a free, project-specific quote for exact costs. For context, villa renovation in Dubai currently runs AED 150–400 per sq ft; the higher penthouse range reflects larger glazing packages, higher-spec finishes, and more extensive bespoke joinery.
      </p>
    </div>

    {/* GRID CONTAINER FOR TABLE + IMAGE */}
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      
      {/* LEFT SIDE: TABLE & WARNING (8 COLUMNS ON LARGE SCREENS) */}
      <div className="lg:col-span-8 flex flex-col justify-between space-y-4">
        <div className="overflow-x-auto border border-[#2E2E2E] rounded-sm">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#111111] text-white font-play border-b border-[#2E2E2E]">
                <th className="p-3.5 border-r border-[#2E2E2E]">Finish level</th>
                <th className="p-3.5 border-r border-[#2E2E2E]">Approx. cost per sqft (AED)</th>
                <th className="p-3.5 border-r border-[#2E2E2E]">Est. total cost*</th>
                <th className="p-3.5">What it typically includes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2E2E2E] text-[#CFCFCF]">
              <tr className="hover:bg-[#222222]/50 transition-colors">
                <td className="p-3.5 font-medium text-white border-r border-[#2E2E2E]">Refined contemporary</td>
                <td className="p-3.5 font-mono text-white border-r border-[#2E2E2E] whitespace-nowrap">400–550</td>
                <td className="p-3.5 font-mono text-white border-r border-[#2E2E2E] whitespace-nowrap">AED 1.80M – 2.48M</td>
                <td className="p-3.5">Quality materials, custom joinery in key rooms, standard MEP</td>
              </tr>
              <tr className="hover:bg-[#222222]/50 transition-colors">
                <td className="p-3.5 font-medium text-white border-r border-[#2E2E2E]">High-end luxury</td>
                <td className="p-3.5 font-mono text-white border-r border-[#2E2E2E] whitespace-nowrap">550–750</td>
                <td className="p-3.5 font-mono text-white border-r border-[#2E2E2E] whitespace-nowrap">AED 2.48M – 3.38M</td>
                <td className="p-3.5">Premium stone/marble, full bespoke joinery, smart-home integration</td>
              </tr>
              <tr className="hover:bg-[#222222]/50 transition-colors">
                <td className="p-3.5 font-medium text-white border-r border-[#2E2E2E]">Ultra-luxury</td>
                <td className="p-3.5 font-mono text-white border-r border-[#2E2E2E] whitespace-nowrap">750–900+</td>
                <td className="p-3.5 font-mono text-white border-r border-[#2E2E2E] whitespace-nowrap">AED 3.38M – 4.05M+</td>
                <td className="p-3.5">Imported materials, full automation, fully custom furniture</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* WARNING NOTE */}
        <p className="text-xs sm:text-sm text-[#CFCFCF]/90 leading-relaxed">
        currently runs AED 150–400 per sq ft; the higher penthouse range reflects larger glazing packages, higher-spec finishes, and more extensive bespoke joinery.
      </p>
      </div>

      {/* RIGHT SIDE: IMAGE (4 COLUMNS ON LARGE SCREENS) */}
      <div className="lg:col-span-4 relative min-h-[320px] rounded-sm overflow-hidden border border-[#2E2E2E]">
        <Image
          src="/images/palm-jumeirah-penthouse-interior-design-pricing-guide.jpeg"
          alt="Luxury Palm Jumeirah penthouse interior featuring premium marble finishes and bespoke joinery by Casa Kraft"
          fill
          className="object-cover"
        />
        <div className="absolute bottom-0 right-0 bg-[#743e38] text-white p-4 text-center min-w-[130px] shadow-lg">
          <p className="text-lg font-bold">200+</p>
          <p className="text-[10px] uppercase tracking-wider">Projects Done</p>
        </div>
      </div>

    </div>

    {/* BUTTON */}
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

export default PenthouseId;