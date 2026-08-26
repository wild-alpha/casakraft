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
  { value: "100+", label: "In-House Joinery" },
  { value: "200+", label: "Residential Projects" },
  { value: "50+", label: "Commercial Fit-Outs" },
];

const services = [
  {
    title: "Concept & Brand Development",
    image: "/images/restaurant-concept-brand-interior-design-dubai.webp",
    altText: "Restaurant concept interior with custom architectural details and coordinated luxury finishes",
    imageTitle: "Restaurant Concept and Brand Interior Design Dubai",
    desc: "Cuisine, target diner, and brand identity all shape the concept before a single material gets specified. A seafood restaurant on Palm West Beach and a Golden Mile café start from different questions entirely.",
  },
  {
    title: "Space Planning & Dining Layout Design",
    image: "/images/restaurant-space-planning-dining-layout-dubai.webp",
    altText: "Well-planned luxury restaurant dining layout with comfortable table spacing and clear circulation",
    imageTitle: "Restaurant Space Planning and Dining Layout Dubai",
    desc: "Table count, circulation, and back-of-house access all get mapped together in a floor plan that maximizes covers without cramming tables so close that neighbouring conversations become part of the ambiance.",
  },
  {
    title: "3D Visualization & Concept Design",
    image: "/images/luxury-restaurant-interior-design-palm-jumeirah.webp",
    altText: "Luxury restaurant interior design in Palm Jumeirah with contemporary finishes and waterfront views",
    imageTitle: "Luxury Restaurant Interior Design Palm Jumeirah",
    desc: "Full 3D walkthroughs of the dining room, bar, and reception happen before construction starts, so the concept gets approved on screen rather than discovered on site.",
  },
  {
  title: (
    <Link 
      href="https://casakraftinteriors.ae/custom-furniture-joinery-dubai" 
      className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
    >
      Custom Joinery & Bespoke Furniture
    </Link>
  ),
  image: "/images/custom-restaurant-joinery-bespoke-furniture-dubai.webp",
  altText: "Custom restaurant joinery with bespoke bar, wine display and banquette seating in Dubai",
  imageTitle: "Custom Restaurant Joinery and Bespoke Furniture Dubai",
  desc: "Bar counters, banquette seating, wine displays, reception desks, booth seating, feature walls, and storage units all come out of Casa Kraft's own workshop, built to the unit's exact dimensions instead of pulled from a standard restaurant-supply catalogue. That matters more on Palm Jumeirah than it does elsewhere. Golden Mile and Galleria units rarely come in standard shapes, so furniture built to the room outperforms furniture bought to fit a generic floor plan. It's also faster: in-house joinery is one fewer external vendor and delivery timeline for the project to depend on.",
},
  {
    title: "Kitchen & Back-of-House Coordination",
    image: "/images/commercial-restaurant-kitchen-back-of-house-dubai.webp",
    altText: "Professional commercial restaurant kitchen coordinated with the dining area in Dubai",
    imageTitle: "Commercial Restaurant Kitchen and Back-of-House Design Dubai",
    desc: (
      <> Back-of-house <a 
          href="https://casakraftinteriors.ae/kitchen-interior-design-in-dubai" 
          className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
        >kitchen design
        </a> gets planned alongside the dining room, not bolted on after extraction, drainage, and equipment layout coordinated with the same team handling the front-of-house fit-out. 
      </>
    ),
  },
  {
    title: "Lighting & Ambiance Design",
    image: "/images/luxury-restaurant-lighting-ambiance-design-dubai.webp",
    altText: "Luxury Dubai restaurant with layered architectural lighting and warm evening ambiance",
    imageTitle: "Luxury Restaurant Lighting and Ambiance Design Dubai",
    desc: "Layered lighting shapes how a space feels at lunch versus dinner service. A room lit for daytime café trade and one lit for evening dining rarely use the same fixtures the same way.",
  },
  {
    title: "MEP & Authority Approvals",
    image: "/images/fine-dining-restaurant-interior-palm-jumeirah.webp",
    altText: "Luxury fine dining restaurant interior in Palm Jumeirah with custom furniture and waterfront views",
    imageTitle: "Luxury Restaurant Interior Design Palm Jumeirah",
    desc: "Dubai Civil Defence sign-off on kitchen extraction and fire safety, Nakheel approval where the unit requires it is handled in-house, so the operator isn't left chasing it down separately.",
  },
];

const ResturantId = () => {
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
              Restaurant Interior Design In Palm Jumeirah
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs sm:text-sm leading-relaxed text-[#CFCFCF]/90">
               A restaurant competes with the view before a single dish gets served. {" "}
              <a 
                href="https://casakraftinteriors.ae/interior-design-palm-jumeirah" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
               Restaurant Interior Design In Palm Jumeirah
              </a>
              {" "} has to account for the island’s views and surroundings from day one. The mixed retail-residential character of Golden Mile, open-air dining at Palm West Beach, and adjacent areas all have to complement a five-star lobby right next door. {" "}
              <a 
                href="https://casakraftinteriors.ae/" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
               Casa Kraft Interiors
              </a>
              {" "} takes care of the entire construction process under one contract: from conception to custom joinery and MEP coordination to authority approvals.
              </p>

              {/* Key Facts List */}
              <div className="bg-[#181818]/95 border border-[#2E2E2E] p-6 rounded-sm shadow-xl">
                <h3 className="font-play text-lg text-white mb-4 font-normal border-b border-[#2E2E2E] pb-2">
                  Key Facts
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 text-xs text-[#CFCFCF]">
                  {[
                    
                    { bold: "8+ Years", text: "Interior design and fit-out experience across Dubai" },
                    { bold: "50+ Commercial Fit-Outs", text: " Completed alongside 200+ residential projects" },
                    { 
  bold: (
    <Link 
      href="https://casakraftinteriors.ae/custom-furniture-joinery-dubai" 
      className="font-semibold text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
    >
      In-House Joinery
    </Link>
  ), 
  text: " Design, 3D visualization and bespoke furniture under one team" 
},
                    { bold: "Dubai Showroom", text: " The Curve Building, Sheikh Zayed Road" },
                    { bold: "Authority Coordination", text: "Nakheel, Dubai Civil Defence and other approvals handled in-house where applicable" },
                    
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
                  src="/images/restaurant interior design.png"
                  alt="restaurant interior design"
                  title="restaurant interior design"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="col-span-5 grid grid-rows-2 gap-4 h-full">
                <div className="relative h-full rounded-sm overflow-hidden border border-[#2E2E2E]">
                  <Image
                  src="/images/bespoke-restaurant-joinery-detail-dubai.webp"
                  alt="Close-up of bespoke walnut restaurant joinery with brass detailing and integrated lighting"
                  title="Bespoke Restaurant Joinery Detail Dubai"
                  fill
                  className="object-cover"
                />
                </div>
                <div className="relative h-full rounded-sm overflow-hidden border border-[#2E2E2E]">
                  <Image
                    src="/images/sculptural-restaurant-ceiling-design-dubai.webp"
                    alt="Close-up of sculptural restaurant ceiling panels with integrated architectural lighting"
                    title="Sculptural Restaurant Ceiling Design Dubai"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 3. SERVICES SLIDER SECTION */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="font-play text-2xl sm:text-3xl md:text-4xl text-white font-normal">
              Our Complete Restaurant Interior Design Solutions
            </h2>
            <p className="text-xs sm:text-sm text-[#CFCFCF]/80">
              Restaurant interior design company Palm Jumeirah clients work with one team for the whole build, not separate vendors for reception, joinery, and lighting. Services typically include:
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
                Cost of Restaurant Interior Design in Palm Jumeirah
              </h3>
              <p className="text-xs sm:text-sm text-[#CFCFCF]/90 leading-relaxed">
                Cost depends primarily on the kitchen scope; a café with minimal back-of-house equipment costs meaningfully less than a full commercial kitchen build, plus material quality, joinery volume, and the extent of MEP work required for extraction and drainage.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-8 flex flex-col justify-between space-y-4 w-full overflow-hidden">
                <div className="overflow-x-auto border border-[#2E2E2E] rounded-sm w-full">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[500px]">
                    <thead>
                      <tr className="bg-[#111111] text-white font-play border-b border-[#2E2E2E]">
                        <th className="p-3.5 border-r border-[#2E2E2E]">Interior Design Level</th>
                        <th className="p-3.5 border-r border-[#2E2E2E]">Typical Scope</th>
                        <th className="p-3.5">Estimated Cost (AED/sq ft)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#2E2E2E] text-[#CFCFCF]">
                      <tr className="hover:bg-[#222222]/50 transition-colors">
                        <td className="p-3.5 font-medium text-white border-r border-[#2E2E2E]">
                          Café/light refurbishment
                        </td>
                        <td className="p-3.5 border-r border-[#2E2E2E]">
                          Flooring, lighting, minimal kitchen equipment
                        </td>
                        <td className="p-3.5 font-mono text-white whitespace-nowrap">
                          300 – 600
                        </td>
                      </tr>
                      <tr className="hover:bg-[#222222]/50 transition-colors">
                        <td className="p-3.5 font-medium text-white border-r border-[#2E2E2E]">
                          Standard restaurant interior design
                        </td>
                        <td className="p-3.5 border-r border-[#2E2E2E]">
                          Full dining room, bar, standard commercial kitchen
                        </td>
                        <td className="p-3.5 font-mono text-white whitespace-nowrap">
                          600 – 1,100
                        </td>
                      </tr>
                      <tr className="hover:bg-[#222222]/50 transition-colors">
                        <td className="p-3.5 font-medium text-white border-r border-[#2E2E2E]">
                          Premium/turnkey interior design
                        </td>
                        <td className="p-3.5 border-r border-[#2E2E2E]">
                          Full joinery, branded finishes, extensive kitchen and MEP
                        </td>
                        <td className="p-3.5 font-mono text-white whitespace-nowrap">
                          1,100 – 2,000+
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className="text-xs sm:text-sm text-[#CFCFCF]/90 leading-relaxed">
                  These figures are a general Dubai commercial fit-out market range, not a Casa Kraft rate card. Restaurant costs vary more than office fit-outs specifically because kitchen equipment and extraction requirements differ so much project to project. {" "}
                  
                    Book a consultation
                
                  for a figure specific to your concept.
                </p>
              </div>

              <div className="lg:col-span-4 relative min-h-[320px] rounded-sm overflow-hidden border border-[#2E2E2E] w-full">
                <Image
                  src="/images/luxury-marble-bar-detail-dubai-restaurant.webp"
                  alt="Close-up of luxury marble bar detailing with brass trim and integrated lighting"
                  title="Luxury Marble Bar Detail Dubai Restaurant"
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

export default ResturantId;