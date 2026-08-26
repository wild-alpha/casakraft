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
        "Casa Kraft transformed our restaurant into a welcoming space that perfectly reflects our brand. Their team managed everything from concept design to fit-out with professionalism, delivering the project on schedule without compromising quality.",
      author: "Omar Al Nuaimi, Restaurant Owner, Palm Jumeirah",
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
  { id: '01', title: 'Step 1 – Concept Consultation', desc: 'understanding the brand, cuisine, target diner, and budget before anything gets drawn. This is also where anything about the chosen unit Golden Mile, Galleria, Palm West Beach that is likely to shape the design early gets flagged.' },
  { id: '02', title: 'Step 2 – Site Visit & Measurement', desc: 'confirming the actual unit against the floor plan, including existing kitchen infrastructure if the space was previously fitted out. Structural, MEP, and glazing conditions all get recorded here so nothing gets redesigned later over a missed detail.' },
  { id: '03', title: 'Step 3 – Space Planning & 3D Design', desc: 'dining layout, bar, and back-of-house mapped together, with full 3D visualization before ordering starts. Revisions happen on screen at this stage, which is far cheaper than revisions once construction is underway.' },
  { id: '04', title: 'Step 4 – Material & Finish Selection', desc: ' joinery, flooring, and branded finishes confirmed against the concept, usually against physical samples rather than renders alone.' },
  { id: '05', title: 'Step 5 – Quotation & Approvals', desc: 'itemized pricing alongside Dubai Civil Defence, DEWA, and Nakheel sign-off where applicable, managed in-house so the operator is not the one chasing approval status.' },
  { id: '06', title: 'Step 6 – Execution & MEP Coordination', desc: 'construction, kitchen extraction, custom joinery installation, and finishes delivered to a consistent standard by the same in-house team, rather than handed between separate contractors.' },
  { id: '07', title: 'Step 7 – Styling & Handover', desc: 'final styling and a full inspection before the doors open to guests, with any snag items closed out ahead of that walkthrough.' },
];

const mistakes = [
  { 
    title: "Underestimating kitchen and extraction requirements", 
    desc: "Back-of-house equipment and ventilation take up more space and budget than most first-time restaurant owners expect, and retrofitting extraction after the dining room is built gets expensive fast.", 
    img: "/images/bespoke-restaurant-back-bar-joinery-dubai.webp", 
    altText: "Close-up of illuminated bespoke restaurant back bar with brass and walnut detailing", 
    imageTitle: "Bespoke Restaurant Back Bar Joinery Dubai", 
  },
  { 
    title: "Designing the dining room before the kitchen workflow", 
    desc: "A beautiful front-of-house layout means little if the kitchen can't actually service it during a full dinner rush.", 
    img: "/images/luxury-restaurant-feature-wall-detail-dubai.webp", 
    altText: "Close-up of textured restaurant feature wall with curved niche and concealed lighting", 
    imageTitle: "Luxury Restaurant Feature Wall Detail Dubai", 
  },
  { 
    title: "Ignoring acoustics", 
    desc: "An open, hard-surfaced dining room gets loud fast once it's fully treated at the design stage, not after opening-week complaints.", 
    img: "/images/luxury-restaurant-flooring-detail-dubai.webp", 
    altText: "Close-up of natural stone, timber and brass flooring transition in a luxury restaurant", 
    imageTitle: "Luxury Restaurant Flooring Detail Dubai", 
  },
  { 
    title: "Delaying approvals", 
    desc: "Starting fit-out work before Dubai Civil Defence, DEWA, or Nakheel sign-off is confirmed is one of the more common sources of costly delay on commercial F&B projects.", 
    img: "/images/luxury-restaurant-dining-table-detail-dubai.webp", 
    altText: "Close-up of marble dining table with sculptural brass lighting in a luxury restaurant", 
    imageTitle: "Luxury Restaurant Dining Table Detail Dubai", 
  },
  { 
    title: "Choosing finishes that can't handle daily service", 
    desc: "Materials that look right in a render but can't survive spills, heat, and heavy foot traffic start looking tired within months of opening.", 
    img: "/images/luxury-restaurant-furniture-detail-dubai.webp", 
    altText: "Close-up of premium restaurant chair upholstery and brass detailing", 
    imageTitle: "Luxury Restaurant Furniture Detail Dubai", 
  },
  { 
    title: "Splitting design, kitchen fit-out, and approvals across separate contractors", 
    desc: "Coordinating three or more vendors on one restaurant build often means conflicting timelines and no one clearly accountable when something goes wrong.", 
    img: "/images/restaurant-wall-lighting-detail-dubai.webp", 
    altText: "Close-up of architectural lighting highlighting textured restaurant wall finishes", 
    imageTitle: "Restaurant Wall Lighting Detail Dubai", 
  },
];

const serviceAreas = [
  { title: "Golden Mile" },
  { title: "The Pointe & Nakheel Mall" },
  { title: "Palm West Beach" },
  { title: "Golden Mile Galleria" },
];

const faqs = [
  {
    question: "Who is the best restaurant interior design company in Palm Jumeirah?",
    answer:
      "Casa Kraft Interiors has 8+ years of experience and 50+ commercial fit-outs, with in-house design, joinery, and approvals under one roof a full-service alternative to coordinating separate designers and contractors for a Golden Mile or Galleria restaurant unit.",
  },
  {
    question: "How much does restaurant interior design cost in Palm Jumeirah?",
    answer:
      "Cost depends far more on kitchen and back-of-house scope than on finishes alone: a small café counter and a full commercial kitchen sit on very different budgets at the same square footage. Casa Kraft prices restaurant projects against an itemized quotation for the specific space rather than a flat rate, so the accurate number comes from a site visit.",
  },
  {
    question: "Do you handle food and beverage licensing, or is that separate?",
    answer:
      "Casa Kraft manages design and fit-out approvals with Dubai Civil Defence, DEWA, and Nakheel where applicable. Food trade licensing itself is typically handled by the operator through the relevant licensing authority, separate from the fit-out approvals process.",
  },
  {
    question: "Can one company handle restaurant design, kitchen fit-out, and approvals together?",
    answer:
      "Yes. Design, custom joinery, and fit-out approvals all sit under a single contract, which removes the coordination gap between a separate designer and a separate kitchen contractor.",
  },
  {
    question: "What makes a restaurant interior work in a beachfront location?",
    answer:
      "Materials that hold up to salt air and direct sun without reading as outdoor furniture indoors; UV-resistant fabrics, weatherproof joinery; plus glare management for a space that's meant to showcase the view, not fight it.",
  },
  {
    question: "Do restaurants in Golden Mile need special approvals for fit-out?",
    answer:
      "Most units need Nakheel approval alongside Dubai Civil Defence sign-off for kitchen extraction and fire safety, a distinct approval layer beyond what a standard office fit-out requires, handled in-house as part of the process.",
  },
  {
    question: "How long does a restaurant fit-out take in Palm Jumeirah?",
    answer:
      "It depends heavily on the kitchen and back-of-house scope; a light café fit-out moves faster than a full commercial kitchen build, and a renovation of a trading restaurant often runs in phases around opening hours. Casa Kraft gives a project-specific timeline once the brief and site conditions are confirmed, rather than a generic estimate.",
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
              Elevate Your Restaurant with Thoughtful Interior Design
            </h2>
            <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
              The interior of a restaurant sells the concept long before any menu is mentioned. A customer makes up his mind about the appropriateness of the interior relative to the cost within a few seconds of entering the restaurant. When he enters a restaurant or cafe, whose proposition includes a view of the ocean at Palm Jumeirah, the interior must be justified in relation to this feature and cannot stand up against it.
              The integration of both residential and commercial elements in Golden Mile ensures that most F&B units will be arranged quite differently from what one would expect in a restaurant building: shared entry points, fixed floor plans, and neighbors on both sides. The Restaurant interior design of a Golden Mile needs to start with these considerations in mind: from floor plans to soundproofing to delivery routes, everything is designed for a building meant for something else.
            </p>
          </div>
          
          {/* RIGHT SIDE: MATCHED HEIGHT IMAGE */}
          <div className="relative w-full h-[250px] md:h-full min-h-[250px] border border-[#2E2E2E] overflow-hidden">
            <Image
              src="/images/bespoke-restaurant-banquette-seating-dubai.webp"
              alt="Close-up of bespoke upholstered restaurant banquette with tailored detailing"
              title="Bespoke Restaurant Banquette Seating Dubai"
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
        src="/images/luxury-restaurant-dining-table-detail-dubai.webp"
        alt="Close-up of marble dining table with sculptural brass lighting in a luxury restaurant"
        title="Luxury Restaurant Dining Table Detail Dubai"
        fill
        className="object-cover"
      />
    </div>

    {/* TEXT CONTAINER (RIGHT SIDE) */}
    <div className="space-y-4">
      <h2 className="text-2xl md:text-3xl text-white font-normal">
        Why We're the Right Choice for Your Restaurant Project
      </h2>
      <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
        Our Expert Restaurant interior designers handle design, custom joinery, MEP coordination, and approvals under a single contract a genuine one-company restaurant design provider rather than a design studio that hands construction to someone else. Nakheel approvals, where the unit requires them, get managed in-house alongside Dubai Civil Defence and DEWA sign-off, backed by 8+ years of experience and 50+ commercial fit-outs.<br/><br/>
        There's a real showroom behind it too: The Curve Building on Sheikh Zayed Road, where operators can see joinery materials and finishes in person before deciding on anything.
      </p>
    </div>

  </div>
</div>

      {/* 2. SECTION: Process */}
      <div className="max-w-7xl mx-auto my-[0.5in] bg-black border border-[#2E2E2E] py-8 px-4">
        {/* Top Banner Image */}
        <div className="relative w-full h-[120px] mb-6 border-b border-[#2E2E2E] overflow-hidden">
          <Image
            src="/images/sculptural-restaurant-pendant-lighting-dubai.webp"
            alt="Close-up of a sculptural brass pendant light in a luxury restaurant interior"
            title="Sculptural Restaurant Pendant Lighting Dubai"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-2 text-center">
            <h2 className="font-play text-lg sm:text-xl md:text-2xl text-white tracking-wide">
              How We Design Your Restaurant Interior 
            </h2>
          </div>
        </div>

        <div className="text-center text-xs md:text-sm text-[#CFCFCF] max-w-4xl mx-auto mb-8 space-y-3 px-2">
          <p>
             A restaurant build involves more coordination than most commercial fit-outs; kitchen equipment, extraction, and food-safety-driven MEP work stack on top of the usual design and joinery stages. Casa Kraft runs this in seven steps:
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
              src="/images/restaurant-space-planning-dining-layout-dubai.webp"
              alt="Well-planned luxury restaurant dining layout with comfortable table spacing and clear circulation"
              title="Restaurant Space Planning and Dining Layout Dubai"
              fill
              className="object-cover"
            />
          </div>

          {/* TEXT */}
          <div className="flex flex-col justify-center space-y-4">
            <h2 className="font-play text-2xl md:text-3xl text-white font-normal tracking-wide">
             The ROI of Good Restaurant Design
            </h2>
            <p className="text-[#CFCFCF] text-xs md:text-sm leading-[1.65]">
              Interior design in a restaurant isn't a cosmetic line item; it shows up in the numbers. A room that photographs well earns free marketing every time a guest posts from the table. Comfortable, well-planned seating and acoustics keep guests at the table longer and encourage repeat visits instead of one-off trials. A considered interior reinforces the brand a diner already has in their head from the menu and the marketing, rather than working against it. And a well-planned back-of-house layout doesn't just look organized; it makes service faster and lowers the everyday cost of running the room, on top of what the front-of-house design is doing for the guest experience.
            </p>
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
        Restaurants We Design Across Palm Jumeirah
      </h2>

      <p className="text-[#CFCFCF] text-xs md:text-sm leading-[1.65]">
        Golden Mile is the main concentration of F&B and retail space on the island, including the ground-floor units of Golden Mile Galleria. The Pointe and Nakheel Mall add retail and dining space at the Palm's crescent end, and Palm West Beach covers beach-club and beachfront dining specifically. Casa Kraft works across all of these, with approvals routed through Nakheel or Dubai Municipality depending on where the unit sits.
      </p>
    </div>

    {/* UPDATED GRID: lg:grid-cols-4 FOR 4 CARDS IN 1 ROW */}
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
                Start Your Restaurant Design Project Today!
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

          {/* MIDDLE IMAGE: Commercial Kitchen & Back-of-House */}
          <div className="relative h-[250px] md:h-auto border border-[#2E2E2E]">
            
            <Image
              src="/images/luxury-hotel-restaurant-interior-palm-jumeirah.webp"
              alt="Five-star hotel restaurant interior design with luxury materials in Palm Jumeirah"
              title="Luxury Hotel Restaurant Interior Design Palm Jumeirah"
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
              We offer luxury restaurant interior design and turnkey fit-out services tailored to your culinary brand, preferred styles, and dining requirements in Palm Jumeirah.
            </p>
          </div>
        </div>

        {/* BOTTOM BANNER: Fine Dining Restaurant */}
        <div className="mt-4 bg-[#181818] border border-[#2E2E2E] p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-white text-xl font-bold">
              8+ Years Of Trusted Services
            </h3>
            <p className="text-xs text-neutral-400 mt-1">
              Completed over 50+ commercial fit-outs alongside 200+ residential projects in Dubai with 100% excellence ratings.
            </p>
          </div>
          <div className="w-full md:w-1/3 h-[120px] md:h-[80px] relative border border-[#2E2E2E]">
            <Image
              src="/images/custom-restaurant-reception-desk-dubai.webp"
              alt="Close-up of bespoke restaurant reception desk with stone, walnut and brass detailing"
              title="Custom Restaurant Reception Desk Dubai"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* 10. SECTION: Restaurant Interior Design Styles */}
<div className="max-w-7xl mx-auto my-[0.5in] pb-10 border-b border-[#2E2E2E]">
  <div className="bg-[#141414] border border-[#2E2E2E] p-6 sm:p-10 space-y-10 rounded-sm">
    
    {/* HEADER SECTION */}
    <div className="max-w-3xl space-y-2">
      <h2 className="text-2xl sm:text-3xl text-white font-normal font-play">
        Types of Restaurants We Design in Palm Jumeirah
      </h2>
    </div>

    {/* OVERLAY HOVER FADE GRID */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      
      {/* 1. Fine Dining */}
      <div className="relative min-h-[240px] border border-[#2E2E2E] overflow-hidden rounded-sm group cursor-pointer">
        <Image 
          src="/images/fine-dining-restaurant-interior-palm-jumeirah.webp" 
          alt="Luxury fine dining restaurant interior in Palm Jumeirah with custom furniture and waterfront views"
          title="Luxury Fine Dining Restaurant Interior Palm Jumeirah" 
          fill 
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-black/80 p-5 transition-opacity duration-500 group-hover:opacity-0 flex flex-col justify-end">
          <h3 className="font-semibold text-white text-sm sm:text-base font-play mb-1.5 flex items-center gap-2">
            
            Fine Dining Restaurant Design
          </h3>
          <p className="text-[11px] sm:text-xs text-[#CFCFCF] leading-relaxed">
            High-quality finishes, appropriate spacing between tables, and a material selection that takes into account performance in the evening light are characteristic of fine dining restaurant design in Palm Jumeirah. This typically involves less seating capacity and more finishes per square foot than an informal one.
          </p>
        </div>
      </div>

      {/* 2. Café & Coffee Shop */}
      <div className="relative min-h-[240px] border border-[#2E2E2E] overflow-hidden rounded-sm group cursor-pointer">
        <Image 
          src="/images/luxury-cafe-interior-design-palm-jumeirah.webp" 
          alt="Contemporary luxury café interior with natural daylight and custom oak joinery in Palm Jumeirah"
          title="Luxury Café Interior Design Palm Jumeirah" 
          fill 
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-black/80 p-5 transition-opacity duration-500 group-hover:opacity-0 flex flex-col justify-end">
          <h3 className="font-semibold text-white text-sm sm:text-base font-play mb-1.5 flex items-center gap-2">
            
            Café & Coffee Shop Interior Design
          </h3>
          <p className="text-[11px] sm:text-xs text-[#CFCFCF] leading-relaxed">
            Interior Design for Café in Palm Jumeirah is usually more concerned about daylight, fast table turns, and being photo-friendly than a normal restaurant would be, although not necessarily requiring less of the materials.
          </p>
        </div>
      </div>

      {/* 3. Beach Club */}
      <div className="relative min-h-[240px] border border-[#2E2E2E] overflow-hidden rounded-sm group cursor-pointer">
        <Image 
          src="/images/beachfront-restaurant-interior-palm-jumeirah.webp" 
          alt="Luxury beachfront restaurant interior in Palm Jumeirah opening toward the Arabian Gulf" 
          title="Luxury Beachfront Restaurant Interior Palm Jumeirah"
          fill 
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-black/80 p-5 transition-opacity duration-500 group-hover:opacity-0 flex flex-col justify-end">
          <h3 className="font-semibold text-white text-sm sm:text-base font-play mb-1.5 flex items-center gap-2">
            
            Beach Club & Beachfront Design
          </h3>
          <p className="text-[11px] sm:text-xs text-[#CFCFCF] leading-relaxed">
            Materials for beach club restaurant design, such as at Palm West Beach, must be able to resist salty air and sunlight without seeming like indoor furniture outside. UV-stable textiles, waterproof joints, and shade systems that also feel like part of the deliberate design process, not just functionality.
          </p>
        </div>
      </div>

      {/* 4. Bar & Lounge */}
      <div className="relative min-h-[240px] border border-[#2E2E2E] overflow-hidden rounded-sm group cursor-pointer">
        <Image 
          src="/images/luxury-bar-lounge-interior-design-dubai.webp" 
          alt="Luxury Dubai bar and lounge with sculptural ceiling, custom bar and atmospheric lighting"
          title="Luxury Bar and Lounge Interior Design Dubai" 
          fill 
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-black/80 p-5 transition-opacity duration-500 group-hover:opacity-0 flex flex-col justify-end">
          <h3 className="font-semibold text-white text-sm sm:text-base font-play mb-1.5 flex items-center gap-2">
            
            Bar & Lounge Interior Design
          </h3>
          <p className="text-[11px] sm:text-xs text-[#CFCFCF] leading-relaxed">
            Bar counters, back-bar display, and acoustic control for a room that gets louder as the night goes on. Bar design has its own set of material and lighting demands separate from the dining room around it.
          </p>
        </div>
      </div>

      {/* 5. Casual Dining */}
      <div className="relative min-h-[240px] border border-[#2E2E2E] overflow-hidden rounded-sm group cursor-pointer">
        <Image 
          src="/images/commercial-restaurant-kitchen-back-of-house-dubai.webp" 
          alt="Professional commercial restaurant kitchen coordinated with the dining area in Dubai"
          title="Commercial Restaurant Kitchen and Back-of-House Design Dubai" 
          fill 
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-black/80 p-5 transition-opacity duration-500 group-hover:opacity-0 flex flex-col justify-end">
          <h3 className="font-semibold text-white text-sm sm:text-base font-play mb-1.5 flex items-center gap-2">
            
            Casual Dining Restaurant Design
          </h3>
          <p className="text-[11px] sm:text-xs text-[#CFCFCF] leading-relaxed">
            Casual dining restaurant design in Palm Jumeirah work leans toward durability and fast table turnover over the more formal spacing a fine dining room would use without dropping the finish quality that a Golden Mile or resort-adjacent address expects.
          </p>
        </div>
      </div>

      {/* 6. Rooftop Restaurant */}
      <div className="relative min-h-[240px] border border-[#2E2E2E] overflow-hidden rounded-sm group cursor-pointer">
        <Image 
          src="/images/luxury-rooftop-restaurant-design-dubai.webp" 
          alt="Luxury rooftop restaurant in Dubai with panoramic skyline views and low-profile dining furniture"
          title="Luxury Rooftop Restaurant Interior Design Dubai" 
          fill 
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-black/80 p-5 transition-opacity duration-500 group-hover:opacity-0 flex flex-col justify-end">
          <h3 className="font-semibold text-white text-sm sm:text-base font-play mb-1.5 flex items-center gap-2">
            
            Rooftop Restaurant Design
          </h3>
          <p className="text-[11px] sm:text-xs text-[#CFCFCF] leading-relaxed">
            Rooftop concepts get judged on the view as much as the menu, so the interior has to work with it rather than compete with low-profile furniture that doesn't block sightlines, wind-conscious shading, and lighting that reads well after dark without washing out the skyline behind it. Several buildings along Golden Mile and the crescent have genuine rooftop potential, making this one of the higher-value concepts Casa Kraft designs for on the island.
          </p>
        </div>
      </div>

      {/* 7. Hotel Restaurant */}
      <div className="md:col-span-2 lg:col-span-3 relative min-h-[220px] border border-[#2E2E2E] overflow-hidden rounded-sm group cursor-pointer">
        <Image 
          src="/images/luxury-hotel-restaurant-interior-palm-jumeirah.webp" 
          alt="Five-star hotel restaurant interior design with luxury materials in Palm Jumeirah"
          title="Luxury Hotel Restaurant Interior Design Palm Jumeirah" 
          fill 
          sizes="100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-black/80 p-5 md:p-6 transition-opacity duration-500 group-hover:opacity-0 flex flex-col justify-end">
          <h3 className="font-semibold text-white text-sm sm:text-base font-play mb-1.5 flex items-center gap-2">
            
            Hotel Restaurant Design
          </h3>
          <p className="text-[11px] sm:text-xs text-[#CFCFCF] leading-relaxed max-w-5xl">
            A restaurant inside a hotel resort project, such as {" "}
              <a 
                href="https://casakraftinteriors.ae/interior-design-company-royal-atlantis" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
              Atlantis The Royal             </a>
              {" "}, Palm Jumeirah, must be designed along with the five-star hotel lobby of such high-class finish without merely copying the design of the hotel itself to give it a unique identity of its own without making it look like an extension of the adjacent corridor. Casa Kraft is involved in designing restaurants that cater to families, fast casual restaurants, dessert cafes, shisha lounges, and food courts with the same approach but at a different speed.
          </p>
        </div>
      </div>

    </div>

  </div>
</div>

      {/* 8. SECTION: Common Mistakes */}
      <div className="max-w-7xl mx-auto my-[0.5in] pb-10 border-b border-[#2E2E2E]">
        <h2 className="text-2xl md:text-3xl text-white font-normal mb-3">
          Planning Your Restaurant? Avoid These Costly Mistakes
        </h2>

       <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {mistakes.map((mistake, idx) => (
          <div key={idx} className="bg-[#181818] border border-[#2E2E2E] overflow-hidden flex flex-col justify-between rounded-sm hover:border-[#743e38] transition-colors duration-300">
            <div className="relative h-32 w-full border-b border-[#2E2E2E]">
              <Image 
                src={mistake.img} 
                alt={mistake.altText || mistake.title} 
                title={mistake.imageTitle || mistake.title} 
                fill 
                className="object-cover" 
              />
            </div>
            <div className="p-4 flex-1 flex flex-col">
              <h3 className="text-white text-sm font-semibold mb-2">{mistake.title}</h3>
              <p className="text-xs text-[#CFCFCF] leading-relaxed">{mistake.desc}</p>
            </div>
          </div>
        ))}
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
              src="/images/luxury-restaurant-stone-brass-detailing-dubai.webp"
              alt="Close-up of natural stone, brass and walnut detailing in a luxury restaurant interior"
              title="Luxury Restaurant Stone and Brass Detailing Dubai"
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
            src="/images/beachfront-restaurant-interior-palm-jumeirah.webp" 
            alt="Luxury beachfront restaurant interior in Palm Jumeirah opening toward the Arabian Gulf" 
            title="Luxury Beachfront Restaurant Interior Palm Jumeirah"
            fill 
            className="object-cover" 
          />
        </div>

       <div className="relative z-10">
          <h2 className="text-2xl md:text-3xl text-white font-play mb-4">
            Transform Your Restaurant with Casa Kraft
          </h2>

          <p className="text-xs md:text-sm text-[#CFCFCF] max-w-3xl mx-auto mb-4 leading-relaxed">
            Casa Kraft Interior Design & Renovation designs, builds, and manages approvals for restaurants, cafés, and F&B spaces across Palm Jumeirah. {" "}
              <a 
                href="https://casakraftinteriors.ae/contact-us" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
             Book a free consultation,            </a>
              {" "} and we'll walk the site with you before putting anything on paper.
          </p>

          <div className="pt-6 border-t border-[#2E2E2E] max-w-3xl mx-auto">
            <p className="text-xs md:text-sm text-[#CFCFCF] mb-2">
              <span className="text-white font-medium">Call/WhatsApp:</span> +971 58 602 3677 | <span className="text-white font-medium">Email:</span> info@casakraft.ae
            </p>
          </div>
        </div>
      </div>

    </section>
  );
};

export default DProjects;