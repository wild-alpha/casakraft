'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const TestimonialCarousel = () => {
  const testimonials = [
    {
      quote:
        "Casa Kraft Interiors has made our villa into a luxury house that mirrors our way of life. Every step of the process from the first conception to the final installation has been managed by their team with professionalism. We love our interiors created by Casa Kraft Interiors. I would definitely recommend them for any villa interior design project in Dubai.",
      author: "Mariam Al Dhaheri",
    },
    {
      quote:
        "It was really amazing to work with Casa Kraft Interiors. They knew what we wanted and made our villa look like a luxurious and comfortable house. The whole process went well, and we got results that exceeded our expectations.",
      author: "Aisha Al Hammadi",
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
      className="relative max-w-4xl mx-auto my-24 px-4 sm:px-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative bg-[#121212] border border-[#2E2E2E] p-5 sm:p-10 rounded-none space-y-6 shadow-2xl">
        <div className="text-center">
          <p className="text-[11px] font-light text-[#4e2825] uppercase tracking-[0.25em] mb-1">
            TESTIMONIALS
          </p>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-serif text-white font-normal">
            What Our Villa Clients Say
          </h2>
        </div>

        <div
          style={{ minHeight: "120px" }}
          className="text-center flex flex-col justify-center items-center"
        >
          <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-light italic">
            “{testimonials[idx].quote}”
          </p>

          <div className="mt-4 text-white font-serif text-xs sm:text-sm md:text-base font-normal">
            — {testimonials[idx].author}
          </div>
        </div>

        <div className="flex items-center justify-center gap-6">
          <button
            onClick={() => change(idx - 1)}
            className="w-9 h-9 rounded-full border border-[#2E2E2E] text-white flex items-center justify-center text-lg hover:bg-[#2E2E2E] transition"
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
            className="w-9 h-9 rounded-full border border-[#2E2E2E] text-white flex items-center justify-center text-lg hover:bg-[#2E2E2E] transition"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
};

const krSteps = [
  { id: '01', title: 'Step 1 – Inquiry & Understanding', desc: 'We receive your query through phone calls, WhatsApp, or even the contact form on our website. You tell us your needs, vision, and timelines.' },
  { id: '02', title: 'Step 2 – Free Site Visit', desc: 'Our team of interior designers visits your villa, measures and assesses your villa space along with architectural considerations.' },
  { id: '03', title: 'Step 3 – Free 3D Design Concept', desc: 'We present a unique 3D design concept that gives you a clear picture of how the design will appear in your villa before investing.' },
  { id: '04', title: 'Step 4 – Quotation', desc: 'You get a detailed and clear quotation that states what is involved in the entire work.' },
  { id: '05', title: 'Step 5 – NOC & Authority Approvals', desc: 'Our team manages all permissions from relevant Dubai authorities.' },
  { id: '06', title: 'Step 6 – Execution & Handover', desc: 'Our team of experts executes the entire process, keeping in touch with you every step of the way. Your villa becomes your dream home as shown in the 3D designs.' },
];

const timelineStages = [
  { stage: 'Initial Consultation', time: '1 day' },
  { stage: 'Site Visit & Measurements', time: '1–2 days' },
  { stage: 'Concept Design & Mood Board', time: '3–5 days' },
  { stage: '3D Design & Space Planning', time: '1–2 weeks' },
  { stage: 'Material & Furniture Selection', time: '1–2 weeks' },
  { stage: 'Final Design Approval', time: '2–5 days' },
  { stage: 'Authority Approvals (if required)', time: '1–3 weeks' },
  { stage: 'Custom Joinery Manufacturing', time: '3–6 weeks' },
  { stage: 'Interior Fit-Out & Installation', time: '4–10 weeks' },
  { stage: 'Final Inspection & Handover', time: '2–5 days' },
];

const timelineTypes = [
  { type: 'Single-Room Interior Design', time: '2–4 weeks' },
  { type: 'Multiple-Room Interior Design', time: '6–10 weeks' },
  { type: 'Complete Villa Interior Design', time: '10–20 weeks' },
];

const pricingData = [
  { scope: 'Single-Room Refresh', included: 'One room (e.g. majlis-only or kitchen-only) — design, materials, furniture', cost: '25,000 – 60,000' },
  { scope: 'Multi-Room Package', included: 'Selected rooms (e.g. living + dining + bedrooms) under one design concept', cost: '80,000 – 200,000' },
  { scope: 'Full-Villa Turnkey', included: 'Every room — living, bedrooms, kitchen, bathrooms, majlis, outdoor, pool styling', cost: '350,000 – 900,000+' },
  { scope: 'Add-On Services', included: 'Custom joinery, lighting design, 3D rendering, approvals handling', cost: '5,000 – 40,000 per item' },
];

const comparisons = [
  { aspect: 'Scope', interior: 'Layout, furniture, finishes, and styling within the existing structure', renovation: 'Structural changes , walls, plumbing, electrical, or layout modification' },
  { aspect: 'Structural work', interior: 'Not included', renovation: 'Included' },
  { aspect: 'Typical trigger', interior: 'New villa furnishing, style refresh, or handover styling', renovation: 'Outdated layout, damage, or a major structural upgrade' },
  { aspect: 'Approvals needed', interior: 'Minimal — limited to specific fit-out elements where applicable', renovation: 'Dubai Municipality, Trakhees, DDA, Nakheel, or Emaar as applicable' },
  { aspect: 'Typical timeline', interior: 'Shorter — varies by room count and material lead times', renovation: 'Longer  varies by scope of structural work' },
  { aspect: 'Best suited for', interior: 'New villa owners, handover styling, room-by-room refreshes', renovation: 'Villas needing structural or layout changes before restyling' },
];

const challenges = [
  "Limited storage space with no room for basic needs.",
  "Poor space planning hampers usability.",
  "Outdated interiors that do not match your present-day life.",
  "Insufficient natural and artificial light.",
  "Small spaces that feel constricted or isolated.",
  "Inefficient kitchen designs that do not have sufficient space for work.",
  "Lack of storage space in bathrooms.",
  "Non-uniform finishes and materials within the interior of the house.",
  "Difficulties in coordinating different contractors working on the job.",
  "Project delays due to a lack of proper project management.",
];

const mistakes = [
  { title: "Choose Style Over Function", desc: "The best home design not only looks good but also helps you carry out your activities without any difficulty.", img: "/images/vl-3.png" },
  { title: "Ignore Storage Requirements", desc: "Inadequate storage space can cause your house to look untidy and messy. Smart storage is our hallmark for all rooms.", img: "/images/lack-of-storage-interior-design-mistake.jpeg" },
  { title: "Select Materials Before Conceptualization", desc: "It is best to select materials after having a concept in mind.", img: "/images/selecting-materials-without-concept-mistake.jpeg" },
  { title: "Neglect Lighting", desc: "Lighting plays an important role in creating a cozy and welcoming environment. Proper lighting adds warmth to spaces.", img: "/images/ehv-3.png" },
  { title: "Hiring Multiple Contractors", desc: "Having different designers, joiners, and contractors for each activity can result in confusion and delays. Our turnkey solution takes care of everything.", img: "/images/ehv-4.png" },
];

const serviceAreas = [
  { title: "Palm Jumeirah", link: "/interior-design-palm-jumeirah" },
  { title: "Dubai Marina", link: "/interior-design-dubai-marina" },
  { title: "Damac Hills", link: "/interior-design-company-damac-hills" },
  { title: "Business Bay", link: "/interior-design-company-business-bay" },
  { title: "Downtown Dubai", link: "/interior-design-downtown-dubai" },
  { title: "Bluewaters Dubai", link: "/interior-design-bluewaters-dubai" },
  { title: "Dubai Creek Harbour" , link: "/interior-design-dubai-creek-harbour"},
];

const faqs = [
  { question: 'How much does villa interior design in Dubai cost?', answer: 'Cost depends on villa size, material grade, and how many rooms are in scope. Casa Kraft issues an itemized quote after the site visit and 3D design stage rather than a flat rate — book a free consultation for a tailored budget.' },
  { question: 'Who is the best villa interior design company near me in Dubai?', answer: 'Casa Kraft Interior Design & Renovation is a Dubai-based interior design company with 8+ years, 200+ residential projects, and in-house design, approvals, and execution under one contract — request a free consultation to compare scope and pricing directly.' },
  { question: 'How long does villa interior design take in Dubai?', answer: 'Timeline depends on villa size and scope of rooms included — confirm current project timelines with Casa Kraft directly, as duration varies between a single-room refresh and a full villa turnkey package.' },
  { question: 'What are the latest villa interior design trends for 2026 in Dubai?', answer: 'The top 2026 villa trends in Dubai include warm minimalism in sand and taupe tones, smart home integration with AI lighting and voice control, and biophilic design using indoor plants and natural stone. Other emerging trends include curved architecture, statement marble feature walls, and sustainable materials for luxury eco-friendly villas.' },
  { question: "What's the difference between villa interior design and villa renovation?", answer: 'Villa interior styling focuses on layout, furniture, finishes, and styling within the existing structure; villa renovation includes structural changes such as layout modifications, plumbing, or electrical work. Casa Kraft offers both under one company.' },
  { question: 'Can Casa Kraft handle Dubai Municipality and Trakhees approvals for villa interior design?', answer: 'Yes. Casa Kraft handles Dubai Municipality, Dubai Civil Defence, Trakhees, DDA, Nakheel, and Emaar approvals in-house, so villa owners do not need to coordinate authority sign-off separately from the design and fit-out team.' },
  { question: 'Is it worth hiring a professional interior designer for a villa in Dubai?', answer: 'For full villa projects spanning multiple rooms, a professional team consolidates design, approvals, and execution into one schedule and one point of contact, which typically reduces coordination delays compared to managing several contractors independently.' },
  { question: 'What should I expect during a villa design consultation?', answer: 'The initial consultation covers villa size, style direction, and budget range, followed by a site visit and measurement stage before any 3D design or material selection begins.' },
];

const DProjects = () => {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="bg-[#111111] text-[#CFCFCF] px-4 sm:px-8 md:px-12 lg:px-20 font-play overflow-x-hidden space-y-24 py-15">

      {/* 1. SECTION: Premium Materials (Image Right) */}
      <div className="max-w-7xl mx-auto border-b border-[#2E2E2E] pb-24">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl md:text-3xl text-white font-normal">
              Premium Materials We Use for Villa Interiors
            </h2>
            <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
              Exceptional interior spaces can only be created using superior materials. In Casa Kraft Interior Design & Renovation, we carefully source premium materials that are durable yet elegant. 
            </p>
            <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
              We offer you the chance to choose from a variety of natural stones such as marble, porcelain tiles, engineered wooden floors, solid wooden flooring, quartz and granite countertops, decorative wall panels, luxury wall coverings, micro cement finishes, high-grade paints, glass and metals, and upholstery fabrics, depending on your preferred style and budget. Every material is selected to complement the overall design while delivering long-lasting performance and a refined finish throughout your home.
            </p>
          </div>
          <div className="relative h-[240px] sm:h-[320px] w-full border border-[#2E2E2E]">
            <Image
              src="/images/luxury-interior-materials-dubai.jpeg"
              alt="Premium villa interior materials including marble, hard wood, and luxury fabrics by Casa Kraft Dubai"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* 2. SECTION: 6-Step Process Bar (Includes Top Banner Image) */}
      <div className="max-w-7xl mx-auto bg-black border border-[#2E2E2E] py-8 px-4 sm:px-6">
        <div className="relative w-full h-[100px] sm:h-[120px] mb-6 border-b border-[#2E2E2E] overflow-hidden">
          <Image src="/images/pjv-1.png" alt="3D design visualization and execution stage for luxury villa interior design in Dubai" fill className="object-cover opacity-60" />
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-2 text-center">
            <h2 className="font-play text-lg sm:text-xl md:text-2xl text-white tracking-wide">
              Villa Interior Design in Dubai Process
            </h2>
          </div>
        </div>
        <p className="text-center text-xs md:text-sm text-[#CFCFCF] max-w-4xl mx-auto mb-8">
          Casa Kraft's villa interior design and fitout process runs through twelve stages, expanded from the company's core six-stage delivery framework to reflect the added complexity of a full villa project spanning multiple rooms, approvals, and trades:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {krSteps.map((step) => (
            <div key={step.id} className="flex flex-col items-center text-center p-2">
              <div className="w-12 h-12 rounded-full border border-[#2E2E2E] bg-[#181818] flex items-center justify-center text-white mb-3 shadow-md shrink-0">
                <span className="text-xs font-bold">✓</span>
              </div>
              <h3 className="text-white text-xs font-medium mb-1 min-h-[32px] flex items-center justify-center">
                {step.title}
              </h3>
              <p className="text-[11px] sm:text-[10px] text-[#CFCFCF]/80 leading-normal">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. SECTION: Why Choose Us (Stable Image) */}
      <div className="max-w-7xl mx-auto border-b border-[#2E2E2E] pb-24">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="relative h-[280px] sm:h-[380px] w-full border border-[#2E2E2E] rounded-sm overflow-hidden">
            <Image
              src="/images/ultra-luxury-palm-jumeirah-villa-interior.webp"
              alt="Bespoke luxury villa interior execution by Casa Kraft Interior Design in Dubai"
              fill
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center space-y-4">
            <h2 className="font-play text-xl sm:text-2xl md:text-3xl text-white font-normal tracking-wide">
              Why Choose Casa Kraft for Your villa Interior project in Dubai
            </h2>
            <p className="text-[#CFCFCF] text-xs md:text-sm leading-[1.65]">
              The choice of villa interior design company in Dubai could be a determining factor in the success of your project. Casa Kraft Interior Design & Renovation offers you creativity, expertise, and professional in-house implementation, allowing us to provide beautiful and practical villas without the stress of managing multiple contractors. All-in-one solutions for your needs include concepts, 3D visualizations, joinery, fit-outs, and styling.
            </p>
            <p className="text-[#CFCFCF] text-xs md:text-sm leading-[1.65]">
              Thanks to our extensive experience of more than 8 years in the business with{" "}
              <a 
                href="https://casakraftinteriors.ae/gallery" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
                200+ successful projects
              </a>
              {", "}our qualified designers develop interiors for each client individually, taking into account their lifestyle. The in-house workshop makes joinery and custom furniture such as wardrobes and kitchens. The project manager takes care of transparent management and approvals from Dubai Municipality, Civil Defence, Trakhees, DDA, Nakheel, and Emaar.
            </p>
            <div className="pt-2">
              <Link
                href="/contact-us"
                className="inline-block bg-[#4e2524] hover:bg-[#743e38] text-white px-7 py-3 text-xs uppercase tracking-widest font-semibold transition duration-300 text-center"
              >
                Get A Quote
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 4. SECTION: Types of Villas We Design (Split Text & Image) */}
      <div className="max-w-7xl mx-auto border-b border-[#2E2E2E] pb-24">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="relative h-[250px] sm:h-[300px] w-full border border-[#2E2E2E]">
            <Image src="/images/pjv-11.png" alt="Luxury waterfront and contemporary villa interior design in Dubai by Casa Kraft" fill className="object-cover" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl md:text-3xl text-white font-normal mb-4">
              Types of Villas We Design
            </h2>
            <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF] mb-4">
              At Casa Kraft Interior Design & Renovation, we offer modern interior designs of villas in Dubai for many different types of residences, each having its own unique architectural style and living demands. Whether it is about designing your brand new property or remodeling an existing one, we at Casa Kraft will provide customized interior design solutions that make use of space efficiently, along with adding functionality and elegance to the property.
            </p>
            <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
              Our expertise in the field includes designing luxury villas, modern villas, {" "}
              <a 
                href="https://casakraftinteriors.ae/meadows-contemporary-villa" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
                contemporary villas
              </a>{" "}, Mediterranean villas, Arabic-style villas, classical villas, smart villas, waterfront villas, and custom-made villas in Dubai. Every project is tailored to the property's layout and the homeowner's vision, ensuring a seamless blend of elegance, comfort, and practicality.
            </p>
          </div>
        </div>
      </div>

      {/* 5. SECTION: Areas We Serve (Visual Grid Cards with Images) */}
      <div className="bg-[#111111]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-[10px] font-normal text-[#4e2825]/80 uppercase tracking-[0.2em] mb-1">
              LOCATIONS
            </p>
            <h2 className="font-play text-xl sm:text-2xl md:text-4xl text-white text-center mb-3 font-normal tracking-wide">
              Dubai Communities <span className="text-white">We Serve</span>
            </h2>

            <p className="text-[#CFCFCF] max-w-3xl mx-auto text-xs md:text-sm font-normal leading-[1.6]">
              Casa Kraft delivers the {" "}
              <a 
                href="https://casakraftinteriors.ae/interior-design-dubai" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
                best interior design services
              </a>{" "} across Dubai's leading residential communities, including
            </p>
          </div>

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
                <Link key={index} href={area.link} className="block h-full">
                  {CardContent}
                </Link>
              ) : (
                <div key={index} className="h-full">
                  {CardContent}
                </div>
              );
            })}
          </div>
          <p className="text-[#CFCFCF] mx-auto text-xs md:text-sm font-normal leading-[1.6] mt-10">
            each with its own approval authority (Nakheel for Palm Jumeirah, Emaar or Trakhees for several master-planned communities) handled in-house rather than left to the client. Interior styles range from contemporary and minimalist to Moroccan-style and classic Arabic direction, matched to each community and client brief as a licensed contractor with Dubai Municipality approval handled in-house.
          </p>
        </div>
      </div>

      {/* 6. SECTION: Composite Experience Banner & Stats */}
      <div className="max-w-7xl mx-auto border-b border-[#2E2E2E] pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#181818] border border-[#2E2E2E] p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-full bg-green-500 mb-4 flex items-center justify-center text-black font-bold">
                ✓
              </div>
              <h3 className="text-white text-lg font-bold mb-2">Start Your Villa Design Project Today!</h3>
              <p className="text-xs text-[#2E2E2E] font-semibold uppercase mb-2">24/7 Support</p>
              <p className="text-xs text-neutral-300">Call Us at: +971 58 602 3677</p>
              <p className="text-xs text-neutral-300">Email at: info@casakraft.ae</p>
            </div>
            <Link href="/contact-us" className="mt-6 inline-block border border-white text-white text-center py-2 text-xs uppercase tracking-wider">
              Contact Us
            </Link>
          </div>

          <div className="relative h-[220px] md:h-auto border border-[#2E2E2E]">
            <Image src="/images/palm-jumeirah-villa-interior-design-process.webp" alt="Luxury interior design workstation with villa blueprints, material samples, and 3D renders at Casa Kraft Dubai" fill className="object-cover" />
          </div>

          <div className="bg-[#2E2E2E] text-white p-6 flex flex-col justify-center items-center text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-2">8+ Years</h2>
            <p className="text-xs uppercase tracking-widest font-semibold mb-3">On The Market</p>
            <p className="text-xs text-neutral-200 leading-relaxed">
              We are available to offer luxury villa interior design services with your preferred styles and finishes.
            </p>
          </div>
        </div>

        <div className="mt-4 bg-[#181818] border border-[#2E2E2E] p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <h3 className="text-white text-lg sm:text-xl font-bold">8+ Years Of Trusted Services</h3>
            <p className="text-xs text-neutral-400 mt-1">Completed over 200+ villa design Dubai projects for 100% excellence ratings</p>
          </div>
          <div className="w-full md:w-1/3 h-[80px] relative border border-[#2E2E2E]">
            <Image src="/images/home expert villa renovation services in dubai.png" alt="Completed luxury villa interior and exterior design project in Dubai by Casa Kraft" fill className="object-cover" />
          </div>
        </div>
      </div>

      {/* 7. SECTION: Project Timeline (Table with Side Image) */}
      <div className="max-w-7xl mx-auto border-b border-[#2E2E2E] pb-24">
        <h2 className="text-xl sm:text-2xl md:text-3xl text-white font-normal mb-4">
          Project Timeline
        </h2>
        <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF] mb-6">
          The timeline for an interior design project in Dubai depends on the property's size, design complexity, material availability, custom joinery requirements, and authority approvals. The table below outlines typical project stages to help you plan your interior design journey.
        </p>

        <div className="grid lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2">
            <div className="overflow-x-auto mb-6 border border-[#2E2E2E]">
              <table className="w-full text-left border-collapse text-xs text-[#CFCFCF] min-w-[300px]">
                <thead>
                  <tr className="bg-[#181818] text-white font-play border-b border-[#2E2E2E]">
                    <th className="p-3 border-r border-[#2E2E2E]">Project Stage</th>
                    <th className="p-3">Typical Timeline</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#2E2E2E]">
                  {timelineStages.map((item, index) => (
                    <tr key={index}>
                      <td className="p-3 text-white border-r border-[#2E2E2E]">{item.stage}</td>
                      <td className="p-3">{item.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="relative h-[250px] sm:h-[320px] lg:h-[400px] border border-[#2E2E2E] w-full">
            <Image src="/images/villa-interior-project-timeline-dubai.jpeg" alt="Architectural project timeline planning and material selection desk for villa interior design in Dubai" fill className="object-cover" />
          </div>
        </div>

        <h3 className="text-base sm:text-lg text-white font-medium mb-3 mt-6">Estimated total project duration:</h3>
        <div className="overflow-x-auto mb-4 border border-[#2E2E2E]">
          <table className="w-full text-left border-collapse text-xs text-[#CFCFCF] min-w-[300px]">
            <thead>
              <tr className="bg-[#181818] text-white font-play border-b border-[#2E2E2E]">
                <th className="p-3 border-r border-[#2E2E2E]">Project Type</th>
                <th className="p-3">Typical Completion Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2E2E2E]">
              {timelineTypes.map((item, index) => (
                <tr key={index}>
                  <td className="p-3 text-white border-r border-[#2E2E2E]">{item.type}</td>
                  <td className="p-3">{item.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-xs italic text-[#CFCFCF]/80">
          Timelines above are estimates and may vary depending on villa size, scope of work, material lead times, custom joinery, and approval requirements. Casa Kraft provides a detailed, project-specific schedule during your consultation.
        </p>
      </div>

      {/* 10. SECTION: Challenges & Common Mistakes (Card Grid with Images) */}
      <div className="max-w-7xl mx-auto border-b border-[#2E2E2E] pb-24">
        <div className="grid md:grid-cols-2 gap-6 items-center bg-[#181818] border border-[#2E2E2E] p-4 sm:p-8">
          <div>
            <h2 className="text-lg sm:text-xl text-white font-medium mb-2">Common Interior Design Challenges We Solve</h2>
            <p className="text-xs text-[#CFCFCF] mb-4">
              Every house comes with its own set of design problems. Our group creates solutions that optimize function without compromising luxury.
            </p>
            <ul className="space-y-2 text-xs text-[#CFCFCF]">
              {challenges.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#2E2E2E] font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="relative h-[250px] sm:h-[320px] border border-[#2E2E2E] w-full">
            <Image src="/images/Dubai villa renovation finish levels.png" alt="Before and after luxury interior design transformation solving space and lighting challenges in Dubai villa" fill className="object-cover" />
          </div>
        </div>
        <p className="text-xs text-[#CFCFCF] mt-4">
          With proper planning and excellent craftsmanship, our interiors become both luxurious and functional.
        </p>
      </div>

      {/* 9. SECTION: Villa Interiors vs. Villa Renovation (Table with Side Image) */}
      <div className="max-w-7xl mx-auto border-b border-[#2E2E2E] pb-24">
        <h2 className="text-xl sm:text-2xl md:text-3xl text-white font-normal mb-4">
          Villa Interiors vs. Villa Renovation
        </h2>
        <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF] mb-6">
          Villa owners comparing options often ask about villa interiors vs {" "}
          <a 
            href="https://casakraftinteriors.ae/villa-renovation" 
            className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
          >
            villa renovation
          </a>{" "} before booking a consultation. The table below breaks down the two services side by side.
        </p>

        <div className="grid lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2 overflow-x-auto border border-[#2E2E2E]">
            <table className="w-full text-left border-collapse text-xs text-[#CFCFCF] min-w-[450px]">
              <thead>
                <tr className="bg-[#181818] text-white font-play border-b border-[#2E2E2E]">
                  <th className="p-3 border-r border-[#2E2E2E]">Aspect</th>
                  <th className="p-3 border-r border-[#2E2E2E]">Villa Interiors</th>
                  <th className="p-3">Villa Renovation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2E2E2E]">
                {comparisons.map((row, index) => (
                  <tr key={index}>
                    <td className="p-3 text-white font-semibold border-r border-[#2E2E2E]">{row.aspect}</td>
                    <td className="p-3 border-r border-[#2E2E2E]">{row.interior}</td>
                    <td className="p-3">{row.renovation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="relative h-[250px] sm:h-[300px] lg:h-[360px] border border-[#2E2E2E] w-full">
            <Image src="/images/tag-3.png" alt="Side by side comparison of luxury villa interior styling and structural villa renovation in Dubai" fill className="object-cover" />
          </div>
        </div>
      </div>

      {/* 8. SECTION: Common Mistakes Homeowners Make */}
      <div className="max-w-7xl mx-auto border-b border-[#2E2E2E] pb-24">
        <h2 className="text-xl sm:text-2xl md:text-3xl text-white font-normal mb-3">
          Common Mistakes Homeowners Make During Interior Design Projects
        </h2>
        <p className="text-xs md:text-sm text-[#CFCFCF] mb-6">
          Designing a luxury home needs thoughtful planning. The following are common mistakes to avoid to save yourself from wasting valuable time and money and to have a perfect end product.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mistakes.map((mistake, idx) => (
            <div key={idx} className="bg-[#181818] border border-[#2E2E2E] overflow-hidden flex flex-col justify-between rounded-sm hover:border-[#743e38] transition-colors duration-300">
              <div className="relative h-36 w-full border-b border-[#2E2E2E]">
                <Image src={mistake.img} alt={mistake.title} fill className="object-cover" />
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

      {/* 12. SECTION: Frequently Asked Questions (Split Layout with Image Right) */}
      <div className="max-w-7xl mx-auto border-b border-[#2E2E2E] pb-24">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="font-play text-xl sm:text-2xl md:text-3xl text-white mb-6 border-b border-[#2E2E2E] pb-3">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border-b border-[#2E2E2E] pb-3">
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full flex justify-between items-center text-left text-xs md:text-sm text-white font-medium hover:text-[#2E2E2E] transition gap-2"
                  >
                    <span>{faq.question}</span>
                    <span className="ml-2 text-base shrink-0">{openFaq === index ? '−' : '+'}</span>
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

          <div className="relative h-[300px] sm:h-[400px] md:h-[500px] border border-[#2E2E2E] w-full">
            <Image
              src="/images/dubai-villa-interior-design-faq.jpeg"
              alt="Interior design tools, material samples, and 3D renders on a desk symbolizing the villa design and authority approval process in Dubai by Casa Kraft."
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* 13. SECTION: Showroom CTA (Full Backdrop Image Box) */}
      <div className="relative bg-[#181818] border border-[#2E2E2E] py-12 px-4 sm:px-6 text-center max-w-7xl mx-auto overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image src="/images/Factors Influencing the Villa Renovation Cost in Dubai.png" alt="Interior view of Casa Kraft luxury interior design showroom at The Curve Building Sheikh Zayed Road Dubai" fill className="object-cover" />
        </div>
        <div className="relative z-10">
          <h2 className="text-xl sm:text-2xl md:text-3xl text-white font-play mb-4">
            Visit Casa Kraft's Showroom
          </h2>
          <p className="text-xs md:text-sm text-[#CFCFCF] max-w-2xl mx-auto mb-2">
            Casa Kraft Interior Design & Renovation, The Curve Building, Showroom G11, Sheikh Zayed Service Road, Dubai, UAE.
          </p>
          <p className="text-xs md:text-sm text-[#CFCFCF] mb-2">
            Phone/WhatsApp: +971 58 602 3677 | Landline: +971 4 420 8855
          </p>
          <p className="text-xs md:text-sm text-[#CFCFCF] mb-6">
            Email: info@casakraft.ae
          </p>
          <p className="text-xs md:text-sm text-white font-semibold max-w-3xl mx-auto">
            Hire a villa interior design expert in Dubai today — {" "}
            <a 
              href="https://casakraftinteriors.ae/contact-us" 
              className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
            >
              book a consultation
            </a>{" "} with Casa Kraft and get a free quote after your site visit and 3D design walkthrough.
          </p>
        </div>
      </div>

    </section>
  );
};

export default DProjects;