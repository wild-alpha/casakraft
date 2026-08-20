'use client';

import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';

// Swiper Component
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
    image: "/images/damac-9.png",
    desc: "The interior designs of living rooms involve creating a well-balanced interior by planning their layout, natural light flow, and use of materials consistent throughout the house. Casa Kraft designs layouts for seating, walls, and ceilings according to the individual floor plan of each villa and not based on templates. Contemporary, modern, or classic interior design direction can be chosen based on the client's brief.",
  },
  {
    title: "Bedroom Design",
    image: "/images/damac-2.png",
    desc: (
      <>
        <a 
          href="https://casakraftinteriors.ae/bedroom-interior-design-trends" 
          className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
        >
          Bedroom interior design
        </a>{" "}
        includes making wardrobes and headboards from scratch and providing them with proper lighting. The layout of ensuite bathrooms, walk-in closets, and ensuring consistent materials and finishes used in the bedroom and bathroom is done at once.
      </>
    ),
  },
  {
    title: "Majlis Interior Design",
    image: "/images/mbr-8.png",
    desc: "The interior design of a majlis is created in such a way that it becomes an elegant reception area where you receive your family and guests, usually with Arabic/classic style and custom seating and guest entrance, which is usually asked for by most people in Dubai.",
  },
  {
    title: "Kitchen Interior Design",
    image: "/images/cvd-2.png",
    desc: (
      <>
        <a 
          href="https://casakraftinteriors.ae/kitchen-interior-design-in-dubai" 
          className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
        >
          Interior designs of kitchens
        </a>{" "}
        combine aesthetically pleasing features with utility. Custom cabinetry, spacious islands, premium countertops, and integrated appliances made in our in-house joinery shop give the perfect finish to the kitchens of the villas.
      </>
    ),
  },
  {
    title: "Dining Room, Outdoor Living & Home Theatre Design",
    image: "/images/damac-7.png",
    desc: "We provide the design of dining rooms that are made for both family life and parties. Our outdoor and terrace design is an extension of interior style to gardens, terraces, and lounges around the swimming pool, while the home theatre design of our villa offers optimal layout, finishes that have good acoustics, lighting, and comfortable seating for entertainment.",
  },
  {
    title: "Guest Rooms & Kids’ Rooms Design",
    image: "/images/damac-5.png",
    desc: "Our interior design of the guest rooms creates cozy spaces with a luxurious hotel-like look. If you have a growing family, then we can provide modern interior design of the kids' rooms in Dubai with the use of safe materials, flexible layout, storage solutions, a study area, and fun design.",
  },
  {
    title: "Bathroom interior design",
    image: "/images/damac-8.png",
    desc: "The bathroom interiors of our villas are a creation of luxurious spa-like spaces with high-quality tiles, vanity, sanitary fixtures, storage space, and waterproofing. Every bathroom design is coordinated with adjacent spaces of the house.",
  },
  {
    title: "Swimming Pool Interior Design",
    image: "/images/poolI.jpeg",
    desc: (
      <>
        The swimming pool interior design is all about making poolside living more enjoyable with superior decking, attractive outdoor furniture, shady sitting areas, stylish lighting, and landscaping elements. The outdoor space will match the overall interior design concept of your home, while the structural pool building can be entrusted to our{" "}
        <a 
          href="https://casakraftinteriors.ae/landscape-dubai" 
          className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
        >
          landscaping and swimming pool departments.
        </a>
      </>
    ),
  },
  {
    title: "Custom Furniture, Joinery & Lighting Design",
    image: "/images/customI.jpeg",
    desc: (
      <>
        We have our own craftsmen who design and create{" "}
        <a 
          href="https://casakraftinteriors.ae/custom-furniture-joinery-dubai" 
          className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
        >
          custom furniture pieces
        </a>{" "}
        , joinery, and even cabinets that will fit perfectly in each room according to its size. Added to the professional design of the villa lighting, which involves ambient, task, and accent lighting, everything comes together into a perfect interior design solution.
      </>
    ),
  },
  {
    title: "3D Rendering, Visualization & Villa Space Planning",
    image: "/images/cvd-5.png",
    desc: "Before beginning implementation, we offer you our detailed 3D rendering, visualization, and space planning for your villa. Through this process, you can see each room before starting the building work and make sure every aspect is approved by you.",
  },
];

const VillaId = () => {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <section className="bg-[#111111] text-[#CFCFCF] px-4 sm:px-8 md:px-14 lg:px-20 pt-10 md:pt-16 pb-0 font-play mt-24 mb-0 overflow-x-hidden">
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
              Villa Interior Design in Dubai
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs sm:text-sm leading-relaxed text-[#CFCFCF]/90">
                Planning a luxurious villa in Dubai? Our expert villa interior design in Dubai service can assist you in creating an elegant and functional living space by making sure that your lifestyle is captured in those designs, along with maximum comfort and aesthetics.{" "}
                <a 
                  href="https://casakraftinteriors.ae/" 
                  className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
                >
                  Casa Kraft Interior Design & Renovation
                </a>{" "}
                is a Dubai-based interior design and renovation company offering bespoke villa interior design and comprehensive services such as space planning, joinery, furniture and accessories, lighting, and interior fit-out. With 8+ years of experience and completion of 200+ residential projects, we provide luxurious villa interiors in unparalleled perfection.
              </p>

              {/* Key Facts List */}
              <div className="bg-[#181818]/95 border border-[#2E2E2E] p-4 sm:p-6 rounded-sm shadow-xl">
                <h3 className="font-play text-base sm:text-lg text-white mb-4 font-normal border-b border-[#2E2E2E] pb-2">
                  Key Facts
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 text-xs text-[#CFCFCF]">
                  {[
                    { bold: "8+ Years", text: "of designing luxury villas across Dubai" },
                    { bold: "200+ residential projects", text: "completed across Dubai" },
                    { bold: "100+ in-house designers,", text: "engineers, and craftsmen" },
                    { bold: "Dedicated project", text: " manager from consultation to turnkey handover" },
                    { bold: "Showroom located at The Curve Building", text: "Showroom G11, Sheikh Zayed Service Road, Dubai" },
                    { bold: "Complete interior design,", text: " fit-out, and custom joinery under one company" },
                    { bold: "In-house approvals for Dubai Municipality,", text: " Dubai Civil Defence, Trakhees, DDA, Nakheel, and Emaar" },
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
                  src="/images/damac-6.png"
                  alt="Bespoke master bedroom interior design with warm lighting and walk-in wardrobe in Dubai"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="sm:col-span-5 grid grid-cols-1 sm:grid-rows-2 gap-4 h-auto sm:h-full">
                <div className="relative h-[180px] sm:h-full rounded-sm overflow-hidden border border-[#2E2E2E]">
                  <Image
                    src="/images/damac-3.png"
                    alt="Luxury marble dining table and custom joinery in Dubai villa interior"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-[180px] sm:h-full rounded-sm overflow-hidden border border-[#2E2E2E]">
                  <Image
                    src="/images/damac-4.png"
                    alt="Modern luxury villa living room interior design in Dubai with double height glass windows"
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
              Villa Interior Design Services in Dubai
            </h2>
            <p className="text-xs sm:text-sm text-[#CFCFCF]/80">
              Luxury Dubai villa interior design is the whole procedure of designing the modern villa interior. From the stage of conception all the way to final delivery, Casa Kraft Interior Design & Renovation will take care of it all in order to make it easy for you.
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
                    alt={selectedService.title}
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
        <div className="bg-[#181818]/90 border border-[#2E2E2E] p-4 sm:p-8 md:p-12 rounded-sm shadow-xl space-y-8 mb-0">
          <div className="pt-2 space-y-6">
            <div className="space-y-2">
              <h3 className="font-play text-lg sm:text-2xl text-white font-medium">
                Project Cost
              </h3>
              <p className="text-xs sm:text-sm text-[#CFCFCF]/90 leading-relaxed">
                Villa interior pricing in Dubai varies by villa size, material grade, and how many rooms are included in scope. The table below gives estimated cost ranges to help with initial budgeting — Casa Kraft confirms the exact figure with an itemized quote after the site visit and 3D design stage.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-8 flex flex-col justify-between space-y-4 w-full overflow-hidden">
                <div className="overflow-x-auto border border-[#2E2E2E] rounded-sm w-full">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[500px]">
                    <thead>
                      <tr className="bg-[#111111] text-white font-play border-b border-[#2E2E2E]">
                        <th className="p-3.5 border-r border-[#2E2E2E]">Scope</th>
                        <th className="p-3.5 border-r border-[#2E2E2E]">What's Included</th>
                        <th className="p-3.5">Estimated Cost (AED)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#2E2E2E] text-[#CFCFCF]">
                      <tr className="hover:bg-[#222222]/50 transition-colors">
                        <td className="p-3.5 font-medium text-white border-r border-[#2E2E2E]">Single-Room Refresh</td>
                        <td className="p-3.5 border-r border-[#2E2E2E]">One room (e.g. majlis-only or kitchen-only) — design, materials, furniture</td>
                        <td className="p-3.5 font-mono text-white whitespace-nowrap">25,000 – 60,000</td>
                      </tr>
                      <tr className="hover:bg-[#222222]/50 transition-colors">
                        <td className="p-3.5 font-medium text-white border-r border-[#2E2E2E]">Multi-Room Package</td>
                        <td className="p-3.5 border-r border-[#2E2E2E]">Selected rooms (e.g. living + dining + bedrooms) under one design concept</td>
                        <td className="p-3.5 font-mono text-white whitespace-nowrap">80,000 – 200,000</td>
                      </tr>
                      <tr className="hover:bg-[#222222]/50 transition-colors">
                        <td className="p-3.5 font-medium text-white border-r border-[#2E2E2E]">Full-Villa Turnkey</td>
                        <td className="p-3.5 border-r border-[#2E2E2E]">Every room — living, bedrooms, kitchen, bathrooms, majlis, outdoor, pool styling</td>
                        <td className="p-3.5 font-mono text-white whitespace-nowrap">350,000 – 900,000+</td>
                      </tr>
                      <tr className="hover:bg-[#222222]/50 transition-colors">
                        <td className="p-3.5 font-medium text-white border-r border-[#2E2E2E]">Add-On Services</td>
                        <td className="p-3.5 border-r border-[#2E2E2E]">Custom joinery, lighting design, 3D rendering, approvals handling</td>
                        <td className="p-3.5 font-mono text-white whitespace-nowrap">5,000 – 40,000 per item</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className="text-xs text-[#CFCFCF]/70 italic bg-[#111111] p-3 rounded-xs border border-[#2E2E2E]">
                  ⚠️ These are estimated market ranges for budgeting purposes only. Confirm current rate card figures with Casa Kraft before publishing.
                </p>
              </div>

              <div className="lg:col-span-4 relative min-h-[250px] sm:min-h-[320px] rounded-sm overflow-hidden border border-[#2E2E2E] w-full">
                <Image
                  src="/images/villa-interior-design-cost-dubai.jpeg"
                  alt="Luxury interior design material samples and blueprints for villa project cost estimation in Dubai"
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

export default VillaId;