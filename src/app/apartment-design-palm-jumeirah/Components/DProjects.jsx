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
        "Casa Kraft Interiors transformed our apartment into a stylish and comfortable home. The attention to detail and quality of the finishes truly exceeded our expectations.",
      author: "Rajesh Patel, Business Bay",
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
  { id: '01', title: 'Step 1 – Discovery & Consultation ', desc: 'Every project starts with understanding budget, lifestyle, and functional requirements, since the process works best when the concept is built around how the client actually lives, not a generic template.' },
  { id: '02', title: 'Step 2 – Concept Development', desc: 'Casa Kraft designers produce spatial plans, mood boards, and full 3D renderings so the client can visualize the apartment and make real decisions before ordering anything.' },
  { id: '03', title: 'Step 3 – Quality Material Selection', desc: 'Materials, finishes, furnishings, lighting, and fabrics get chosen to match the agreed design style, with space planning confirmed alongside material choices rather than after them.' },
  { id: '04', title: 'Step 4 – Execution & Fit-Out', desc: 'Project managers, craftsmen, and fit-out specialists carry out the plan, from civil work through joinery installation, to a consistent quality standard.' },
  { id: '05', title: 'Step 5 – Final Handover', desc: 'A full inspection catches anything that needs adjusting before the apartment is handed over complete.' },
  ];

const serviceAreas = [
  { title: "Dubai Marina", link: "/interior-design-dubai-marina" },
  { title: "Damac Hills", link: "/interior-design-company-damac-hills" },
  { title: "Business Bay", link: "/interior-design-company-business-bay" },
  { title: "Palm Jumeirah", },
  { title: "Bluewaters Dubai", link: "/interior-design-bluewaters-dubai" },
  { title: "Dubai Creek Harbour", link: "/interior-design-dubai-creek-harbour" },
];

const faqs = [
  {
  question: "How much does apartment interior design cost in Palm Jumeirah?",
  answer: (
    <>
      Cost depends on the apartment's size, style of design, material choices, and the amount of fit-out work involved. Typical Palm Jumeirah market ranges run from AED 40,000-120,000 for a studio up to AED 300,000+ for a full turnkey 3-bedroom or{" "}
      <a 
        href="https://casakraftinteriors.ae/penthouse-interior-design-palm-jumeirah" 
        className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
      >
        penthouse fit-out
      </a>
      , depending on finish level and how much joinery and layout work is involved. Book a walkthrough for an exact quote rather than a broad estimate. The consultation is complimentary once you confirm your project with us.
    </>
  ),
},
  {
    question: "Who is the best apartment interior design company in Palm Jumeirah?",
    answer:
      "Casa Kraft Interiors has 8+ years of experience and 200+ residential projects, with in-house design, joinery, and approvals handled under one roof, a full-service alternative to coordinating separate designers and contractors yourself.",
  },
  {
    question: "How long does apartment interior design take in Palm Jumeirah?",
    answer:
      "Most apartment interior design and renovation projects run 4 to 8 weeks, depending on size, scope, and how much fit-out work is included alongside the design itself.",
  },
  {
    question: "What is included in apartment interior design in Palm Jumeirah?",
    answer:
      "Space planning, custom joinery, materials and furniture selection, and fit-out execution, with approvals handled in-house where structural or electrical work is involved.",
  },
  {
    question: "Do I need building management approval or a NOC to renovate my apartment in Palm Jumeirah?",
    answer:
      "Cosmetic changes furniture, lighting, paint, soft furnishings- rarely need approval. Anything touching plumbing, electrical routing, or load-bearing walls typically requires a No Objection Certificate from building management first. We handle this submission as part of the turnkey process.",
  },
  {
    question: "Can you design a rented apartment, or only owned units?",
    answer:
      "Yes. We can design both rented and owner-occupied apartments, subject to the landlord and building management requirements. We'll flag anything that needs landlord approval before work starts.",
  },
  {
    question: "Can you design small apartments in Palm Jumeirah?",
    answer:
      "Yes. Our designers optimize available space in small units through clever layout, multi-functional furniture, and space-saving storage systems see our dedicated studio apartment interior design page for more detail.",
  },
  {
    question: "Do you offer smart home integration as part of apartment design?",
    answer:
      "Yes, lighting scenes, scheduled climate control, motorized blinds, and video intercom integration are specified at the concept stage so wiring is planned before joinery goes in, rather than retrofitted afterward.",
  },
  {
    question: "Do you provide custom furniture for apartments in Palm Jumeirah?",
    answer:
      "Yes. Using our own joinery workshop, we design and produce custom wardrobes, kitchen units, TV units, and storage sized to your specific apartment.",
  },
];

const DProjects = () => {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="bg-[#111111] text-[#CFCFCF] px-4 sm:px-10 md:px-16 lg:px-20 py-8 font-play overflow-x-hidden">
      
{/* 1. SECTION: Concept & Brand Development */}
<div className="max-w-7xl mx-auto my-[0.5in] pb-10 border-b border-[#2E2E2E]">
  <div className="grid md:grid-cols-2 gap-8 items-center">
    
    {/* TEXT CONTAINER (LEFT SIDE) */}
    <div className="space-y-4">
      <h2 className="text-2xl md:text-3xl text-white font-normal">
        Why Trust Casa Kraft with Your Apartment Design
      </h2>
      <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
        Casa Kraft is a licensed apartment interior design contractor in Palm Jumeirah and a genuine one-company, full-journey provider. Designing, joinery, fit-out coordination, and approval assistance are all handled by one internal team instead of being divided among separate companies. There's also a physical showroom to back it up: Casa Kraft is a {" "}
        <a 
          href="https://www.google.com/search?kgmid=/g/11yql27kgy&hl=en-PK&q=Interior+Design+Company+in+Dubai+-+Casa+Kraft+Interiors&shem=epsd1,ltae,rimspwouoe&shndl=30&source=sh/x/loc/osrp/m5/1&kgs=e586e786a2d665fb&utm_source=epsd1,ltae,rimspwouoe,sh/x/loc/osrp/m5/1" 
          className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
        >
          showroom-based interior design company in Palm Jumeirah
        </a>
        {""}, based at The Curve Building, Sheikh Zayed Road, where clients can see materials and finishes in person instead of judging them from a render. That combination is what makes Casa Kraft one of the best apartment interior design companies in Palm Jumeirah for anyone who wants to hire an apartment interior designer without coordinating multiple vendors themselves.
      </p>
    </div>

    {/* IMAGE CONTAINER (RIGHT SIDE) */}
    <div className="relative h-[250px] sm:h-[320px] w-full border border-[#2E2E2E]">
      <Image
        src="/images/bulgari-5.png"
        alt="bulgari-5"
        fill
        className="object-cover"
      />
    </div>

  </div>
</div>
     {/* SECTION: Modern Styles, Materials & Trends */}
<div className="max-w-7xl mx-auto my-[0.5in] pb-10 border-b border-[#2E2E2E]">
  <div className="grid md:grid-cols-2 gap-8 items-stretch">
    
    {/* IMAGE CONTAINER (LEFT SIDE - MATCHES TEXT HEIGHT) */}
    <div className="relative w-full h-full min-h-[300px] border border-[#2E2E2E]">
      <Image
        src="/images/modern-contemporary-apartment-design-palm-jumeirah.webp"
        alt="Modern contemporary open-plan apartment interior in Palm Jumeirah"
        title="Modern Contemporary Apartment Design Palm Jumeirah"
        fill
        className="object-cover"
      />
    </div>

    {/* TEXT CONTAINER (RIGHT SIDE) */}
    <div className="space-y-4 flex flex-col justify-center">
      <h2 className="text-2xl md:text-3xl text-white font-normal">
        Modern Styles, Materials & Trends for Palm Jumeirah Apartment Interiors
      </h2>
      <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
        The selection of materials and styling of each apartment gives character to the apartments while expressing the taste of the owners. In Casa Kraft, these aspects are treated as an integral part of the design process.
      </p>
      
      <div className="space-y-2 pt-1">
        <h3 className="text-sm md:text-base text-white font-medium">
          Modern & Contemporary Apartment Interiors:
        </h3>
        <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
          Apartment interior designs are both modern and contemporary, preferring clean lines and practicality; however, they are different in terms of design style. Modern design styles include clean geometry and minimal decoration. Contemporary design is looser and shifts with current taste, which is also why it tends to age faster than a true modern scheme.
        </p>
      </div>

      <div className="space-y-2 pt-1">
        <h3 className="text-sm md:text-base text-white font-medium">
          Minimalist Apartment Design
        </h3>
        <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
          Minimalist apartment design features fewer items of higher quality rather than an abundance of items and looks good from either side. Interior design based on the Majlis tradition is a realistic and unique requirement in the Palm Jumeirah. The concept of a majlis-inspired interior design involves seating that is low and well-proportioned to look inward, along with lavish fabrics and a greater diversity of materials.
        </p>
      </div>
    </div>

  </div>
</div>
      {/* 2. SECTION: Process */}
<div className="max-w-7xl mx-auto my-[0.5in] bg-black border border-[#2E2E2E] py-8 px-4">
  {/* Top Banner Image */}
  <div className="relative w-full h-[120px] mb-6 border-b border-[#2E2E2E] overflow-hidden">
    <Image
      src="/images/apartment-interior-design-concept-materials.webp"
      alt="Interior design concept, 3D visualisation and material selection for a luxury apartment"
      title="Apartment Interior Design Concept and Materials"
      fill
      className="object-cover"
    />
    <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-2 text-center">
      <h2 className="font-play text-lg sm:text-xl md:text-2xl text-white tracking-wide">
        Our Design & Execution Process for Palm Jumeirah Apartments 
      </h2>
    </div>
  </div>

  {/* 5 ITEMS IN A SINGLE LINE (GRID) */}
  <div className="px-2 sm:px-4">
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {krSteps.slice(0, 5).map((step) => (
        <div key={step.id} className="flex flex-col items-center text-center">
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
      ))}
    </div>
  </div>
</div>

     
{/* SECTION 1: Hero / Main Visual */}
<div className="max-w-7xl mx-auto pb-10 border-b border-[#2E2E2E] my-[0.5in]">
  <div className="grid md:grid-cols-2 gap-8 items-stretch">
    {/* LEFT SIDE: CONTENT */}
    <div className="space-y-4">
      <h2 className="text-2xl md:text-3xl text-white font-normal">
        Why Apartment Interior Design Matters in Palm Jumeirah
      </h2>
      <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
        Apartments in Palm Jumeirah come with fixed structural layouts, building requirements, and space limitations that need to be considered before design or fit-out begins. Good interior design works within those constraints rather than fighting them.
      </p>
      <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
        The right space plan can improve circulation, storage, furniture proportions, lighting, and the relationship between living areas and the apartment's views. For owners, it can create a more functional and refined home; for landlords and tenants, the design also needs to respect building and lease requirements.
      </p>
    </div>
    
    {/* RIGHT SIDE: MATCHED HEIGHT IMAGE */}
    <div className="relative w-full h-[250px] md:h-full min-h-[250px] border border-[#2E2E2E] overflow-hidden">
      <Image
        src="/images/palm-jumeirah-apartment-interior-sea-view.webp"
        alt="Luxury Palm Jumeirah apartment living area designed around panoramic sea views"
        title="Palm Jumeirah Apartment Interior With Sea View"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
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
        Communities We Serve
      </h2>

      <p className="text-[#CFCFCF] text-xs md:text-sm leading-[1.65]">
        Casa Kraft delivers the best interior design services across Dubai's leading residential communities, including Palm Jumeirah, Damac Hills, Bluewaters Dubai, Dubai Marina, Business Bay and Dubai Creek Harbour. Our team manages approvals from authorities such as Nakheel, Emaar, Trakhees, and Dubai Municipality, ensuring a smooth project from start to finish. We create contemporary, minimalist, Moroccan-style, and classic Arabic interiors, tailoring every design to the community, property, and client's vision.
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
          Start Your Apartment Design Project Today!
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

    {/* MIDDLE IMAGE: Luxury Apartment Interior */}
    <div className="relative h-[250px] md:h-auto border border-[#2E2E2E]">
      <Image
        src="/images/citywalk-1.png"
        alt="citywalk-1"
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
        We offer luxury apartment interior design and turnkey fit-out services tailored to your lifestyle, preferred styles, and living requirements in Palm Jumeirah.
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
        src="/images/citywalk-2.png"
        alt="citywalk-2"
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
        Types of Apartments We Design
      </h2>
      <p className="text-xs sm:text-sm text-[#CFCFCF] leading-relaxed">
        Dubai's apartment market spans a wide range of layouts, and each type comes with different design priorities:
      </p>
    </div>

    {/* OVERLAY HOVER FADE GRID */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      
      {/* 1. Studio Apartments */}
      <div className="relative min-h-[240px] border border-[#2E2E2E] overflow-hidden rounded-sm group cursor-pointer">
        <Image 
          src="/images/small-apartment-interior-design-dubai.webp" 
          alt="Space-efficient luxury interior design for a compact Dubai apartment"
          title="Small Apartment Interior Design Dubai" 
          fill 
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-black/80 p-5 transition-opacity duration-500 group-hover:opacity-0 flex flex-col justify-end">
          <h3 className="font-semibold text-white text-sm sm:text-base font-play mb-1.5 flex items-center gap-2">
            Studio Apartments
          </h3>
          <p className="text-[11px] sm:text-xs text-[#CFCFCF] leading-relaxed">
            Living, sleeping, and kitchen in one open zone; the priority is multi-functional furniture and clear visual zoning
          </p>
        </div>
      </div>

      {/* 2. 1BHK Apartments */}
      <div className="relative min-h-[240px] border border-[#2E2E2E] overflow-hidden rounded-sm group cursor-pointer">
        <Image 
          src="/images/ba-2.png" 
          alt="ba-2"
           
          fill 
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-black/80 p-5 transition-opacity duration-500 group-hover:opacity-0 flex flex-col justify-end">
          <h3 className="font-semibold text-white text-sm sm:text-base font-play mb-1.5 flex items-center gap-2">
            1BHK Apartments
          </h3>
          <p className="text-[11px] sm:text-xs text-[#CFCFCF] leading-relaxed">
             One separate bedroom, common for couples and young professionals; The availability of storage space and an adaptable second-use area, which could be either a guest area or a home office, are usually the key features.
          </p>
        </div>
      </div>

      {/* 3. 2BHK Apartments */}
      <div className="relative min-h-[240px] border border-[#2E2E2E] overflow-hidden rounded-sm group cursor-pointer">
        <Image 
          src="/images/nba-5.png" 
          alt="nba-5"
          fill 
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-black/80 p-5 transition-opacity duration-500 group-hover:opacity-0 flex flex-col justify-end">
          <h3 className="font-semibold text-white text-sm sm:text-base font-play mb-1.5 flex items-center gap-2">
           2BHK Apartments
          </h3>
          <p className="text-[11px] sm:text-xs text-[#CFCFCF] leading-relaxed">
           They are meant for the family and will do well when there is good zoning of areas meant for the kids, for guests, and for the family members.
          </p>
        </div>
      </div>

      {/* 4. 3BHK Apartments */}
      <div className="relative min-h-[240px] border border-[#2E2E2E] overflow-hidden rounded-sm group cursor-pointer">
        <Image 
          src="/images/citywalk-6.png" 
          alt="citywalk-6"
          
          fill 
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-black/80 p-5 transition-opacity duration-500 group-hover:opacity-0 flex flex-col justify-end">
          <h3 className="font-semibold text-white text-sm sm:text-base font-play mb-1.5 flex items-center gap-2">
            3BHK Apartments
          </h3>
          <p className="text-[11px] sm:text-xs text-[#CFCFCF] leading-relaxed">
            They suit bigger families and have either a room for the maid or a study room.
          </p>
        </div>
      </div>

      {/* 5. Penthouses */}
      <div className="relative min-h-[240px] border border-[#2E2E2E] overflow-hidden rounded-sm group cursor-pointer">
        <Image 
          src="/images/luxury-penthouse-interior-palm-jumeirah.webp" 
          alt="Luxury penthouse interior in Palm Jumeirah with panoramic Dubai views"
          title="Luxury Penthouse Interior Palm Jumeirah" 
          fill 
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-black/80 p-5 transition-opacity duration-500 group-hover:opacity-0 flex flex-col justify-end">
          <h3 className="font-semibold text-white text-sm sm:text-base font-play mb-1.5 flex items-center gap-2">
            Penthouses
          </h3>
          <p className="text-[11px] sm:text-xs text-[#CFCFCF] leading-relaxed">
           Larger floor plates, often with a terrace or double-height ceiling; the design opportunity is usually a statement living area and indoor-outdoor flow
          </p>
        </div>
      </div>

      {/* 6. Duplex Apartments */}
      <div className="relative min-h-[240px] border border-[#2E2E2E] overflow-hidden rounded-sm group cursor-pointer">
        <Image 
          src="/images/pjv-2.png" 
          alt="pjv-2"
          
          fill 
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-black/80 p-5 transition-opacity duration-500 group-hover:opacity-0 flex flex-col justify-end">
          <h3 className="font-semibold text-white text-sm sm:text-base font-play mb-1.5 flex items-center gap-2">
            Duplex Apartments
          </h3>
          <p className="text-[11px] sm:text-xs text-[#CFCFCF] leading-relaxed">
           two internal levels connected by a staircase; the staircase becomes a design feature, and zoning typically splits social space downstairs from private space upstairs.
          </p>
        </div>
      </div>

    </div>

  </div>
</div>



     {/* SECTION: Design Mistakes to Avoid */}
<div className="max-w-7xl mx-auto my-[0.5in] pb-10 border-b border-[#2E2E2E]">
  <div className="space-y-6">
    <h2 className="text-2xl md:text-3xl text-white font-normal border-b border-[#2E2E2E] pb-3">
      Design Mistakes to Avoid in Palm Jumeirah Apartments
    </h2>

    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* MISTAKE 1 */}
      <div className="bg-[#181818] border border-[#2E2E2E] p-5 flex flex-col justify-between hover:border-[#743e38] transition-colors duration-300">
        <div>
          
          <h3 className="text-sm md:text-base text-white font-medium mb-2">
            Splitting design and execution across separate providers
          </h3>
          <p className="text-xs text-[#CFCFCF] leading-relaxed">
            Coordinating a designer and a separate contractor yourself often creates mismatched expectations and unclear accountability if something goes wrong.
          </p>
        </div>
      </div>

      {/* MISTAKE 2 */}
      <div className="bg-[#181818] border border-[#2E2E2E] p-5 flex flex-col justify-between hover:border-[#743e38] transition-colors duration-300">
        <div>
         
          <h3 className="text-sm md:text-base text-white font-medium mb-2">
            Starting fit-out work before building approval is confirmed
          </h3>
          <p className="text-xs text-[#CFCFCF] leading-relaxed">
            Most Dubai apartment buildings require developer or management NOC before partition, flooring, or electrical work begins; skipping this step is a common source of costly delay.
          </p>
        </div>
      </div>

      {/* MISTAKE 3 */}
      
<div className="bg-[#181818] border border-[#2E2E2E] p-5 flex flex-col justify-between hover:border-[#743e38] transition-colors duration-300">
        <div>
          
          <h3 className="text-sm md:text-base text-white font-medium mb-2">
            Choosing furniture sized for a villa, not an apartment
          </h3>
          <p className="text-xs text-[#CFCFCF] leading-relaxed">
            Ceiling height and room proportions in most Dubai apartments don't match villa-scale furniture; scale has to match the actual unit.
          </p>
        </div>
      </div>
      {/* MISTAKE 4 */}

      <div className="bg-[#181818] border border-[#2E2E2E] p-5 flex flex-col justify-between hover:border-[#743e38] transition-colors duration-300">
        <div>
          
          <h3 className="text-sm md:text-base text-white font-medium mb-2">
            Skipping professional space planning
          </h3>
          <p className="text-xs text-[#CFCFCF] leading-relaxed">
            Dubai apartments rarely have spare square footage to absorb a layout mistake once furniture is already in place.
          </p>
        </div>
      </div>
      

      {/* MISTAKE 5 */}
      
<div className="bg-[#181818] border border-[#2E2E2E] p-5 flex flex-col justify-between hover:border-[#743e38] transition-colors duration-300">
        <div>
          
          <h3 className="text-sm md:text-base text-white font-medium mb-2">
            Underestimating joinery lead times
          </h3>
          <p className="text-xs text-[#CFCFCF] leading-relaxed">
            Custom wardrobes, kitchen units, and storage take longer to produce than off-the-shelf furniture; planning for it late in the project pushes back the whole timeline.
          </p>
        </div>
      </div>
      {/* MISTAKE 6 */}
      <div className="bg-[#181818] border border-[#2E2E2E] p-5 flex flex-col justify-between hover:border-[#743e38] transition-colors duration-300">
        <div>
          
          <h3 className="text-sm md:text-base text-white font-medium mb-2">
            Furnishing before finalizing the layout
          </h3>
          <p className="text-xs text-[#CFCFCF] leading-relaxed">
            Buying furniture before the space plan is locked almost always wastes room that proper planning would have used better.
          </p>
        </div>
      </div>
    </div>
  </div>
</div>
{/* 1. SECTION: Concept & Brand Development */}
<div className="max-w-7xl mx-auto my-[0.5in] pb-10 border-b border-[#2E2E2E]">
  <div className="grid md:grid-cols-2 gap-8 items-stretch">
    
    {/* TEXT CONTAINER (LEFT SIDE) */}
    <div className="space-y-4 flex flex-col justify-center">
      <h3 className="text-2xl md:text-3xl text-white font-normal">
        Apartment Interior Design vs. Renovation
      </h3>
      <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
        Apartment Design & Renovation Services: Two Often Confused Concepts. Interior Design deals with the layout, furnishings, finishes, and overall styling of the apartment, whereas {" "}
              <a 
                href="https://casakraftinteriors.ae/apartment-renovation" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
            apartment Renovation
              </a>
              {" "} includes structural and building systems modifications. So while choosing between them can be a difficult task, understanding the difference will help you to set the right budget for your project right away.
      </p>
    </div>

    {/* IMAGE CONTAINER (RIGHT SIDE - MATCHES TEXT HEIGHT) */}
    <div className="relative w-full h-full min-h-[180px] border border-[#2E2E2E]">
      <Image
        src="/images/modern-vs-contemporary-apartment-interior-design.png"
        alt="modern-vs-contemporary-apartment-interior-design"
        fill
        className="object-cover"
      />
    </div>

  </div>
</div>
      {/* 11. SECTION: Testimonials */}
      <TestimonialCarousel />

      {/* 12. SECTION: Frequently Asked Questions */}
<div className="max-w-7xl mx-auto my-[0.5in] pb-14 border-b border-[#2E2E2E]">
  <h2 className="font-play text-2xl md:text-3xl text-white mb-6 border-b border-[#2E2E2E] pb-3">
    Frequently Asked Questions
  </h2>
  <div className="grid md:grid-cols-2 gap-10 items-stretch">
    <div>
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
        src="/images/designing-the-perfect-modern-apartment-interior.png"
        alt="designing-the-perfect-modern-apartment-interior"
        title="Designing The Perfect Modern Apartment Interior"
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
      src="/images/luxury-apartment-palm-jumeirah-golden-hour.webp" 
      alt="Luxury Palm Jumeirah apartment interior overlooking the Dubai coastline at golden hour" 
      title="Luxury Apartment Interior Palm Jumeirah Dubai"
      fill 
      className="object-cover" 
    />
  </div>

  <div className="relative z-10">
    <h2 className="text-2xl md:text-3xl text-white font-play mb-4">
      Ready To Design Your Apartment?
    </h2>

    <p className="text-xs md:text-sm text-[#CFCFCF] max-w-3xl mx-auto mb-4 leading-relaxed">
      Casa Kraft Interior Design & Renovation brings 8+ years of experience and 200+ residential projects to every apartment interior design project in Palm Jumeirah. Visit our Sheikh Zayed Road showroom or browse our portfolio of 200+ residential projects, then {" "}
              <a 
                href="https://casakraftinteriors.ae/contact-us" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
             book a free consultation
              </a>
              {" "} to hire an apartment interior designer in Dubai and get a detailed quote for your project.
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