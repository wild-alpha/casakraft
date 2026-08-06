'use client';

import Link from 'next/link';
import React from 'react';

const stats = [
  { value: "8+", label: "Trusted Years" },
  { value: "100+", label: "In-House Designers" },
  { value: "200+", label: "Residential Projects" },
  { value: "50+", label: "Commercial Fit-Outs" },
];

const services = [
  {
    title: "→ Living Room Interior Design",
    desc: "The interior designs of living rooms involve creating a well-balanced interior by planning their layout, natural light flow, and use of materials consistent throughout the house. Casa Kraft designs layouts for seating, walls, and ceilings according to the individual floor plan of each villa and not based on templates. Contemporary, modern, or classic interior design direction can be chosen based on the client's brief.",
  },
  {
  title: "→ Bedroom Design",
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
     title: "→ Majlis Interior Design",
    desc: "The interior design of a majlis is created in such a way that it becomes an elegant reception area where you receive your family and guests, usually with Arabic/classic style and custom seating and guest entrance, which is usually asked for by most people in Dubai.",
  },
  {
    title: "→ Kitchen Interior Design",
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
    title: "→ Dining Room, Outdoor Living & Home Theatre Design",
    desc: "We provide the design of dining rooms that are made for both family life and parties. Our outdoor and terrace design is an extension of interior style to gardens, terraces, and lounges around the swimming pool, while the home theatre design of our villa offers optimal layout, finishes that have good acoustics, lighting, and comfortable seating for entertainment.",
  },
  {
    title: "→ Guest Rooms & Kids’ Rooms Design",
    desc: "Our interior design of the guest rooms creates cozy spaces with a luxurious hotel-like look. If you have a growing family, then we can provide modern interior design of the kids' rooms in Dubai with the use of safe materials, flexible layout, storage solutions, a study area, and fun design.",
  },
  {
    title: "→ Bathroom interior design",
    desc: "The bathroom interiors of our villas are a creation of luxurious spa-like spaces with high-quality tiles, vanity, sanitary fixtures, storage space, and waterproofing. Every bathroom design is coordinated with adjacent spaces of the house.",
  },
  {
    title: "→ Swimming Pool Interior Design",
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
    title: "→ Custom Furniture, Joinery & Lighting Design",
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
    title: "→ 3D Rendering, Visualization & Villa Space Planning",
    desc: "Before beginning implementation, we offer you our detailed 3D rendering, visualization, and space planning for your villa. Through this process, you can see each room before starting the building work and make sure every aspect is approved by you.",
  },
  
];

const PenthouseId = () => {
  return (
    <section className="bg-[#111111] text-[#CFCFCF] px-4 sm:px-10 md:px-16 lg:px-20 py-16 font-play">
      <div className="mx-auto flex flex-col gap-16 max-w-7xl">

        {/* TRUST BAR */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((item, i) => (
            <div
              key={i}
              className="text-center border border-[#4e2825] bg-[#181818]/95 backdrop-blur-lg py-6 px-4 rounded-sm shadow-xl transition-all duration-300 hover:border-[#743e38]"
            >
              <p className="font-play text-3xl md:text-4xl font-normal text-white tracking-wide">
                {item.value}
              </p>
              <p className="text-[10px] text-[#CFCFCF]/80 mt-2 uppercase tracking-[0.2em] font-normal">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* MAIN HEADING & INTRO */}
        <div className="space-y-8 max-w-4xl mx-auto text-left">
          <h2 className="font-play text-[32px] sm:text-[38px] md:text-[44px] font-normal text-white text-center leading-[1.15] tracking-[-0.02em]">
            Villa Interior Design in Dubai
          </h2>

          <div className="text-sm sm:text-[16px] leading-[1.6] text-white/90 space-y-4 font-normal text-center">
            <p>
             Planning a luxurious villa in Dubai? Our expert villa interior design in Dubai service can assist you in creating an elegant and functional living space by making sure that your lifestyle is captured in those designs, along with maximum comfort and aesthetics. <a 
                href="https://casakraftinteriors.ae/" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
                Casa Kraft Interior Design & Renovation
              </a> is a Dubai-based interior design and renovation company offering bespoke villa interior design and comprehensive services such as space planning, joinery, furniture and accessories, lighting, and interior fit-out. With 8+ years of experience and completion of 200+ residential projects, we provide luxurious villa interiors in unparalleled perfection.
            </p>
          </div>

          {/* KEY FACTS SECTION */}
          <div className="bg-[#181818]/95 backdrop-blur-lg border border-[#4e2825] p-6 md:p-10 rounded-sm shadow-xl mt-12">
            <h3 className="font-play text-xl md:text-2xl text-white mb-6 font-normal border-b border-[#4e2825] pb-4 tracking-wide">
              Key Facts
            </h3>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5 text-xs md:text-sm text-[#CFCFCF] font-normal">
              {[
                { bold: "8+ Years", text: "of designing luxury villas across Dubai" },
                { bold: "200+ residential projects", text: "completed across Dubai" },
                { bold: "100+ in-house designers,", text: " engineers, and craftsmen" },
             { bold: "Dedicated project", text: " manager from consultation to turnkey handover" },
             { bold: "Showroom located at The Curve Building", text: "Showroom G11, Sheikh Zayed Service Road, Dubai" },
             { bold: "Complete interior design", text: "fit-out, and custom joinery under one company In-house approvals for Dubai Municipality, Dubai Civil Defence, Trakhees, DDA, Nakheel, and Emaar" },
              ].map((fact, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-[#743e38] font-semibold mt-0.5">✓</span>
                  <span>
                    <b className="text-white font-medium">{fact.bold}</b> {fact.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* SERVICES SECTION */}
        <div className="space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="font-play text-2xl md:text-[36px] font-normal text-white tracking-[-0.01em]">
              Villa Interior Design Services in Dubai
            </h2>
            <p className="text-xs sm:text-sm leading-[1.6] text-[#CFCFCF]/90 font-normal">
              Luxury Dubai villa interior design is the whole procedure of designing the modern villa interior. From the stage of conception all the way to final delivery, Casa Kraft Interior Design & Renovation will take care of it all in order to make it easy for you.
            </p>
          </div>

          {/* SERVICES GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((item, i) => (
              <div
                key={i}
                className="bg-[#181818]/95 backdrop-blur-lg border border-[#4e2825] p-7 rounded-sm transition-all duration-300 hover:border-[#743e38] shadow-lg"
              >
                <h3 className="font-play text-white font-normal mb-3 text-base sm:text-lg tracking-wide">
                  {item.title}
                </h3>
                <div className="text-[#CFCFCF] text-xs sm:text-sm leading-[1.65] font-normal space-y-2">
                  {typeof item.desc === 'string' ? <p>{item.desc}</p> : item.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default PenthouseId;