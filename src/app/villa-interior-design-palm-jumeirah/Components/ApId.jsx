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
    title: "Space planning",
    image: "/images/palm-jumeirah-villa-living-room-design.webp",
    altText: "Open-plan Palm Jumeirah villa living room connecting indoor and outdoor spaces",
    imageTitle: "Palm Jumeirah Villa Living Room Design",
    desc: "In every project, the first step is to outline how the majlis, family living spaces, bedrooms, and service rooms will be interlinked. This forms the base upon which the remaining part of the design process will follow.",
  },
  {
    title: "Living Room Design",
    image: "/images/damac-9.png",
    altText: "damac-9",
    desc: "As for the Palm Jumeirah villa living room design, we generally open up the ground floor to the view of the sea, thus creating a connection between the living room, dining room, and kitchen. The large glass doors may even lead to the terrace and pool area in order to capitalize on the seaside nature of the villa.",
  },
  {
    title: "Majlis Design",
    image: "/images/luxury-villa-majlis-design-palm-jumeirah.webp",
    altText: "Luxury villa majlis design in Palm Jumeirah with bespoke seating",
    imageTitle: "Palm Jumeirah Villa Majlis Design",
    desc: "As far as villa majlis design in Palm Jumeirah is concerned, we provide a special formal sitting zone with richer fabrics, chosen furniture, and a softer lighting arrangement compared to family rooms.",
  },
  
  {
    title: "Kitchen Design",
    image: "/images/palm-jumeirah-villa-kitchen-design.webp",
    altText: "Luxury Palm Jumeirah villa kitchen with marble island and bespoke cabinetry",
    imageTitle: "Palm Jumeirah Villa Kitchen Design",
    desc: (
      <> We aim to create a <a 
          href="https://casakraftinteriors.ae/kitchen-interior-design-in-dubai" 
          className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
        >villa kitchen design
        </a> that combines practicality with elegance and has a marble/quartz countertop and direct access to the outdoor dining area. 
      </>
    ),
  },

  {
    title: "Master Bedrooms",
    image: "/images/palm-jumeirah-villa-master-bedroom.webp",
    altText: "Luxury master bedroom interior design in a Palm Jumeirah villa",
    imageTitle: "Palm Jumeirah Villa Master Bedroom",
    desc: (
      <> Our Palm Jumeirah villa <a 
          href="https://casakraftinteriors.ae/bedroom-interior-design-trends" 
          className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
        >master bedroom designs
        </a> are centered around the development of a private retreat by connecting the bedroom, walk-in wardrobe, and bathroom into one single room. Whenever possible, we position the bedroom to provide the best views of the sea, with all other bedrooms following the same design concept. 
      </>
    ),
  },

  {
    title: "Walk-in wardrobe design",
    image: "/images/bespoke-walk-in-wardrobe-palm-jumeirah.webp",
    altText: "Bespoke walk-in wardrobe designed for a Palm Jumeirah villa",
    imageTitle: "Bespoke Walk-In Wardrobe Design",
    desc: "Built as bespoke joinery, fitted to the villa's actual wall and ceiling dimensions rather than a standard modular system.",
  },
  {
    title: "Home theatre design",
    image: "/images/luxury-home-theatre-design-palm-jumeirah.webp",
    altText: "Luxury home theatre design in Palm Jumeirah villa",
    imageTitle: "Palm Jumeirah Villa Home Theatre",
    desc: "Wiring, seating and lighting are planned together from the concept stage, not retrofitted after fit-out.",
  },
  {
    title: "Villa lighting design",
    image: "/images/smart-home-lighting-villa-palm-jumeirah.webp",
    altText: "Smart lighting and integrated home automation in a Palm Jumeirah villa",
    imageTitle: "Palm Jumeirah Smart Home Lighting",
    desc: " Ambient, task, and accent lighting are layered differently for each zone, with lighting increasingly integrated into the same smart home system as cooling and security.",
  },

  {
    title: "Smart home integration",
    image: "/images/vl-7.png",
    altText: "vl-7",
    desc: "  Lighting, cooling, and security run through a single app-based system rather than separate controls for each.",
  },
  {
    title: "Outdoor and terrace design",
    image: "/images/palm-jumeirah-villa-outdoor-terrace-design.webp",
    altText: "Palm Jumeirah villa terrace design with pool and waterfront views",
    imageTitle: "Palm Jumeirah Villa Outdoor Living",
    desc: " The pool deck and garden are treated as an extension of the interior. Indoor-outdoor living design is one of the most consistent requests on Palm projects.",
  },
  {
    title: "3D design for Palm Jumeirah interiors",
    image: "/images/palm-jumeirah-villa-3d-interior-design.webp",
    altText: "3D villa interior design visualization for Palm Jumeirah",
    imageTitle: "Palm Jumeirah Villa 3D Design",
    desc: " Every zone is rendered against the villa's actual dimensions before material orders go in. Clients review and approve the concept in 3D before the quotation stage.",
  },
  {
    title: "Turnkey fit-out and renovation",
    image: "/images/vl-10.png",
    altText: "vl-10",
    desc: " Where a project needs more than a design refresh, this covers structural changes, MEP work, and full execution under the same in-house team. Nakheel NOC and Trakhees approvals are handled as part of the process.",
  },
];

const VillaId = () => {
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
               Bespoke Villa Interior Design in Palm Jumeirah, Designed for Luxury Living
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs sm:text-sm leading-relaxed text-white">
              Casa Kraft Interiors is an interior design company located in Dubai that has been rendering its services for more than 8 years, with the successful completion of more than 200 residential projects. The {" "}
              <a 
                href="https://casakraftinteriors.ae/villa-interior-design-dubai" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
              villa interior design
              </a>
              {" "} in Palm Jumeirah includes not only planning but also obtaining necessary approvals from Nakheel NOC and Trakhees to make sure that your Signature villa or Frond villa project gets constructed without any disconnects among the designer, contractor, and approvals. Whether refreshing a first-generation Palm villa or fitting out a new build in Canal Cove, our in-house team handles design, materials, and execution as a single, accountable process.
              </p>

              {/* Key Facts List */}
              <div className="bg-[#181818]/95 border border-[#2E2E2E] p-6 rounded-sm shadow-xl">
                <h3 className="font-play text-lg text-white mb-4 font-normal border-b border-[#2E2E2E] pb-2">
                  Key Facts
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 text-xs text-[#CFCFCF]">
                  {[
                    
                    { bold: "8+ Years", text: "designing and fitting out homes across Dubai" },
                    { bold: "200+ residential projects", text: " completed to date" },
                    { bold: "100+ in-house specialists", text: " across design, joinery, and project management" },
                    { bold: "Nakheel NOC and Trakhees approvals", text: "handled in-house" },
                    { bold: "Villa interior design services", text: "cover every Palm Jumeirah address type: Signature Villas, Garden Homes, Frond Villas, and Canal Cove" },
                    { bold: "One team, one contract", text: "from concept through handover" },
                   
                    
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
                  src="/images/vl-4.png"
                  alt="vl-4"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="col-span-5 grid grid-rows-2 gap-4 h-full">
                <div className="relative h-full rounded-sm overflow-hidden border border-[#2E2E2E]">
                  <Image
                  src="/images/damac-4.png"
                  alt="damac-4"
                  fill
                  className="object-cover"
                />
                </div>
                <div className="relative h-full rounded-sm overflow-hidden border border-[#2E2E2E]">
                  <Image
                    src="/images/damac-6.png"
                    alt="damac-6"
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
              Complete Villa Interior Design Services in Palm Jumeirah
            </h2>
            <p className="text-xs sm:text-sm text-[#CFCFCF]/80">
              Our villa interior design services in Palm Jumeirah cover every stage of a project, from conception to final delivery. {" "}
              <a 
                href="https://casakraftinteriors.ae/about-us" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
              Casa Kraft Interiors
              </a>
              {" "} takes care of it all to make it easy for you.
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
        Cost of Villa Interior Design in Palm Jumeirah
      </h3>
      <p className="text-xs sm:text-sm text-white leading-relaxed">
        {" "}
              <a 
                href="https://casakraftinteriors.ae/villa-interior-design-cost-palm-jumeirah" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
             Palm Jumeirah villa interior design costs              </a>
              {" "} vary according to the villa's size, scope of design, materials used, custom joinery work, furniture and degree of completion required. Based on market trends, some examples of budget costs are as follows:
      </p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      <div className="lg:col-span-8 flex flex-col justify-between space-y-4 w-full overflow-hidden">
        <div className="overflow-x-auto border border-[#2E2E2E] rounded-sm w-full">
          <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[500px]">
            <thead>
              <tr className="bg-[#111111] text-white font-play border-b border-[#2E2E2E]">
                <th className="p-3.5 border-r border-[#2E2E2E]">Project Level</th>
                <th className="p-3.5 border-r border-[#2E2E2E]">Estimated Cost (AED)</th>
                <th className="p-3.5">Typical Scope</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2E2E2E] text-[#CFCFCF]">
              <tr className="hover:bg-[#222222]/50 transition-colors">
                <td className="p-3.5 font-medium text-white border-r border-[#2E2E2E]">
                  Villa Interior Refresh
                </td>
                <td className="p-3.5 font-mono text-white whitespace-nowrap border-r border-[#2E2E2E]">
                  80,000–250,000
                </td>
                <td className="p-3.5">
                  Finishes, lighting, furniture, styling and selected joinery
                </td>
              </tr>
              <tr className="hover:bg-[#222222]/50 transition-colors">
                <td className="p-3.5 font-medium text-white border-r border-[#2E2E2E]">
                  Mid-Range Villa Interior Design
                </td>
                <td className="p-3.5 font-mono text-white whitespace-nowrap border-r border-[#2E2E2E]">
                  250,000–600,000
                </td>
                <td className="p-3.5">
                  Full interior design, custom joinery, furniture, lighting and finishes
                </td>
              </tr>
              <tr className="hover:bg-[#222222]/50 transition-colors">
                <td className="p-3.5 font-medium text-white border-r border-[#2E2E2E]">
                  Luxury Turnkey Villa Interior Design
                </td>
                <td className="p-3.5 font-mono text-white whitespace-nowrap border-r border-[#2E2E2E]">
                  600,000–2,000,000
                </td>
                <td className="p-3.5">
                  Complete design, premium materials, bespoke joinery, furniture and fit-out
                </td>
              </tr>
              <tr className="hover:bg-[#222222]/50 transition-colors">
                <td className="p-3.5 font-medium text-white border-r border-[#2E2E2E]">
                  Ultra-Luxury Villa Interior Design
                </td>
                <td className="p-3.5 font-mono text-white whitespace-nowrap border-r border-[#2E2E2E]">
                  2,000,000+
                </td>
                <td className="p-3.5">
                  Fully bespoke interiors, high-end materials, custom furniture and extensive fit-out
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        
      </div>

      <div className="lg:col-span-4 relative min-h-[320px] rounded-sm overflow-hidden border border-[#2E2E2E] w-full">
        <Image
          src="/images/luxury-villa-interior-palm-jumeirah-cost.webp"
          alt="Luxury Palm Jumeirah villa interior design with premium finishes"
          title="Palm Jumeirah Villa Interior Design Cost"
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

export default VillaId;