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
        "Casa Kraft handled our office fit-out at Golden Mile from design through to the Nakheel approvals  one team, one contract, no chasing separate contractors.",
      author: "Khalid Al Saadi",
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
      className="relative max-w-4xl mx-auto my-[1in] px-4 sm:px-6"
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
  { id: '01', title: 'Step 1 – Initial Consultation & Brief', desc: 'understanding the business headcount, brand, budget and how the space needs to function day to day.' },
  { id: '02', title: 'Step 2 – Site Visit & Measurement', desc: 'confirming the actual Golden Mile unit or business-centre suite against the floor plan, not the brochure.' },
  { id: '03', title: 'Step 3 – Concept & 3D Design', desc: 'space planning and full 3D rendering so the client can see the reception, meeting rooms and workstations before anything is ordered.' },
  { id: '04', title: 'Step 4 – Material & Finish Selection', desc: 'joinery materials, flooring, lighting and branded finishes confirmed alongside the space plan.' },
  { id: '05', title: 'Step 5 – Quotation & Contract', desc: 'a tailored quote following the site visit, covering design and fit-out scope together.' },
  { id: '06', title: 'Step 6 – Authority Approvals & NOC', desc: 'Nakheel office fit out approval where the unit falls under Nakheel jurisdiction, alongside Dubai Civil Defence and DEWA sign-off where applicable; Casa Kraft in-house team manages this rather than leaving it to the client.' },
  { id: '07', title: 'Step 7 – Execution: Partitions, Joinery, MEP & Finishes', desc: 'craftsmen and project managers deliver partitions, custom joinery, lighting and finishes to a consistent standard.' },
  { id: '08', title: 'Step 8 – Final Handover & Snagging', desc: 'a full inspection before the business moves in or reopens.' },
];

const renovationComparison = [
  {
    aspect: "Main purpose",
    design: "Design and implementation of the workspace",
    renovation: "Broader upgrade of the space and its systems",
  },
  {
    aspect: "Typical works",
    design: "Space planning, partitions, joinery, lighting, finishes",
    renovation: "Demolition, MEP upgrades, structural changes, full CAT A-to-CAT B conversion",
  },
  {
    aspect: "Structural work",
    design: "Normally excluded",
    renovation: "Included where technically permitted",
  },
  {
    aspect: "Approvals",
    design: "Landlord and building-specific; Nakheel where applicable",
    renovation: "Usually more extensive — DCD, DEWA, Nakheel",
  },
  {
    aspect: "Best suited for",
    design: "CAT A shells, brand refreshes, small offices",
    renovation: "Older or unfinished units needing structural or system changes",
  },
];

const mistakes = [
  { 
    title: "Poor space planning", 
    desc: "Furnishing a Golden Mile unit before the layout is locked almost always wastes room. Proper planning avoids layout errors early on.", 
    img: "/images/office-space-planning-mistake-palm-jumeirah.webp", 
    altText: "Poor office space planning in a Palm Jumeirah workspace", 
    imageTitle: "Poor Office Space Planning Mistake", 
  },
  { 
    title: "Ignoring acoustics", 
    desc: "Open-plan offices without acoustic treatment turn every call and conversation into background noise for the rest of the floor.", 
    img: "/images/office-design-mistake-poor-acoustics.webp", 
    altText: "Office interior design mistake caused by poor acoustics", 
    imageTitle: "Poor Office Acoustics Design Mistake", 
  },
  { 
    title: "Inadequate storage", 
    desc: "Palm Jumeirah's smaller office floor plates rarely have spare space to absorb a storage shortfall discovered after move-in.", 
    img: "/images/office-design-mistake-inadequate-storage.webp", 
    altText: "Office interior design mistake caused by inadequate storage", 
    imageTitle: "Inadequate Office Storage Design Mistake", 
  },
  { 
    title: "Weak lighting design", 
    desc: "Treating lighting as an afterthought instead of part of the space plan leaves reception areas and meeting rooms under-lit where they need to impress.", 
    img: "/images/weak-office-lighting-design-mistake.webp", 
    altText: "Weak office lighting design in a commercial workspace", 
    imageTitle: "Weak Office Lighting Design Mistake", 
  },
  { 
    title: "Delaying approvals", 
    desc: "Starting fit-out work before Nakheel or landlord sign-off is confirmed is one of the more common sources of costly delay on the island.", 
    img: "/images/mistake-delaying-authority-approvals.jpeg", 
    altText: "Commercial office blue prints and Nakheel approval documents", 
    imageTitle: "Delaying Authority Approvals Mistake", 
  },
  { 
    title: "Choosing unsuitable materials", 
    desc: "Specifying finishes that can't handle daily commercial foot traffic means an office starts looking tired within a year of opening.", 
    img: "/images/unsuitable-commercial-office-materials.webp", 
    altText: "Unsuitable materials used in a commercial office interior", 
    imageTitle: "Unsuitable Commercial Office Materials", 
  },
];

const serviceAreas = [
  { title: "Golden Mile" },
  { title: "The Pointe & Nakheel Mall" },
  { title: "Palm West Beach" },
  { title: "The Crescent" },
  { title: "Shoreline Apartments" },
  { title: "The Palm Tower" },
];

const faqs = [
  {
    question: "Who is the best office interior design company in Palm Jumeirah?",
    answer:
      "Casa Kraft Interiors has 8+ years of experience and 50+ commercial fit-outs, with in-house design, joinery, and approvals, including Nakheel, under one roof, making it a full-service alternative to coordinating separate designers and contractors for a Golden Mile or business-centre unit.",
  },
  {
    question: "How much does office interior design cost in Palm Jumeirah?",
    answer:
      "Cost depends on scope, finish level, and how much joinery and MEP work is involved. General Dubai market ranges run from roughly AED 200–450 per sq ft for a light refurbishment up to AED 1,500+ per sq ft for a premium turnkey fit-out. Book a walkthrough for an exact figure for your unit.",
  },
  {
    question: "What's included in an office fit-out in Palm Jumeirah?",
    answer:
      "Space planning, partitions, custom joinery, lighting design, technology and cabling infrastructure, and finish selection, with authority approvals including Nakheel where applicable, handled in-house as part of the turnkey process.",
  },
  {
    question:
      "What is the timeframe to complete the office interior design projects in Dubai?",
    answer:
      "Most office interior design projects in Dubai run anywhere from a few weeks for a smaller refresh to a couple of months for a full fit-out of a larger floor. Scope and approvals are what actually move that number, not the design work itself.",
  },
  {
    question: "Do you offer interior design services after working hours?",
    answer:
      "Evenings and weekends, yes, a lot of office fit-out work in Dubai happens exactly then, especially when the business can't afford downtime during the week. It's built into the schedule from the start, not offered as some special favor.",
  },
  {
    question: "Can you design the office without closing down operations?",
    answer:
      "Usually, yes. Work gets phased section by section, or pushed to after-hours and weekends, so the team keeps operating while the fit-out happens around them. A full gut renovation is the one exception where a short closure sometimes makes more sense.",
  },
  {
    question:
      "Can I redesign a rented office in Palm Jumeirah without landlord approval?",
    answer:
      "Cosmetic changes in furniture, lighting, branding, and soft finishes generally don't need landlord sign-off. Partitions, MEP changes, or anything touching the building's structure typically require landlord and, where applicable, Nakheel approval, which Casa Kraft handles as part of the process.",
  },
];

const DProjects = () => {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="bg-[#111111] text-[#CFCFCF] px-4 sm:px-10 md:px-16 lg:px-20 py-8 font-play overflow-x-hidden">
      {/* SECTION 1: Latest Penthouse Trends (2026) */}
      <div className="max-w-7xl mx-auto my-[1in] pb-10 border-b border-[#2E2E2E]">
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          {/* LEFT SIDE: CONTENT */}
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl text-white font-normal">
              Luxury Office Trends in Palm Jumeirah
            </h2>
            <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
             Modern office design in Palm Jumeirah is trending warmer than the flat, all-white look that dominated a few years back, a shift mirrored across the island's residential interiors too. Neutral bases built around one strong natural stone or timber feature feel premium without feeling cold, especially in a Golden Mile unit aiming to be considered over corporate.
Biophilic detailing real planting, natural materials, and layouts that pull daylight deeper into the floor plate shows up often, since Golden Mile's smaller windows make daylight worth fighting for. Arabic-modern fusion, geometric screens, and brass accents paired with contemporary furniture give a Palm Jumeirah office a regional identity a plain glass-and-steel scheme can't match.
Smart building integration has also moved from add-on to default, planned in from the concept stage, since retrofitting cabling after joinery is installed is one of the most avoidable cost overruns on a commercial fit-out.
            </p>
          </div>
          
          {/* RIGHT SIDE: MATCHED HEIGHT IMAGE */}
          <div className="relative w-full h-[250px] md:h-full min-h-[250px] border border-[#2E2E2E] overflow-hidden">
            <Image
              src="/images/luxury-office-design-trends-palm-jumeirah.webp"
              alt="Luxury office interior design trends in Palm Jumeirah for 2026"
              title="Luxury Office Design Trends Palm Jumeirah 2026"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* 1. SECTION: Premium Materials (Image Right) */}
      <div className="max-w-7xl mx-auto my-[1in] pb-10 border-b border-[#2E2E2E]">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl text-white font-normal">
              Material Selection for Office Interiors in Palm Jumeirah
            </h2>
            <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
              Material choice on a Golden Mile or hotel-adjacent fit-out has to do two things at once: hold up to daily commercial use, and still look considered enough to match the address. Casa Kraft specifies flooring, wall finishes and joinery materials based on foot traffic and light exposure as much as looks; a reception floor near a Golden Mile entrance takes more wear than a private office corridor, and the spec should reflect that rather than using one finish everywhere on the floor.
            </p>
            <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
              Joinery is where material selection shows the most. Oak and walnut veneers, HPL, acoustic fabric panels, and brass or matte black hardware are what Casa Kraft's own workshop reaches for most often on office reception desks, storage walls and boardroom tables. The same joinery capability behind luxury office design work is what makes a small serviced office suite feel considered rather than default fit-out beige.
            </p>
          </div>
          <div className="relative h-[250px] sm:h-[320px] w-full border border-[#2E2E2E]">
            <Image
              src="/images/office-interior-materials-wood-veneer-marble.webp"
              alt="Office interior with wood veneer and marble finishes"
              title="Wood Veneer and Marble Office Interior"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* 2. SECTION: process */}
      <div className="max-w-7xl mx-auto my-[1in] bg-black border border-[#2E2E2E] py-8 px-4">
        {/* Top Banner Image */}
        <div className="relative w-full h-[120px] mb-6 border-b border-[#2E2E2E] overflow-hidden">
          <Image
            src="/images/office-fitout-process-execution-dubai.webp"
            alt="Office fit-out process and execution in Dubai"
            title="Office Fit-Out Process & Execution Dubai"
            fill
            className="object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-2 text-center">
            <h2 className="font-play text-lg sm:text-xl md:text-2xl text-white tracking-wide">
              Our Office Fit-Out Process, Timeline & Approvals in Palm Jumeirah
            </h2>
          </div>
        </div>

        <div className="text-center text-xs md:text-sm text-[#CFCFCF] max-w-4xl mx-auto mb-8 space-y-3 px-2">
          <p>
             A standard office fit-out runs roughly 6 to 10 weeks from design approval to handover for a Golden Mile-sized unit, and longer for a full CAT A-to-CAT B office renovation in Palm Jumeirah involving MEP or structural work. The final timeline depends on scope and how quickly building/landlord approvals clear.
          </p>
          <p>
            Casa Kraft's process expands its standard six-stage framework into eight steps for commercial work:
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

      {/* 3. SECTION: Why Choose Us (Stable Image) */}
      <div className="max-w-7xl mx-auto my-[1in] pb-10 border-b border-[#2E2E2E]">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10 items-center">
          
          {/* امیج ڈیو */}
          <div className="relative h-[250px] sm:h-[300px] md:h-[380px] w-full border border-[#2E2E2E] rounded-sm overflow-hidden">
            <Image
              src="/images/office-fitout-execution-casa-kraft-dubai.webp"
              alt="Casa Kraft office fit-out execution in Dubai"
              title="Office Fit-Out Execution Dubai"
              fill
              className="object-cover"
            />
          </div>

          {/* ٹیکسٹ ڈیو */}
          <div className="flex flex-col justify-center space-y-4">
            <h2 className="font-play text-2xl md:text-3xl text-white font-normal tracking-wide">
              Why Choose Casa Kraft for Office Interior Design in Palm Jumeirah
            </h2>
            <p className="text-[#CFCFCF] text-xs md:text-sm leading-[1.65]">
              Casa Kraft is a genuine one-company, full-journey provider: design, custom joinery, and approvals, including Nakheel where the unit requires it, all sit with one in-house team instead of being split across separate firms, backed by 8+ years of experience and 50+ commercial fit-outs alongside {" "}
              <a 
                href="https://casakraftinteriors.ae/gallery" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
               200+ residential projects
              </a>
              {". "}
            </p>
            <p className="text-[#CFCFCF] text-xs md:text-sm leading-[1.65]">
              There's a physical showroom behind the claim too: Casa Kraft is based at The Curve Building, Sheikh Zayed Road, where business clients can see joinery materials and finishes in person rather than judging them from a render, the reason clients searching for the best office interior design company near Palm Jumeirah end up working with a team that also handles their villa or {" "}
              <a 
                href="https://casakraftinteriors.ae/palm-jumeirah-apartment" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
              apartment on the island
              </a>
              {". "}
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

      {/* 4. SECTION: Industry-Specific Office Interior Design (Split Text & Image) */}
      <div className="max-w-7xl mx-auto my-[1in] pb-10 border-b border-[#2E2E2E]">
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          {/* LEFT SIDE: IMAGE MATCHING TEXT HEIGHT */}
          <div className="relative w-full h-[250px] md:h-full min-h-[250px] border border-[#2E2E2E]">
            <Image 
              src="/images/industry-specific-commercial-office-design-dubai.webp" 
              alt="Industry-specific commercial office interior design in Dubai" 
              title="Industry-Specific Commercial Office Design Dubai"
              fill 
              className="object-cover" 
            />
          </div>

          {/* RIGHT SIDE: TEXT CONTENT */}
          <div className="flex flex-col justify-center">
            <h2 className="text-2xl md:text-3xl text-white font-normal mb-4">
              Industry-Specific Office Interior Design in Palm Jumeirah
            </h2>
            <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF] mb-4">
              The functions of each office are not identical; each varies according to the nature of the business. For a developer's sales office located at Golden Mile, the lifestyle must be conveyed within the first few minutes of walking in a sleek material palette, a render wall or scale models, and a closing table that feels more like a private lounge than an office. A serviced suite in one of the resort hotels in Palm Jumeirah must live up to a completely different set of standards; if the finish level at the hotel lobby is of a certain grade, then it must be replicated in the office space as well.
            </p>
            <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
              This is why office design for hotels and business centres is more oriented towards hospitality-grade joinery. Corporate office design for an established company with a headcount to plan around is its own exercise again, closer to what you'd see in Business Bay, just built into a smaller floor plate than a purpose-built tower offers. Casa Kraft treats each of these as a separate brief rather than resizing one template across all of them.
            </p>
          </div>
        </div>
      </div>

      {/* 5. SECTION: Areas We Serve (Visual Grid Cards with Images) */}
      <div className="bg-[#111111] my-[1in] py-6">
        <div className="max-w-7xl mx-auto px-0 sm:px-4">

          <div className="text-center mb-10">
            <p className="text-[10px] font-normal text-[#4e2825]/80 uppercase tracking-[0.2em] mb-1">
              LOCATIONS
            </p>
            <h2 className="font-play text-2xl md:text-4xl text-white text-center mb-3 font-normal tracking-wide">
              Areas We Service in <span className="text-white">Palm Jumeirah</span>
            </h2>

            <p className="text-[#CFCFCF] max-w-3xl mx-auto text-xs md:text-sm font-normal leading-[1.6]">
              Palm Jumeirah isn't one uniform business district where a project sits and changes the brief more than it would in a purpose-built commercial tower. Casa Kraft works across the island's real commercial pockets:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
          <p className="text-[#CFCFCF] mx-auto text-xs md:text-sm font-normal leading-[1.6] mt-10">
              Golden Mile, the main concentration of freehold office space and where most corporate and boutique fit-outs happen; The Pointe & Nakheel Mall, retail and F&B-adjacent units with back-of-house office space; Palm West Beach, beach-club and hospitality-linked fit-outs, The Crescent, resort hotels needing business centres and serviced-office suites to match; Shoreline Apartments, ground-floor commercial units along the Trunk; and The Palm Tower, a mix of hospitality and business-adjacent space at the island's center.
            </p>
        </div>
      </div>
      
      {/* 6. SECTION: Composite Experience Banner & Stats */}
      <div className="max-w-7xl mx-auto my-[1in] pb-10 border-b border-[#2E2E2E]">
        <div className="grid md:grid-cols-3 gap-4">
          {/* CALLOUT CARD */}
          <div className="bg-[#181818] border border-[#2E2E2E] p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-full bg-[#743e38] mb-4 flex items-center justify-center text-white font-bold shrink-0">
                ✓
              </div>
              <h3 className="text-white text-lg font-bold mb-2">
                Start Your Office Design Project Today!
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

          {/* MIDDLE IMAGE */}
          <div className="relative h-[250px] md:h-auto border border-[#2E2E2E]">
            <Image
              src="/images/office-design-consultation-casa-kraft-dubai.webp"
              alt="Casa Kraft office interior design consultation in Dubai"
              title="Office Design Consultation Dubai"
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
              We offer luxury office interior design and turnkey fit-out services tailored to your corporate brand, preferred styles, and workplace requirements in Palm Jumeirah.
            </p>
          </div>
        </div>

        {/* BOTTOM BANNER */}
        <div className="mt-4 bg-[#181818] border border-[#2E2E2E] p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-white text-xl font-bold">
              8+ Years Of Trusted Services
            </h3>
            <p className="text-xs text-neutral-400 mt-1">
              Completed over 200+ commercial fit-out and office interior design projects in Dubai with 100% excellence ratings.
            </p>
          </div>
          <div className="w-full md:w-1/3 h-[120px] md:h-[80px] relative border border-[#2E2E2E]">
            <Image
              src="/images/completed-luxury-office-project-palm-jumeirah.webp"
              alt="Completed luxury office interior design project in Palm Jumeirah"
              title="Completed Luxury Office Project in Palm Jumeirah"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* SECTION: Office Interior Design vs Office Renovation */}
      <div className="max-w-7xl mx-auto my-[1in] pb-10 border-b border-[#2E2E2E]">
        <div className="bg-[#181818] border border-[#2E2E2E] p-4 sm:p-8">
          <h2 className="text-2xl md:text-3xl text-white font-normal mb-4 font-play">
            Office Interior Design vs Office Renovation in Palm Jumeirah
          </h2>
          <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF] mb-8">
            Office interior design vs. renovation of offices in Dubai follows a distinct clear division that Casa Kraft maintains across commercial projects: interior design includes space planning, furnishing, and decorative finishing, whereas {" "}
              <a 
                href="https://casakraftinteriors.ae/office-renovation-dubai" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
                renovation includes structure, MEP, and civil works
              </a>
              {", "} and structural adjustments. The vast majority of Golden Mile or business center units require both integrated together, which is why Casa Kraft combines design, renovation, and fit-out into one single turnkey scope rather than treating them as separate contracts.
          </p>

          <div className="grid lg:grid-cols-12 gap-6 items-center">
            {/* Left Side: Comparison Table */}
            <div className="lg:col-span-7 overflow-x-auto w-full">
              <table className="w-full min-w-[500px] text-left border-collapse border border-[#2E2E2E] text-xs text-[#CFCFCF]">
                <thead>
                  <tr className="bg-[#222222] text-white font-play border-b border-[#2E2E2E]">
                    <th className="p-3 border-r border-[#2E2E2E]">Aspect</th>
                    <th className="p-3 border-r border-[#2E2E2E]">Interior Design & Fit-Out</th>
                    <th className="p-3">Office Renovation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2E2E2E]">
                  {renovationComparison.map((row, index) => (
                    <tr key={index} className="hover:bg-[#222222]/50 transition-colors">
                      <td className="p-3 text-white font-medium border-r border-[#2E2E2E]">{row.aspect}</td>
                      <td className="p-3 border-r border-[#2E2E2E]">{row.design}</td>
                      <td className="p-3">{row.renovation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Right Side: Image */}
            <div className="lg:col-span-5 relative h-[250px] sm:h-[340px] border border-[#2E2E2E] w-full">
              <Image
                src="/images/office-interior-design-vs-renovation-dubai.webp"
                alt="Office interior design and renovation comparison in Dubai"
                title="Office Interior Design vs Renovation Dubai"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 10. SECTION: Office Interior Design Styles */}
      <div className="max-w-7xl mx-auto my-[1in] pb-10 border-b border-[#2E2E2E]">
        <div className="grid md:grid-cols-2 gap-6 items-stretch bg-[#181818] border border-[#2E2E2E] p-4 sm:p-8">
          <div>
            <h2 className="text-xl text-white font-medium mb-2 font-play">
              Office Interior Design Styles We Create in Palm Jumeirah
            </h2>
            <p className="text-xs text-[#CFCFCF] mb-4 leading-relaxed">
              Casa Kraft designs across the full range of office styles a Palm Jumeirah business might ask for, matched to the brief rather than applied as a house style:
            </p>
            
            <div className="space-y-3 text-xs text-[#CFCFCF]">
              <div>
                <p className="font-semibold text-white">Modern Corporate</p>
                <p className="text-[#CFCFCF]/90">
                  Established teams tend to want this: clean lines, a layout built around function, finishes durable enough for daily use and sharp enough for client meetings.
                </p>
              </div>

              <div>
                <p className="font-semibold text-white">Minimalist & Scandinavian</p>
                <p className="text-[#CFCFCF]/90">
                  Light woods, neutral tones, fewer pieces chosen more carefully. Suits smaller Golden Mile floor plates especially well, where every square foot has to earn its place.
                </p>
              </div>

              <div>
                <p className="font-semibold text-white">Industrial / Loft Style</p>
                <p className="text-[#CFCFCF]/90">
                  Black-metal detailing, exposed textures, concrete-effect surfaces. More Golden Mile tenants want this now, especially in units with real architectural character worth keeping visible.
                </p>
              </div>

              <div>
                <p className="font-semibold text-white">Luxury Executive</p>
                <p className="text-[#CFCFCF]/90">
                  This is where bespoke joinery and premium stone actually pay for themselves — a private office finished to look like it belongs to someone who's been in the role a while.
                </p>
              </div>

              <div>
                <p className="font-semibold text-white">Creative / Tech / Startup Aesthetic</p>
                <p className="text-[#CFCFCF]/90">
                  Collaboration space wins out over fixed cabins here. Furniture stays modular, since the layout usually needs to change again within a year or two as the team grows.
                </p>
              </div>

              <div>
                <p className="font-semibold text-white">Hospitality-Inspired</p>
                <p className="text-[#CFCFCF]/90">
                  Resort-linked business centres on the Palm tend to expect this by default: layered lighting, premium materials, finishes that could pass for the hotel next door.
                </p>
              </div>
            </div>
          </div>
          
          <div className="relative w-full h-[250px] md:h-full min-h-[250px] border border-[#2E2E2E]">
            <Image 
              src="/images/office-interior-design-styles-palm-jumeirah.webp" 
              alt="Modern office interior design styles in Palm Jumeirah" 
              title="Office Interior Design Styles in Palm Jumeirah"
              fill 
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover" 
            />
          </div>
        </div>
      </div>

      {/* 10. SECTION: Smart Technology for Office Interior Design */}
      <div className="max-w-7xl mx-auto my-[1in] pb-10 border-b border-[#2E2E2E]">
        <div className="grid md:grid-cols-2 gap-6 items-stretch bg-[#181818] border border-[#2E2E2E] p-4 sm:p-8">
          <div>
            <h2 className="text-xl text-white font-medium mb-2 font-play">
              Smart Technology for Office Interior Design in Palm Jumeirah
            </h2>
            <p className="text-xs text-[#CFCFCF] mb-4 leading-relaxed">
              Smart office technology needs deciding at design stage, not after the joinery goes in, since most of it runs on cabling that has to sit inside a wall or under a floor before finishes close it up. Casa Kraft plans the following into most Golden Mile and business-centre fit-outs by default rather than treating it as an add-on later:
            </p>
            
            <div className="space-y-3 text-xs text-[#CFCFCF]">
              <div>
                <p className="font-semibold text-white">Smart lighting</p>
                <p className="text-[#CFCFCF]/90">
                  Scene-based control zoned by room rather than one switch for the whole floor.
                </p>
              </div>

              <div>
                <p className="font-semibold text-white">Access control</p>
                <p className="text-[#CFCFCF]/90">
                  Keycard or app-based entry, particularly relevant in shared business-centre suites where more than one company operates on the same floor.
                </p>
              </div>

              <div>
                <p className="font-semibold text-white">Video conferencing</p>
                <p className="text-[#CFCFCF]/90">
                  Camera, microphone and screen placement planned around the meeting room's actual seating layout, not bolted on afterward.
                </p>
              </div>

              <div>
                <p className="font-semibold text-white">Meeting room booking</p>
                <p className="text-[#CFCFCF]/90">
                  Integrated scheduling so shared rooms in a Golden Mile suite or business centre don't get double-booked.
                </p>
              </div>

              <div>
                <p className="font-semibold text-white">AV integration</p>
                <p className="text-[#CFCFCF]/90">
                  Centralized control for screens, audio and presentation systems in boardrooms and client-facing spaces.
                </p>
              </div>

              <div>
                <p className="font-semibold text-white">Digital displays</p>
                <p className="text-[#CFCFCF]/90">
                  Reception and wayfinding screens, useful in a shared Golden Mile building where more than one business operates on a floor.
                </p>
              </div>

              <div>
                <p className="font-semibold text-white">Smart climate control</p>
                <p className="text-[#CFCFCF]/90">
                  Zoned, app or panel-controlled air conditioning, which matters more in Palm Jumeirah's smaller floor plates than in a large tower where one central setting can serve the whole level.
                </p>
              </div>
            </div>
          </div>
          
          <div className="relative w-full h-[250px] md:h-full min-h-[250px] border border-[#2E2E2E]">
            <Image 
              src="/images/smart-office-technology-integration-dubai.webp" 
              alt="Smart office technology integration for a modern Dubai workspace" 
              title="Smart Office Technology Integration Dubai"
              fill 
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover" 
            />
          </div>
        </div>
      </div>

      {/* 8. SECTION: Common Mistakes Homeowners Make */}
      <div className="max-w-7xl mx-auto my-[1in] pb-10 border-b border-[#2E2E2E]">
        <h2 className="text-2xl md:text-3xl text-white font-normal mb-3">
          Common Office Fit-Out Mistakes in Palm Jumeirah
        </h2>
        <p className="text-xs md:text-sm text-[#CFCFCF] mb-6">
          A few mistakes come up often enough on Golden Mile and business-centre projects that they're worth naming plainly:
        </p>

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

      {/* SECTION: Commercial Landscape */}
      <div className="max-w-7xl mx-auto my-[1in] pb-10 border-b border-[#2E2E2E]">
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          {/* LEFT SIDE: CONTENT */}
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl text-white font-normal">
              Office Interior Design in Palm Jumeirah: Understanding the Commercial Landscape
            </h2>
            <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
             Whereas in cases of Business Bay, JLT, and DIFC the term "office space" implies leased floors in commercial towers, in the case of Palm Jumeirah the phrase refers to a different kind of facility. The biggest mass of freehold office spaces available on the Palm is concentrated at Golden Mile, which is an 11-building development owned by Nakheel located at the trunk of the Palm. Golden Mile therefore represents one of the clearest opportunities for {" "}
              <a 
                href="https://casakraftinteriors.ae/office-interior-design-dubai" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
               office interior design and fit-out
              </a>
              {", "} with tangible commercial units and owners who may need to adapt them to specific business requirements.
            </p>
             <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
             Post-Golden Mile, the commercial aspect of the island is represented by business centres located in hotels, serviced offices in resort hotels, small offices for sales or leasing of residential buildings, and F&B outlets located in Nakheel Mall, The Pointe and Palm West Beach. Serviced offices and business centres, by comparison, tend to prioritize efficiency and compact planning rather than the larger open layouts found in JLT towers.
            </p>
          </div>
          
          {/* RIGHT SIDE: MATCHED HEIGHT IMAGE */}
          <div className="relative w-full h-[250px] md:h-full min-h-[250px] border border-[#2E2E2E] overflow-hidden">
            <Image
              src="/images/golden-mile-commercial-office-interior-palm-jumeirah.webp"
              alt="Commercial office interior landscape in Golden Mile Palm Jumeirah"
              title="Golden Mile Commercial Office Interiors"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* SECTION: Beyond Office */}
      <div className="max-w-7xl mx-auto my-[1in] pb-10 border-b border-[#2E2E2E]">
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          {/* LEFT SIDE: CONTENT */}
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl text-white font-normal">
              Beyond Office: Retail, F&B & showroom design in palm jumeirah
            </h2>
            <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
             Commercial interior design in Palm Jumeirah island isn't limited to offices. Golden Mile's ground-floor units, along with retail space at Nakheel Mall, The Pointe and Palm West Beach, generate real demand for {" "}
              <a 
                href="https://casakraftinteriors.ae/retail-interior-design-dubai" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
               retail fit-out
              </a>
              {", "} and {" "}
              <a 
                href="https://casakraftinteriors.ae/restaurant-interior-design-dubai" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
               restaurant interior design work
              </a>
              {", "} and Casa Kraft treats all of it as one commercial capability rather than a separate business line. Showroom design and sales office design projects the small, brand-led spaces developers and agents use to sell residential units on the island draw on the same joinery and lighting expertise as a corporate office fit-out, just applied to a space built to sell rather than to work in every day.
            </p>
             <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
             Office design for small business and office design for startups share a common thread: a limited footprint that has to do more with less reception, a meeting space, and flexible workstations inside a few hundred square feet, rather than a floor built for hundreds of staff. Office design for hotels and business centres on Palm Jumeirah covers the serviced-office and business-centre suites inside the island's resort properties, where the fit-out has to match a hospitality-grade finish standard set by the hotel around it.
            </p>
          </div>
          
          {/* RIGHT SIDE: MATCHED HEIGHT IMAGE */}
          <div className="relative w-full h-[250px] md:h-full min-h-[250px] border border-[#2E2E2E] overflow-hidden">
            <Image
              src="/images/retail-fnb-showroom-design-palm-jumeirah.webp"
              alt="Retail, F&B and showroom interior design in Palm Jumeirah"
              title="Retail, F&B & Showroom Design Palm Jumeirah"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* 11. SECTION: Testimonials */}
      <TestimonialCarousel />

      {/* 12. SECTION: Frequently Asked Questions (Split Layout with Image Right) */}
      <div className="max-w-7xl mx-auto my-[1in] pb-14 border-b border-[#2E2E2E]">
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
              src="/images/office-design-consultation-faq-dubai.webp"
              alt="Office interior design consultation in Dubai"
              title="Office Design Consultation Dubai"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* 13. SECTION: Showroom & Office Design CTA (Full Backdrop Image Box) */}
      <div className="relative bg-[#181818] border border-[#2E2E2E] py-12 px-4 sm:px-6 text-center max-w-7xl mx-auto my-[1in] overflow-hidden">
        {/* Backdrop Image */}
        <div className="absolute inset-0 opacity-20">
          <Image 
            src="/images/casa-kraft-showroom-sheikh-zayed-road-dubai.webp" 
            alt="Casa Kraft showroom on Sheikh Zayed Road in Dubai" 
            title="Casa Kraft Showroom Sheikh Zayed Road"
            fill 
            className="object-cover" 
          />
        </div>

        <div className="relative z-10">
          <h2 className="text-2xl md:text-3xl text-white font-play mb-4">
            Ready to Design Your Office in Palm Jumeirah?
          </h2>

          <p className="text-xs md:text-sm text-[#CFCFCF] max-w-3xl mx-auto mb-4 leading-relaxed">
            If you've read this far, you've probably already got a good sense of what your office needs; you just need someone actually to build it. That's the part Casa Kraft handles from here: one team for design, joinery, and approvals, so you're not chasing three different companies to get one office finished.
          </p>

          <p className="text-xs md:text-sm text-[#CFCFCF] max-w-3xl mx-auto mb-6 leading-relaxed">
            Whether it's a Golden Mile suite that needs a full CAT A-to-CAT B fit-out, a business-centre floor at one of the Crescent hotels, or a small sales office that just needs to look the part,
            and we'll walk the site with you before putting anything on paper. No pressure, no commitment, just a straight look at what the space needs and what it'll take to get there.
          </p>

          <div className="pt-6 border-t border-[#2E2E2E] max-w-3xl mx-auto">
            <p className="text-xs md:text-sm text-[#CFCFCF] mb-2">
              <span className="text-white font-medium">Call or WhatsApp:</span> +971 58 602 3677 | <span className="text-white font-medium">Landline:</span> +971 4 420 8855 | <span className="text-white font-medium">Email:</span> info@casakraft.ae
            </p>
            <p className="text-xs md:text-sm text-[#CFCFCF]">
              <span className="text-white font-medium">Showroom:</span> The Curve Building, Showroom G11, Sheikh Zayed Service Road, Dubai, UAE.
            </p>
          </div>
        </div>
      </div>

    </section>
  );
};

export default DProjects;