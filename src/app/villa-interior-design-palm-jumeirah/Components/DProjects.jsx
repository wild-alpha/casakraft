'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
// Swiper modules & React components
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

const TestimonialCarousel = () => {
  const testimonials = [
    {
      quote:
        "Casa Kraft transformed our Palm Jumeirah villa into a beautiful, elegant home. The team understood our style from the beginning, handled the design and execution professionally, and paid attention to every detail. We were especially impressed with the custom joinery and quality of the finishes.",
      author: "Hessa Al Marri, Villa Owner, Palm Jumeirah",
    },
    {
      quote:
        "We wanted our Palm Jumeirah villa to feel luxurious but still comfortable for our family. Casa Kraft delivered exactly that. From the initial design concept to the final installation, the team was professional, responsive, and detail-oriented. The finished interiors exceeded our expectations.",
      author: "Sheikha Al Kaabi, Palm Jumeirah",
    },
  ];

  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const change = (i) => {
    setIdx((i + testimonials.length) % testimonials.length);
  };

  React.useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [paused, testimonials.length]);

  return (
    <div
      className="relative max-w-4xl mx-auto my-[0.5in] px-4 sm:px-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative bg-[#121212] border border-[#2E2E2E] p-5 sm:p-10 rounded-none space-y-6 shadow-2xl">
        <div className="text-center">
          <p className="text-[11px] font-light text-[#4e2825] uppercase tracking-[0.25em] mb-1">
            TESTIMONIALS
          </p>
          <h2 className="text-2xl md:text-3xl font-serif text-white font-normal">
            Our Clients Say
          </h2>
        </div>

        <div
          style={{ minHeight: "120px" }}
          className="text-center flex flex-col justify-center items-center px-2"
        >
          <p className="text-gray-300 text-sm md:text-base leading-relaxed font-light italic">
            “{testimonials[idx].quote}”
          </p>

          <div className="mt-4 text-white font-serif text-sm md:text-base font-normal">
            — {testimonials[idx].author}
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 sm:gap-6">
          <button
            onClick={() => change(idx - 1)}
            className="w-9 h-9 rounded-full border border-[#2E2E2E] text-white flex items-center justify-center text-lg hover:bg-[#2E2E2E] transition shrink-0"
          >
            ‹
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => change(i)}
                className={`rounded-full transition-all ${
                  i === idx
                    ? "w-5 h-1.5 bg-[#2E2E2E]"
                    : "w-1.5 h-1.5 bg-neutral-700"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => change(idx + 1)}
            className="w-9 h-9 rounded-full border border-[#2E2E2E] text-white flex items-center justify-center text-lg hover:bg-[#2E2E2E] transition shrink-0"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
};

const krSteps = [
  { id: '01', title: 'Step 1 – Consultation & Brief ', desc: 'We talk about the layout of your villa, the needs for the lifestyle, and what spaces will be needed.' },
  { id: '02', title: 'Step 2 – Site Visit & Measurement', desc: 'We visit your property and measure your villa to determine the conditions and requirements of your property and any structural or coastal challenges.' },
  { id: '03', title: 'Step 3 – Concept & 3D Design', desc: 'We create a concept for your villa and 3D designs that accurately reflect the dimensions of your villa.' },
  { id: '04', title: 'Step 4 – Material & Furniture Selection', desc: 'We source all the suitable materials, furniture, joinery finishes, and decor for your interior project.' },
  { id: '05', title: 'Step 5 – Quotation', desc: 'We give you an itemized, room-by-room quotation detailing the extent of your project.' },
  { id: '06', title: 'Step 6 – Nakheel NOC & Trakhees Approvals', desc: 'As part of your project, we manage all necessary Nakheel NOC and Trakhees approvals.' },
  { id: '07', title: 'Step 7 – Execution & Fit-Out', desc: 'We install all the custom joinery, flooring, finishes, lighting and furniture in accordance with your design.' },
  { id: '08', title: 'Step 8 – Handover & Final Walkthrough', desc: 'We do the final room-by-room inspection of your villa to hand it over to you.' },
];

const serviceAreas = [
  { title: "Dubai Marina", link: "/interior-design-dubai-marina" },
  { title: "Damac Hills", link: "/interior-design-company-damac-hills" },
  { title: "Business Bay", link: "/interior-design-company-business-bay" },
  { title: "Downtown Dubai", link: "/interior-design-downtown-dubai" },
  { title: "Bluewaters Dubai", link: "/interior-design-bluewaters-dubai" },
  { title: "Dubai Creek Harbour", link: "/interior-design-dubai-creek-harbour" },
];

const faqs = [
  {
    question: "How much does villa interior design cost in Palm Jumeirah?",
    answer:
      "Costs vary by scope and finish level. A budget refresh may range from AED 80,000–250,000, while a full luxury turnkey villa interior design project can reach AED 600,000–2,000,000 or more. These are general market figures, not a fixed quote.",
  },
  {
    question: "Who is the best villa interior design company in Palm Jumeirah?",
    answer:
      "Casa Kraft Interior Design & Renovation is an interior design company based in Dubai with more than 8 years of experience and 200+ completed residential projects. We provide services for Palm Jumeirah projects including villa interior design, villa renovation, joinery, 3D visualization, and turnkey fit-out.",
  },
  {
    question: "How long does villa interior design take in Palm Jumeirah?",
    answer:
      "The villa interior design timeline in Palm Jumeirah depends on villa size, scope, materials, custom joinery, and approvals. A single-room refresh will generally require less time than a complete villa fit-out. Casa Kraft provides a project-specific timeline at the quotation stage.",
  },
  {
    question: "What is included in a villa interior design service in Palm Jumeirah?",
    answer:
      "A full villa interior design service can include space planning, concept development, 3D design, material and furniture sourcing, bespoke joinery, lighting, project management, execution and handover. Structural work may also require Nakheel NOC and Trakhees approval.",
  },
  {
    question: "Do I need Nakheel or Trakhees approval for villa interior design in Palm Jumeirah?",
    answer:
      "It depends on the scope. Cosmetic changes such as furniture, finishes and decorative elements may not require approval, while structural or external modifications can require Nakheel NOC and Trakhees approval before work begins.",
  },
  {
    question: "What is the best interior design style for a Palm Jumeirah villa?",
    answer:
      "There is no single best style. Contemporary luxury, modern Arabic, minimalist, Mediterranean, and resort-inspired interiors can all work well depending on the villa architecture, views, and owner's preferences. Coastal exposure should also be considered when selecting materials and finishes for a Palm Jumeirah villa.With the important keywords bolded. I have kept your wording and structure essentially the same.",
  },
  
];

const DProjects = () => {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="bg-[#111111] text-[#CFCFCF] px-4 sm:px-10 md:px-16 lg:px-20 py-8 font-play overflow-x-hidden">
      {/* SECTION 1: Hero / Main Visual */}
<div className="max-w-7xl mx-auto pb-10 border-b border-[#2E2E2E] my-[0.5in]">
  <div className="grid md:grid-cols-2 gap-8 items-stretch">
    {/* LEFT SIDE: CONTENT */}
    <div className="space-y-4">
      <h2 className="text-2xl md:text-3xl text-white font-normal">
        Emerging Villa Interior Trends Palm Jumeirah
      </h2>
      <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
        Villa interiors on the Palm are moving in a few clear directions this year. The integration of systems makes it easy to manage lighting, cooling, security, and other features from a single smart system. An open floor plan combines living, dining, and kitchen spaces, while enhancing visual and functional linkages with the sea views of Palm Jumeirah. Environmentally friendly interiors feature finishes that emit fewer VOCs, have water-efficient fixtures, and use high-quality materials. A bathtub, frameless shower unit, natural stone, and large-format surfaces can make bathrooms look like a private spa. Using natural stone, wood, plants, and organic materials in modern villa designs. Use of refined materials and natural textures and finishes suitable for {" "}
              <a 
                href="https://casakraftinteriors.ae/interior-design-palm-jumeirah" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
              interiors in Palm Jumeirah
              </a>
              {" "}.
      </p>
    </div>
    
    {/* RIGHT SIDE: MATCHED HEIGHT IMAGE */}
    <div className="relative w-full h-[250px] md:h-full min-h-[250px] border border-[#2E2E2E] overflow-hidden">
      <Image
        src="/images/modern-villa-interior-trends-palm-jumeirah.webp"
        alt="Modern Palm Jumeirah villa interior with natural materials and biophilic design"
        title="Palm Jumeirah Villa Interior Trends"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
    </div>
  </div>
</div>

     {/* 1. SECTION: Concept & Brand Development */}
<div className="max-w-7xl mx-auto my-[0.5in] pb-10 border-b border-[#2E2E2E]">
  <div className="grid md:grid-cols-2 gap-8 items-center">
    
    {/* IMAGE CONTAINER (LEFT SIDE) */}
    <div className="relative h-[250px] sm:h-[320px] w-full border border-[#2E2E2E]">
      <Image
        src="/images/vk-5.png"
        alt="vk-5"
        fill
        className="object-cover"
      />
    </div>

    {/* TEXT CONTAINER (RIGHT SIDE) */}
    <div className="space-y-4">
      <h2 className="text-2xl md:text-3xl text-white font-normal">
        Key Challenges in Palm Jumeirah Villa Interior Design
      </h2>
      <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
        Salt air and moisture demand proper choice of materials, with marine finishes being one of them for the exposed areas. Alterations like wall removal for an open-concept villa, incorporation of swimming pool features, or changes in the façade might necessitate Nakheel NOC and Trakhees approval before undertaking the task. Delivery of materials and scheduling contractors might become more challenging with the need to transport big marble slabs, customized furniture, or large joinery. Multi-level villas demand design consistency in living rooms, majlis, service rooms, bedrooms, and terraces.
      </p>
    </div>

  </div>
</div>
      {/* 2. SECTION: Process */}
      <div className="max-w-7xl mx-auto my-[0.5in] bg-black border border-[#2E2E2E] py-8 px-4">
        {/* Top Banner Image */}
        <div className="relative w-full h-[120px] mb-6 border-b border-[#2E2E2E] overflow-hidden">
          <Image
            src="/images/villa-interior-design-process-palm-jumeirah.webp"
            alt="Palm Jumeirah villa interior design process from concept to handover"
            title="Palm Jumeirah Villa Design Process"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-2 text-center">
            <h2 className="font-play text-lg sm:text-xl md:text-2xl text-white tracking-wide">
              The Process Behind Our Villa Interiors 
            </h2>
          </div>
        </div>

        <div className="text-center text-xs md:text-sm text-[#CFCFCF] max-w-4xl mx-auto mb-8 space-y-3 px-2">
          <p>
             Every villa interior design project follows eight stages:
          </p>
        </div>

        {/* SLIDER WITHOUT BOXES */}
        <div className="relative px-2 sm:px-8">
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={16}
            slidesPerView={1}
            navigation={{
              nextEl: ".swiper-button-next-custom",
              prevEl: ".swiper-button-prev-custom",
            }}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
            }}
            breakpoints={{
              480: { slidesPerView: 2, spaceBetween: 16 },
              640: { slidesPerView: 3, spaceBetween: 20 },
              1024: { slidesPerView: 6, spaceBetween: 16 },
            }}
            className="w-full"
          >
            {krSteps.map((step) => (
              <SwiperSlide key={step.id}>
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full border border-[#2E2E2E] bg-[#181818] flex items-center justify-center text-white mb-3 shadow-md shrink-0">
                    <span className="text-xs font-bold">✓</span>
                  </div>
                  <h3 className="text-white text-xs font-medium mb-1 line-clamp-2 min-h-[32px] flex items-center justify-center">
                    {step.title}
                  </h3>
                  <p className="text-[10px] text-[#CFCFCF]/80 leading-normal line-clamp-3">
                    {step.desc}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

     {/* 3. SECTION: Custom Joinery & Bespoke Furniture */}
<div className="max-w-7xl mx-auto my-[0.5in] pb-10 border-b border-[#2E2E2E]">
  <div className="grid md:grid-cols-2 gap-8 lg:gap-10 items-center">
    
    {/* IMAGE */}
    <div className="relative h-[250px] sm:h-[300px] md:h-[380px] w-full border border-[#2E2E2E] rounded-sm overflow-hidden">
      <Image
        src="/images/luxury-materials-palm-jumeirah-villa-interiors.webp"
        alt="Premium materials for Palm Jumeirah villa interior design"
        title="Luxury Villa Interior Materials"
        fill
        className="object-cover"
      />
    </div>

    {/* TEXT */}
    <div className="flex flex-col justify-center space-y-4">
      <h2 className="font-play text-2xl md:text-3xl text-white font-normal tracking-wide">
        Materials That Shape Our Palm Jumeirah Villa Interiors
      </h2>
      <p className="text-[#CFCFCF] text-xs md:text-sm leading-[1.65]">
        Material choice on the Palm has to combine luxury with performance in a coastal environment:
      </p>
      <ul className="list-disc list-inside space-y-2 text-[#CFCFCF] text-xs md:text-sm leading-[1.65]">
        <li>Italian marble for kitchen islands, bathroom vanities and feature flooring</li>
        <li>Natural oak and engineered wood for flooring and joinery</li>
        <li>Marine-grade finishes on fixtures near pool decks and terrace doors</li>
        <li>Bespoke joinery for wardrobes, kitchen cabinetry and built-in majlis seating</li>
        <li>Mashrabiya-inspired screening for privacy and architectural detail</li>
        <li>Glass and biophilic design elements to maintain open sightlines toward the water</li>
      </ul>
      <div>
        <Link
          href="/contact-us"
          className="inline-block bg-[#4e2524] hover:bg-[#743e38] text-white px-7 py-3 text-xs uppercase tracking-widest font-semibold transition duration-300"
        >
          Get A Quote
        </Link>
      </div>
    </div>

  </div>
</div>

      {/* 5. SECTION: Areas We Serve */}
<div className="bg-[#111111] my-[0.5in] py-6">
  <div className="max-w-7xl mx-auto px-0 sm:px-4">

    <div className="text-center mb-10">
      <p className="text-[10px] font-normal text-[#4e2825]/80 uppercase tracking-[0.2em] mb-1">
        LOCATIONS
      </p>
      <h2 className="font-play text-2xl md:text-3xl text-white font-normal tracking-wide mb-5">
        Areas We Serve
      </h2>

      <p className="text-[#CFCFCF] text-xs md:text-sm leading-[1.65]">
        Casa Kraft delivers the {" "}
              <a 
                href="https://casakraftinteriors.ae/interior-design-dubai" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
               best interior design services              </a>
              {" "} across Dubai's leading residential communities, including Palm Jumeirah, Dubai Marina, Damac Hills, Business Bay, Downtown Dubai, Bluewaters Dubai, and Dubai Creek Harbour, each with its own approval authority (Nakheel for Palm Jumeirah, Emaar or Trakhees for several master-planned communities) handled in-house rather than left to the client. Interior styles range from contemporary and minimalist to Moroccan-style and classic Arabic, matched to each community and client brief, with in-house Dubai Municipality approval as a licensed contractor.
      </p>
    </div>

    {/* GRID FOR SERVICE AREA CARDS */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {serviceAreas.map((area, index) => {
        const CardContent = (
          <div className="bg-[#181818]/95 backdrop-blur-lg border border-[#2E2E2E] p-6 rounded-sm h-full transition-all duration-300 hover:border-[#743e38] shadow-lg">
            <div className="w-10 h-10 rounded-sm bg-[#111111] border border-[#2E2E2E] flex items-center justify-center mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>

            <h3 className="font-play text-base text-white font-normal tracking-wide">
              {area.title}
            </h3>
          </div>
        );

        return area.link ? (
          <Link key={index} href={area.link} className="block">
            {CardContent}
          </Link>
        ) : (
          <div key={index}>
            {CardContent}
          </div>
        );
      })}
    </div>
    
  </div>
</div>
      
      {/* 6. SECTION: Composite Experience Banner & Stats */}
<div className="max-w-7xl mx-auto my-[0.5in] pb-10 border-b border-[#2E2E2E]">
  <div className="grid md:grid-cols-3 gap-4">
    {/* CALLOUT CARD */}
    <div className="bg-[#181818] border border-[#2E2E2E] p-6 flex flex-col justify-between">
      <div>
        <div className="w-10 h-10 rounded-full bg-[#743e38] mb-4 flex items-center justify-center text-white font-bold shrink-0">
          ✓
        </div>
        <h3 className="text-white text-lg font-bold mb-2">
          Start Your Villa Design Project Today!
        </h3>
        <p className="text-xs text-[#CFCFCF]/60 font-semibold uppercase mb-2">
          24/7 Support
        </p>
        <p className="text-xs text-neutral-300">Call Us at: +971 58 602 3677</p>
        <p className="text-xs text-neutral-300">Email at: info@casakraft.ae</p>
      </div>
      <Link
        href="/contact-us"
        className="mt-6 inline-block border border-white text-white text-center py-2 text-xs uppercase tracking-wider hover:bg-white hover:text-black transition-colors duration-300"
      >
        Contact Us
      </Link>
    </div>

    {/* MIDDLE IMAGE: Luxury Villa Interior */}
    <div className="relative h-[250px] md:h-auto border border-[#2E2E2E]">
      <Image
        src="/images/vk-9.png"
        alt="vk-9"
        fill
        className="object-cover"
      />
    </div>

    {/* STATS CARD */}
    <div className="bg-[#2E2E2E] text-white p-6 flex flex-col justify-center items-center text-center">
      <h2 className="text-4xl font-bold mb-2">8+ Years</h2>
      <p className="text-xs uppercase tracking-widest font-semibold mb-3">
        On The Market
      </p>
      <p className="text-xs text-neutral-200 leading-relaxed">
        We offer luxury villa interior design and turnkey fit-out services tailored to your lifestyle, preferred styles, and living requirements in Palm Jumeirah.
      </p>
    </div>
  </div>

  {/* BOTTOM BANNER: Luxury Living */}
  <div className="mt-4 bg-[#181818] border border-[#2E2E2E] p-6 flex flex-col md:flex-row items-center justify-between gap-4">
    <div>
      <h3 className="text-white text-xl font-bold">
        8+ Years Of Trusted Services
      </h3>
      <p className="text-xs text-neutral-400 mt-1">
        Completed over 200+ residential projects alongside 50+ commercial fit-outs in Dubai with 100% excellence ratings.
      </p>
    </div>
    <div className="w-full md:w-1/3 h-[120px] md:h-[80px] relative border border-[#2E2E2E]">
      <Image
        src="/images/vk-6.png"
        alt="vk-6"
        fill
        className="object-cover"
      />
    </div>
  </div>
</div>

     {/* 10. SECTION: Villa Interior Design Property Types */}
<div className="max-w-7xl mx-auto my-[0.5in] pb-10 border-b border-[#2E2E2E]">
  <div className="bg-[#141414] border border-[#2E2E2E] p-6 sm:p-10 space-y-10 rounded-sm">
    
    {/* HEADER SECTION */}
    <div className="max-w-3xl space-y-2">
      <h2 className="text-2xl sm:text-3xl text-white font-normal font-play">
        Villa Interior Design for Different Property Types in Palm Jumeirah
      </h2>
      <p className="text-xs sm:text-sm text-[#CFCFCF] leading-relaxed">
        Palm Jumeirah includes several villa types, and each property requires a different approach to villa interior design:
      </p>
    </div>

    {/* OVERLAY HOVER FADE GRID */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      
      {/* 1. Signature Villas */}
      <div className="relative min-h-[240px] border border-[#2E2E2E] overflow-hidden rounded-sm group cursor-pointer">
        <Image 
          src="/images/signature-villa-interior-design-palm-jumeirah.webp" 
          alt="Signature Villa interior design in Palm Jumeirah"
          title="Palm Jumeirah Signature Villa Interior" 
          fill 
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-black/80 p-5 transition-opacity duration-500 group-hover:opacity-0 flex flex-col justify-end">
          <h3 className="font-semibold text-white text-sm sm:text-base font-play mb-1.5 flex items-center gap-2">
            Signature Villas interior design
          </h3>
          <p className="text-[11px] sm:text-xs text-[#CFCFCF] leading-relaxed">
            We design five- to seven-bedroom villas on plots of over 7,000 square feet along the outer Fronds, with spacious, multi-zone interiors suited to formal and family living.
          </p>
        </div>
      </div>

      {/* 2. Garden Homes */}
      <div className="relative min-h-[240px] border border-[#2E2E2E] overflow-hidden rounded-sm group cursor-pointer">
        <Image 
          src="/images/garden-home-interior-design-palm-jumeirah.webp" 
          alt="Modern Garden Home interior design in Palm Jumeirah"
          title="Palm Jumeirah Garden Home Interior" 
          fill 
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-black/80 p-5 transition-opacity duration-500 group-hover:opacity-0 flex flex-col justify-end">
          <h3 className="font-semibold text-white text-sm sm:text-base font-play mb-1.5 flex items-center gap-2">
            Garden Homes interior design
          </h3>
          <p className="text-[11px] sm:text-xs text-[#CFCFCF] leading-relaxed">
            Our designs for four- and five-bedroom Garden Homes focus on smart space planning, functional layouts and finishes that make the most of the available space.
          </p>
        </div>
      </div>

      {/* 3. Frond Villa */}
      <div className="relative min-h-[240px] border border-[#2E2E2E] overflow-hidden rounded-sm group cursor-pointer">
        <Image 
          src="/images/vk-8.png" 
          alt="vk-8"
          fill 
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-black/80 p-5 transition-opacity duration-500 group-hover:opacity-0 flex flex-col justify-end">
          <h3 className="font-semibold text-white text-sm sm:text-base font-play mb-1.5 flex items-center gap-2">
            Frond villa interior design
          </h3>
          <p className="text-[11px] sm:text-xs text-[#CFCFCF] leading-relaxed">
            We work with original Nakheel-built homes across the island's 17 Fronds, including properties that may benefit from a Palm Jumeirah villa interior refresh rather than a complete renovation.
          </p>
        </div>
      </div>

      {/* 4. Canal Cove Villa */}
      <div className="relative min-h-[240px] border border-[#2E2E2E] overflow-hidden rounded-sm group cursor-pointer">
        <Image 
          src="/images/cvd-7.png" 
          alt="Canal Cove villa interior design in Palm Jumeirah"
          title="Canal Cove Villa Interior Design Palm Jumeirah" 
          fill 
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-black/80 p-5 transition-opacity duration-500 group-hover:opacity-0 flex flex-col justify-end">
          <h3 className="font-semibold text-white text-sm sm:text-base font-play mb-1.5 flex items-center gap-2">
            Canal Cove villa interior design
          </h3>
          <p className="text-[11px] sm:text-xs text-[#CFCFCF] leading-relaxed">
            These waterfront homes and townhouses are designed around open, connected interiors that make a seamless transition between indoor living spaces and outdoor terraces.
          </p>
        </div>
      </div>

      {/* 5. Beachfront Villa */}
      <div className="relative min-h-[240px] border border-[#2E2E2E] overflow-hidden rounded-sm group cursor-pointer">
        <Image 
          src="/images/ehv-1.png" 
          alt="Beachfront villa interior design in Palm Jumeirah"
          title="Beachfront Villa Interior Design Palm Jumeirah" 
          fill 
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-black/80 p-5 transition-opacity duration-500 group-hover:opacity-0 flex flex-col justify-end">
          <h3 className="font-semibold text-white text-sm sm:text-base font-play mb-1.5 flex items-center gap-2">
            Beachfront villa interior design
          </h3>
          <p className="text-[11px] sm:text-xs text-[#CFCFCF] leading-relaxed">
            We create interiors that maximize waterfront views while connecting living areas, terraces and outdoor spaces into a cohesive design.
          </p>
        </div>
      </div>

      {/* 6. Custom-built Villas */}
      <div className="relative min-h-[240px] border border-[#2E2E2E] overflow-hidden rounded-sm group cursor-pointer">
        <Image 
          src="/images/cvd-6.png" 
          alt="Custom-built villas interior design in Palm Jumeirah"
          title="Custom-built Villas Interior Design Palm Jumeirah" 
          fill 
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-black/80 p-5 transition-opacity duration-500 group-hover:opacity-0 flex flex-col justify-end">
          <h3 className="font-semibold text-white text-sm sm:text-base font-play mb-1.5 flex items-center gap-2">
            Custom-built villas
          </h3>
          <p className="text-[11px] sm:text-xs text-[#CFCFCF] leading-relaxed">
            We also design larger, architect-designed villas with bespoke layouts, custom joinery, premium materials and interiors tailored to the property's architecture and the owner's lifestyle.
          </p>
        </div>
      </div>

    </div>

  </div>
</div>

{/* SECTION: Why Casa Kraft Is Trusted */}
<div className="max-w-7xl mx-auto my-[0.5in] pb-10 border-b border-[#2E2E2E]">
  <div className="grid md:grid-cols-2 gap-8 items-center">
    
    {/* IMAGE CONTAINER (LEFT SIDE) */}
    <div className="relative h-[250px] sm:h-[320px] md:h-[400px] w-full border border-[#2E2E2E] rounded-sm overflow-hidden">
      <Image
        src="/images/How to Choose the Best Villa Painting Company.png"
        alt="How to Choose the Best Villa Painting Company"
        title="How to Choose the Best Villa Painting Company"
        fill
        className="object-cover"
      />
    </div>

    {/* TEXT CONTAINER (RIGHT SIDE) */}
    <div className="space-y-4">
      <h2 className="text-2xl md:text-3xl text-white font-normal font-play">
        Why Casa Kraft Is Trusted for Palm Jumeirah Villa Design
      </h2>
      <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
        Looking for the best villa interior designer in Palm Jumeirah comes down to the quality of the design, execution, and project management. As a DED-registered interior design company in Palm Jumeirah, Casa Kraft provides:
      </p>
      <ul className="list-disc list-inside space-y-2 text-[#CFCFCF] text-xs md:text-sm leading-[1.65]">
        <li><strong>One accountable team</strong> — one point of contact from concept to handover</li>
        <li><strong>In-house design</strong> — space planning, 3D visualization, and material selection handled by our own designers</li>
        <li><strong>Custom joinery</strong> — built to the exact dimensions of your villa</li>
        <li><strong>Approval coordination</strong> — Nakheel NOC and required Trakhees approval coordinated as part of the project</li>
        <li><strong>Execution</strong> — design and installation managed through one coordinated team</li>
        <li><strong>Handover</strong> — final inspection and room-by-room sign-off</li>
      </ul>
    </div>

  </div>
</div>

       {/* SECTION 1: Hero / Main Visual */}
<div className="max-w-7xl mx-auto pb-10 border-b border-[#2E2E2E] my-[0.5in]">
  <div className="grid md:grid-cols-2 gap-8 items-stretch">
    {/* LEFT SIDE: CONTENT */}
    <div className="space-y-4">
      <h2 className="text-2xl md:text-3xl text-white font-normal">
        Villa Interior Design Timeline in Palm Jumeirah
      </h2>
      <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
        The villa interior design timeline in Palm Jumeirah depends on villa size, design scope, material selections, custom joinery and whether approvals are required. A single-room refresh can move faster than a complete villa fit-out, while structural changes and extensive bespoke work can extend the overall project timeline. Casa Kraft provides a project-specific schedule once the scope and quotation are confirmed.
      </p>
    </div>
    
    {/* RIGHT SIDE: MATCHED HEIGHT IMAGE */}
    <div className="relative w-full h-[250px] md:h-full min-h-[250px] border border-[#2E2E2E] overflow-hidden">
      <Image
        src="/images/villa-fit-out--palm-jumeirah.webp"
        alt="Luxury villa interior fit-out and bespoke joinery installation in Palm Jumeirah"
        title="Palm Jumeirah Villa Fit-Out"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
    </div>
  </div>
</div>

     

      {/* 11. SECTION: Testimonials */}
      <TestimonialCarousel />

      {/* 12. SECTION: Frequently Asked Questions */}
      <div className="max-w-7xl mx-auto my-[0.5in] pb-14 border-b border-[#2E2E2E]">
        <div className="grid md:grid-cols-2 gap-10 items-stretch">
          <div>
            <h2 className="font-play text-2xl md:text-3xl text-white mb-6 border-b border-[#2E2E2E] pb-3">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border-b border-[#2E2E2E] pb-3">
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full flex justify-between items-center text-left text-xs md:text-sm text-white font-medium hover:text-[#2E2E2E] transition"
                  >
                    <span>{faq.question}</span>
                    <span className="ml-2 text-base">{openFaq === index ? '−' : '+'}</span>
                  </button>
                  {openFaq === index && (
                    <p className="mt-2 text-xs text-[#CFCFCF] leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="relative w-full h-[300px] md:h-full min-h-[300px] border border-[#2E2E2E]">
           <Image
              src="/images/pjv-11.png"
              alt="pjv-11"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* 13. SECTION: Showroom & Office Design CTA */}
      <div className="relative bg-[#181818] border border-[#2E2E2E] py-12 px-4 sm:px-6 text-center max-w-7xl mx-auto mb-8 overflow-hidden">
        {/* Backdrop Image */}
        <div className="absolute inset-0 opacity-20">
          <Image 
            src="/images/luxury-palm-jumeirah-villa-interior.webp" 
            alt="Luxury villa interior designed for waterfront living in Palm Jumeirah" 
            title="Transform Your Palm Jumeirah Villa"
            fill 
            className="object-cover" 
          />
        </div>

       <div className="relative z-10">
          <h2 className="text-2xl md:text-3xl text-white font-play mb-4">
           Ready to Transform Your Palm Jumeirah Villa?
          </h2>

          <p className="text-xs md:text-sm text-[#CFCFCF] max-w-3xl mx-auto mb-4 leading-relaxed">
            {" "}
              <a 
                href="https://casakraftinteriors.ae/contact-us" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
               Book a villa interior design consultation in Palm Jumeirah
              </a>
              {" "} with Casa Kraft to discuss your vision, lifestyle, budget, and design requirements. If you're ready to hire an interior designer in Palm Jumeirah, our team can manage your project from concept and 3D design to bespoke joinery, fit-out, and final handover. {" "}
              <a 
                href="https://www.google.com/search?q=casa+kraft+interiors&shem=epsd1,rimspwouoe&source=sh/x/page/hdr/m1/1&kgs=f4ad1393ef5bd4c2&utm_source=epsd1,rimspwouoe,sh/x/page/hdr/m1/1" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
             Visit Casa Kraft's showroom and design studio
              </a>
              {" "} at The Curve Building, Showroom G11, Sheikh Zayed Service Road, Dubai, where you can explore materials, finishes and design samples and discuss your Palm Jumeirah villa interior design project with our team.
          </p>

          <div className="pt-6 border-t border-[#2E2E2E] max-w-3xl mx-auto">
            <p className="text-xs md:text-sm text-[#CFCFCF] mb-2">
              <span className="text-white font-medium">Call/WhatsApp:</span> +971 58 602 3677 | <span className="text-white font-medium">Landline:</span> +971 4 420 8855 | <span className="text-white font-medium">Email:</span> info@casakraft.ae
            </p>
          </div>
        </div>
      </div>

    </section>
  );
};

export default DProjects;