'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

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
      className="relative max-w-4xl mx-auto px-4 sm:px-6 my-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative bg-[#121212] border border-[#2E2E2E] p-5 sm:p-10 rounded-none space-y-6 shadow-2xl">
        <div className="text-center">
          <p className="text-[11px] font-light text-[#4e2825] uppercase tracking-[0.25em] mb-1">
            TESTIMONIALS
          </p>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-serif text-white font-normal">
            Our Clients Say
          </h2>
        </div>

        <div
          style={{ minHeight: "120px" }}
          className="text-center flex flex-col justify-center items-center px-2"
        >
          <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed font-light italic">
            “{testimonials[idx].quote}”
          </p>

          <div className="mt-4 text-white font-serif text-xs sm:text-sm md:text-base font-normal">
            — {testimonials[idx].author}
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 sm:gap-6">
          <button
            onClick={() => change(idx - 1)}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#2E2E2E] text-white flex items-center justify-center text-lg hover:bg-[#2E2E2E] transition shrink-0"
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
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#2E2E2E] text-white flex items-center justify-center text-lg hover:bg-[#2E2E2E] transition shrink-0"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
};

const krSteps = [
  { id: '01', title: 'Step 1 – Discovery & Consultation', desc: 'Every project starts with understanding budget, lifestyle and functional requirements, since the process works best when the concept is built around how the client actually lives, not a generic template.' },
  { id: '02', title: 'Step 2 – Concept Development', desc: 'Casa Kraft designers produce spatial plans, mood boards and full 3D rendering so the client can visualize the apartment and make real decisions before anything is ordered.' },
  { id: '03', title: 'Step 3 – Quality Material Selection', desc: 'Materials, finishes, furnishings, lighting and fabrics get chosen to match the agreed design style with space planning confirmed alongside material choices rather than after them.' },
  { id: '04', title: 'Step 4 – Execution & Fit-Out', desc: ' Project managers, craftsmen and fit-out specialists carry out the plan from civil work through joinery installation  to a consistent quality standard.' },
  { id: '05', title: 'Step 5 – Final Handover', desc: ' A full inspection catches anything that needs adjusting before the apartment is handed over complete.' },
];

const costFactors = [
  {
    factor: "Scope",
    lower: "Design-only, no structural work",
    higher: "Full fit-out with structural/MEP changes",
  },
  {
    factor: "Finish level",
    lower: "Standard materials and fixtures",
    higher: "Premium or bespoke materials and fixtures",
  },
  {
    factor: "Joinery volume",
    lower: "Minimal built-in storage",
    higher: "Extensive custom joinery throughout",
  },
  {
    factor: "Unit size",
    lower: "Studio or 1-bedroom",
    higher: "3+ bedroom apartment",
  },
];

const unitCosts = [
  { size: "Studio / 1-Bedroom", cost: "25,000 – 80,000" },
  { size: "2-Bedroom", cost: "60,000 – 150,000" },
  { size: "3+ Bedroom", cost: "100,000 – 250,000+" },
];

const mistakes = [
  { 
    title: "Furnishing before finalizing the layout", 
    desc: "Buying furniture before the space plan is locked almost always wastes room that proper planning would have used better.", 
    img: "/images/apartment-space-planning-floor-plan-dubai.jpeg",
    altText: "3D space planning and floor plan layout for apartment interior design in Dubai",
    imageTitle: "3D Space Planning & Apartment Floor Plan Layout Dubai",
  },
  { 
    title: "Skipping professional space planning", 
    desc: " Dubai apartments rarely have spare square footage to absorb a layout mistake once furniture is already in place.", 
    img: "/images/professional-space-planning-apartment-dubai.jpeg",
    altText: "Professional space planning layout for modern Dubai apartment interior",
    imageTitle: "Professional Space Planning Layout Dubai Apartment",
  },
  { 
    title: "Starting fit-out work before building approval is confirmed", 
    desc: "Most Dubai apartment buildings require developer or management NOC before partition, flooring, or electrical work begins skipping this step is a common source of costly delay.", 
    img: "/images/apartment-fit-out-renovation-in-progress-dubai.jpeg",
    altText: "Apartment fit-out and renovation work in progress in Dubai",
    imageTitle: "Apartment Fit-Out & Renovation Execution Dubai",
  },
  { 
    title: "Underestimating joinery lead times.", 
    desc: "Custom wardrobes, kitchen units, and storage take longer to produce than off-the-shelf furniture; planning for it late in the project pushes back the whole timeline.", 
    img: "/images/custom-joinery-built-in-wardrobes-dubai.jpeg",
    altText: "Custom joinery and built-in wardrobes for Dubai apartment",
    imageTitle: "Custom Built-In Wardrobes & Joinery Work Dubai",
  },
  { 
    title: "Splitting design and execution across separate providers", 
    desc: "Coordinating a designer and a separate contractor yourself often creates mismatched expectations and unclear accountability if something goes wrong.", 
    img: "/images/turnkey-interior-design-and-fitout-execution-dubai.jpeg",
    altText: "Turnkey interior design and fit-out execution in Dubai",
    imageTitle: "Turnkey Interior Design & Fit-Out Execution Dubai",
  },
  { 
    title: "Choosing furniture sized for a villa, not an apartment.", 
    desc: "Ceiling height and room proportions in most Dubai apartments don't match villa-scale furniture scale to match the actual unit.", 
    img: "/images/proportionate-living-room-furniture-apartment-dubai.jpeg",
    altText: "Modern scaled living room furniture in Dubai apartment interior",
    imageTitle: "Proportionate Living Room Furniture Layout Dubai",
  },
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
  {
    question: "How much does apartment interior design cost in Dubai?",
    answer:
      "Cost depends on the apartment's size, style of design, material choices, and the amount of fit-out work involved. General Dubai market ranges run from roughly AED 25,000–80,000 for a studio or 1-bedroom up to AED 250,000+ for a full turnkey 3-bedroom fit-out, depending on finish level and how much joinery and layout work is involved. Book a walkthrough for an exact quote rather than a broad estimate; the consultation is complimentary once you confirm your project with us.",
  },
  {
    question: "Who is the best apartment interior design company in Dubai?",
    answer:
      "Casa Kraft Interiors has 8+ years of experience and 200+ residential projects, with in-house design, joinery, and approvals under one roof, making it a full-service alternative to coordinating separate designers and contractors.",
  },
  {
    question: "How long does apartment interior design take in Dubai?",
    answer:
      "Most such projects and renovations run 4 to 8 weeks, depending on size, scope, and how much fit-out work is included alongside the design itself.",
  },
  {
    question: "What is included in apartment interior design in Dubai?",
    answer:
      "Space planning, custom joinery, materials and furniture selection, and fit-out execution, with approvals handled in-house where structural or electrical work is involved.",
  },
  {
    question:
      "Do I need building management approval or a NOC to renovate my apartment in Dubai?",
    answer:
      "Cosmetic changes to furniture, lighting, paint, and soft furnishings almost never need approval. Anything touching plumbing, electrical routing, or load-bearing walls typically requires a No Objection Certificate from building management first. We handle this submission as part of the turnkey process.",
  },
  {
    question: "Can you design a rented apartment or only owned units?",
    answer:
      "Yes, most of our apartment clients rent rather than own. Furniture, joinery, lighting, and styling changes generally don't need landlord sign-off; structural changes do. We'll flag anything that needs landlord approval before work starts.",
  },
  {
    question: "What's included in a turnkey apartment fit-out package?",
    answer:
      "Our design packages at Casa Kraft cover design concept, material and furniture sourcing, custom joinery, on-site execution with a dedicated supervisor, and final styling one contract, one point of contact, from first walkthrough to handover.",
  },
  {
    question: "Can you design small apartments in Dubai?",
    answer:
      "Yes. Our designers optimize available space in small units through clever layout, multi-functional furniture, and space-saving storage systems see our dedicated studio apartment interior design page for more detail.",
  },
  {
    question:
      "Do you offer smart home integration as part of apartment design?",
    answer:
      "Yes, lighting scenes, scheduled climate control, motorized blinds, and video intercom integration are specified at the concept stage so wiring is planned before joinery goes in, rather than retrofitted afterward.",
  },
  {
    question: "Do you provide custom furniture for apartments in Dubai?",
    answer:
      "Yes. Using our own joinery workshop, we design and produce custom wardrobes, kitchen units, TV units, and storage sized to your specific apartment.",
  },
];

const DProjects = () => {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="bg-[#111111] text-[#CFCFCF] px-4 sm:px-8 md:px-12 lg:px-20 py-8 sm:py-16 font-play overflow-hidden my-24 space-y-24">

      {/* 2. SECTION: process */}
      <div className="max-w-7xl mx-auto bg-black border border-[#2E2E2E] py-6 sm:py-8 px-3 sm:px-4">
        <div className="relative w-full h-[100px] sm:h-[120px] mb-6 border-b border-[#2E2E2E] overflow-hidden">
          <Image
            src="/images/apartment-renovation-dubai-in-progress.webp"
            alt="Apartment renovation and fit-out in progress in Dubai"
            title="Apartment Renovation Process Dubai"
            fill
            className="object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <h2 className="font-play text-lg sm:text-xl md:text-2xl text-white tracking-wide text-center px-4">
              Apartment Interior Design Process in Dubai
            </h2>
          </div>
        </div>

        <div className="text-center text-xs md:text-sm text-[#CFCFCF] max-w-4xl mx-auto mb-8 space-y-3 px-2">
          <p>
            The design process at Casa Kraft runs through five stages, from first consultation to handover.
          </p>
        </div>

        <div className="flex flex-wrap justify-center items-start gap-y-8 gap-x-3 sm:gap-x-4 md:gap-x-6 max-w-6xl mx-auto px-2">
          {krSteps.map((step) => (
            <div 
              key={step.id} 
              className="flex flex-col items-center text-center w-[calc(50%-0.75rem)] sm:w-[calc(33.33%-1rem)] lg:w-[calc(20%-1.25rem)] min-w-[130px]"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-[#2E2E2E] bg-[#181818] flex items-center justify-center text-white mb-3 shadow-md shrink-0">
                <span className="text-xs font-bold">✓</span>
              </div>
              <h3 className="text-white text-xs font-medium mb-1 line-clamp-2 min-h-[32px] flex items-center justify-center w-full">
                {step.title}
              </h3>
              <p className="text-[10px] text-[#CFCFCF]/80 leading-normal line-clamp-3 w-full">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. SECTION: Why Choose Us */}
      <div className="max-w-7xl mx-auto border-b border-[#2E2E2E] pb-12">
        <div className="grid md:grid-cols-2 gap-6 sm:gap-10 items-center">
          <div className="relative h-[240px] sm:h-[320px] md:h-[380px] border border-[#2E2E2E] rounded-sm overflow-hidden w-full">
            <Image
              src="/images/No.1 Apartment Renovation Dubai Company.png"
              alt="No.1 Apartment Renovation Dubai Company"
              
              fill
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center space-y-4">
            <h2 className="font-play text-xl sm:text-2xl md:text-3xl text-white font-normal tracking-wide">
              Why Choose Casa Kraft for {" "}
              <a 
                href="https://www.google.com/search?sca_esv=af942003f9f66d10&sxsrf=APpeQnvkG4jgh-s48l3uFU-gr2MlJGlPuQ:1785158445032&kgmid=/g/11yql27kgy&q=Casa+Kraft+Interiors&shem=dlvs1,epsd1,ltae,rimspwouoe&shndl=30&source=sh/x/loc/uni/m1/1&kgs=ada3c3875c102179&utm_source=dlvs1,epsd1,ltae,rimspwouoe,sh/x/loc/uni/m1/1" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
                Apartment Interior Design Dubai
              </a>
              {". "}
            </h2>
            <p className="text-[#CFCFCF] text-xs md:text-sm leading-[1.65]">
              Casa Kraft is a licensed apartment interior design contractor in Dubai and a genuine one-company, full-journey provider. Design, custom joinery and approvals Dubai Municipality, Dubai Civil Defence, Nakheel, Emaar, Trakhees, and DDA  all sit with one in-house team instead of being split across separate firms. There's also a physical showroom to back it up: Casa Kraft is a showroom-based interior design company in Dubai, based at The Curve Building, Sheikh Zayed Road, where clients can see materials and finishes in person instead of judging them from a render. That combination is what makes Casa Kraft one of the best apartment interior design companies in Dubai for anyone who wants to hire an apartment interior designer without coordinating multiple vendors themselves.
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
      <div className="bg-[#111111]">
        <div className="max-w-7xl mx-auto px-2 sm:px-4">
          <div className="text-center mb-8 sm:mb-10">
            <p className="text-[10px] font-normal text-[#4e2825]/80 uppercase tracking-[0.2em] mb-1">
              LOCATIONS
            </p>
            <h2 className="font-play text-xl sm:text-2xl md:text-4xl text-white text-center mb-3 font-normal tracking-wide">
              Communities We Serve
            </h2>

            <p className="text-[#CFCFCF] max-w-3xl mx-auto text-xs md:text-sm font-normal leading-[1.6]">
              Casa Kraft delivers best interior design services across Dubai's leading residential communities, including
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {serviceAreas.map((area, index) => {
              const CardContent = (
                <div className="bg-[#181818]/95 backdrop-blur-lg border border-[#2E2E2E] p-4 sm:p-6 rounded-sm h-full transition-all duration-300 hover:border-[#743e38] shadow-lg">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-sm bg-[#111111] border border-[#2E2E2E] flex items-center justify-center mb-3 sm:mb-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-4 h-4 sm:w-5 sm:h-5 text-white"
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

                  <h3 className="font-play text-sm sm:text-base text-white font-normal tracking-wide">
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
          <p className="text-[#CFCFCF] mx-auto text-xs md:text-sm font-normal leading-[1.6] mt-8 sm:mt-10">
            each with its own approval authority (Nakheel for Palm Jumeirah, Emaar or Trakhees for several master-planned communities) handled in-house rather than left to the client. Interior styles range from contemporary and minimalist to Arabic style  direction, matched to each community and client brief as a {" "}
            <a 
              href="https://casakraftinteriors.ae/about-us" 
              className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
            >
              licensed contractor
            </a>
            {". "} with Dubai Municipality approval handled in-house.
          </p>
        </div>
      </div>

      {/* 6. SECTION: Composite Experience Banner & Stats */}
      <div className="max-w-7xl mx-auto border-b border-[#2E2E2E] pb-12">
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-[#181818] border border-[#2E2E2E] p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-full bg-[#743e38] mb-4 flex items-center justify-center text-white font-bold">
                ✓
              </div>
              <h3 className="text-white text-base sm:text-lg font-bold mb-2">
                Start Your Apartment Design Project Today!
              </h3>
              <p className="text-xs text-[#CFCFCF]/60 font-semibold uppercase mb-2">
                24/7 Support
              </p>
              <p className="text-xs text-neutral-300 break-words">Call Us at: +971 58 602 3677</p>
              <p className="text-xs text-neutral-300 break-words">Email at: info@casakraft.ae</p>
            </div>
            <Link
              href="/contact-us"
              className="mt-6 inline-block border border-white text-white text-center py-2 text-xs uppercase tracking-wider hover:bg-white hover:text-black transition-colors duration-300"
            >
              Contact Us
            </Link>
          </div>

          <div className="relative h-[200px] sm:h-[250px] md:h-auto border border-[#2E2E2E] w-full">
            <Image
              src="/images/Interior designer discussing apartment renovation budget.png"
              alt="Interior designer discussing apartment renovation budget"
              
              fill
              className="object-cover"
            />
          </div>

          <div className="bg-[#2E2E2E] text-white p-5 sm:p-6 flex flex-col justify-center items-center text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-2">8+ Years</h2>
            <p className="text-xs uppercase tracking-widest font-semibold mb-3">
              On The Market
            </p>
            <p className="text-xs text-neutral-200 leading-relaxed">
              We offer luxury apartment interior design and turnkey fit-out services tailored to your lifestyle, preferred styles, and living requirements in Dubai.
            </p>
          </div>
        </div>

        <div className="mt-4 bg-[#181818] border border-[#2E2E2E] p-5 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-white text-lg sm:text-xl font-bold">
              8+ Years Of Trusted Services
            </h3>
            <p className="text-xs text-neutral-400 mt-1">
              Completed over 200+ residential fit-out and apartment interior design projects in Dubai with 100% excellence ratings.
            </p>
          </div>
          <div className="w-full md:w-1/3 h-[120px] sm:h-[100px] md:h-[80px] relative border border-[#2E2E2E]">
            <Image
              src="/images/Top view architectural apartment floor plans.png"
              alt="Top view architectural apartment floor plans"
              
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* 7. SECTION: Project Cost */}
      <div className="max-w-7xl mx-auto border-b border-[#2E2E2E] pb-12">
        <div className="bg-[#181818] border border-[#2E2E2E] p-4 sm:p-6 md:p-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl text-white font-normal mb-4 font-play">
            Project Cost
          </h2>
          <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF] mb-6">
            {" "}
            <a 
              href="https://casakraftinteriors.ae/apartment-renovation" 
              className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
            >
              Apartment interior design cost in Dubai
            </a>
            {". "} depends on the apartment's size, style of design, material choices, and how much fit-out work is included alongside the design. Casa Kraft provides a tailored apartment interior design quote after an initial site inspection rather than a fixed price list. For an apartment renovation cost breakdown specifically, see our dedicated apartment interior design cost page.
          </p>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="overflow-x-auto w-full -mx-1 sm:mx-0">
                <table className="w-full text-left border-collapse border border-[#2E2E2E] text-[11px] sm:text-xs text-[#CFCFCF] min-w-[300px]">
                  <thead>
                    <tr className="bg-[#222222] text-white font-play border-b border-[#2E2E2E]">
                      <th className="p-2 sm:p-3 border-r border-[#2E2E2E]">Cost Factor</th>
                      <th className="p-2 sm:p-3 border-r border-[#2E2E2E]">Tends Toward Lower Cost</th>
                      <th className="p-2 sm:p-3">Tends Toward Higher Cost</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2E2E2E]">
                    {costFactors.map((row, index) => (
                      <tr key={index} className="hover:bg-[#222222]/50 transition-colors">
                        <td className="p-2 sm:p-3 text-white font-medium border-r border-[#2E2E2E]">{row.factor}</td>
                        <td className="p-2 sm:p-3 border-r border-[#2E2E2E]">{row.lower}</td>
                        <td className="p-2 sm:p-3">{row.higher}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div>
                <p className="text-xs md:text-sm text-white font-medium mb-3">
                  Approximate cost by unit size (general Dubai market range, not Casa Kraft's confirmed pricing):
                </p>

                <div className="overflow-x-auto w-full -mx-1 sm:mx-0">
                  <table className="w-full text-left border-collapse border border-[#2E2E2E] text-[11px] sm:text-xs text-[#CFCFCF] min-w-[280px]">
                    <thead>
                      <tr className="bg-[#222222] text-white font-play border-b border-[#2E2E2E]">
                        <th className="p-2 sm:p-3 border-r border-[#2E2E2E]">Unit Size</th>
                        <th className="p-2 sm:p-3">Estimated Cost (AED)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#2E2E2E]">
                      {unitCosts.map((row, index) => (
                        <tr key={index} className="hover:bg-[#222222]/50 transition-colors">
                          <td className="p-2 sm:p-3 text-white font-medium border-r border-[#2E2E2E]">{row.size}</td>
                          <td className="p-2 sm:p-3">{row.cost}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative min-h-[220px] sm:min-h-[300px] border border-[#2E2E2E] w-full">
              <Image
                src="/images/Luxury renovated apartment in Dubai Marina.png"
                alt="Luxury renovate dapartment in Dubai Marina"
               
                fill
                className="object-cover"
              />
            </div>
          </div>

          <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF] mt-6">
            These figures are drawn from current Dubai interior design market data across multiple sources, which vary fairly widely depending on finish level and scope; they're a planning reference, not a Casa Kraft rate card. Book a consultation for an apartment interior design in Dubai to get an exact figure for your unit.
          </p>
        </div>
      </div>

      {/* 10. SECTION: Apartment Interior Design Trends */}
      <div className="max-w-7xl mx-auto border-b border-[#2E2E2E] pb-12">
        <div className="grid md:grid-cols-2 gap-6 items-stretch bg-[#181818] border border-[#2E2E2E] p-4 sm:p-6 md:p-8">
          <div>
            <h2 className="text-lg sm:text-xl text-white font-medium mb-2 font-play">
              Apartment Interior Design Trends in Dubai (2026)
            </h2>
            <p className="text-xs text-[#CFCFCF] mb-4 leading-relaxed">
              Here's what's actually shaping apartment design trends in Dubai for 2026, rather than a generic "what's in style" list:
            </p>
            
            <div className="space-y-3 text-xs text-[#CFCFCF]">
              <div>
                <p className="text-[#CFCFCF]/90 leading-relaxed">
                  <span className="font-semibold text-white">Warm minimalism </span> neutral bases (taupe, warm white  and soft stone) built around one or two statement natural stone or wood elements replacing the flatter all white look that was popular a few years ago. It keeps the pared back feel most Dubai apartments favor without the room reading as cold.
                </p>
              </div>

              <div>
                <p className="text-[#CFCFCF]/90 leading-relaxed">
                  <span className="font-semibold text-white">The loft-style apartment interior touches</span> exposed textures, black metal frames and concrete-effect surfaces mixed with soft textiles so the finish reads warm rather than industrial cold. Casa Kraft is seeing more of these requests specifically in apartments with genuine architectural character worth showing off rather than covering up.
                </p>
              </div>

              <div>
                <p className="text-[#CFCFCF]/90 leading-relaxed">
                  <span className="font-semibold text-white">Biophilic detailing:</span> Natural materials, real planting  and layouts that maximize daylight reach into interior rooms rather than a single feature wall of plants treated as decoration. This ties into a broader push toward sustainable apartment interior design  using responsibly sourced materials and generating less waste during fit-out.
                </p>
              </div>

              <div>
                <p className="text-[#CFCFCF]/90 leading-relaxed">
                  <span className="font-semibold text-white">Arabic-modern fusion</span> Geometric mashrabiya inspired screens and brass detailing paired with otherwise contemporary furniture  giving an apartment a distinct regional identity without tipping into a fully traditional scheme.
                </p>
              </div>

              <div>
                <p className="text-[#CFCFCF]/90 leading-relaxed">
                  <span className="font-semibold text-white">Open-plan apartment layout ideas:</span> living, dining, and a home office corner defined by furniture and lighting rather than walls which has become close to a standard request Casa Kraft sees as more residents work from home at least part of the week.
                </p>
              </div>

              <div>
                <p className="text-[#CFCFCF]/90 leading-relaxed">
                  Casa Kraft folds smart home apartment interior design,  lighting scenes  and climate control from a single panel into most of these trends by default rather than treating automation as a separate add on.
                </p>
              </div>
            </div>
          </div>
          
          <div className="relative w-full h-full min-h-[250px] sm:min-h-[320px] border border-[#2E2E2E]">
            <Image 
              src="/images/modern-apartment-interior-dubai.png" 
              alt="Modern apartment interior design in Dubai" 
              title="Modern Apartment Interior Design Dubai"
              fill 
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover" 
            />
          </div>
        </div>
      </div>

      {/* 10. SECTION: Types of Apartments We Design */}
      <div className="max-w-7xl mx-auto border-b border-[#2E2E2E] pb-12">
        <div className="grid md:grid-cols-2 gap-6 items-stretch bg-[#181818] border border-[#2E2E2E] p-4 sm:p-6 md:p-8">
          <div>
            <h2 className="text-lg sm:text-xl text-white font-medium mb-2 font-play">
              Types of Apartments We Design
            </h2>
            <p className="text-xs text-[#CFCFCF] mb-4 leading-relaxed">
              Dubai's apartment market spans a wide range of layouts and each type comes with different design priorities:
            </p>
            
            <div className="space-y-3 text-xs text-[#CFCFCF]">
              <div>
                <p className="font-semibold text-white">Studio apartments</p>
                <p className="text-[#CFCFCF]/90">
                  living, sleeping  and kitchen in one open zone   the priority is multi-functional furniture and clear visual zoning
                </p>
              </div>

              <div>
                <p className="font-semibold text-white">1BHK apartments</p>
                <p className="text-[#CFCFCF]/90">
                  one separate bedroom, common for couples and young professionals; storage and a flexible second  use space (home office or guest area) matter most
                </p>
              </div>

              <div>
                <p className="font-semibold text-white">2BHK apartments</p>
                <p className="text-[#CFCFCF]/90">
                  family oriented  needs clear zoning between children's areas, guest-facing living space  and private family space
                </p>
              </div>

              <div>
                <p className="font-semibold text-white">3BHK apartments</p>
                <p className="text-[#CFCFCF]/90">
                  larger families, often with a maid's room or study  benefits from splitting formal living/dining from everyday family space
                </p>
              </div>

              <div>
                <p className="font-semibold text-white">Penthouses</p>
                <p className="text-[#CFCFCF]/90">
                  larger floor plates, often with a terrace or double height ceiling  the design opportunity is usually a statement living area and indoor  outdoor flow
                </p>
              </div>

              <div>
                <p className="font-semibold text-white">Duplex apartments</p>
                <p className="text-[#CFCFCF]/90">
                  two internal levels connected by a staircase; the staircase becomes a design feature   and zoning typically splits social space downstairs from private space upstairs
                </p>
              </div>

              <div className="pt-2">
                <p className="text-[#CFCFCF]/90 italic">
                  Whatever the layout, the same apartment interior design process applies the difference is in the space plan not the service
                </p>
              </div>
            </div>
          </div>
          
          <div className="relative w-full h-full min-h-[250px] sm:min-h-[320px] border border-[#2E2E2E]">
            <Image 
              src="/images/jbr-1.png" 
              alt="jbr-1" 
          
              fill 
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover" 
            />
          </div>
        </div>
      </div>

      {/* 8. SECTION: Common Mistakes Homeowners Make */}
      <div className="max-w-7xl mx-auto border-b border-[#2E2E2E] pb-12">
        <h2 className="text-xl sm:text-2xl md:text-3xl text-white font-normal mb-4 sm:mb-6">
          Mistakes to Avoid in Apartment Interior Design
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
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

      {/* Style & Materials Section */}
      <div className="max-w-7xl mx-auto border-b border-[#2E2E2E] pb-12">
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 items-stretch mb-6">
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl md:text-3xl text-white font-normal font-play">
              Style, Materials & Trends of Apartment Interior Design in Dubai
            </h2>
            <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
              Style and material choices are where an apartment stops looking like a show-home template and starts looking like it belongs to the person living in it. Casa Kraft treats this as its own stage of the design process, not an afterthought layered on once the layout is finished.
            </p>

            <div>
              <h3 className="text-base sm:text-lg md:text-xl text-white font-medium mb-1 font-play">
                {" "}
                <a 
                  href="https://casakraftinteriors.ae/apartment-interior-design-dubai" 
                  className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
                >
                  Contemporary & Modern Apartment Interior Design
                </a>
                {". "}
              </h3>
              <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
                Modern apartment  interior design and contemporary apartment design both lean toward clean lines and function-first layouts, though the two aren't quite the same thing. Modern design follows a more fixed, historically rooted set of principles: clean geometry, limited ornamentation, and materials like steel and glass used honestly rather than disguised as something else.Contemporary design is looser and shifts with current taste, which is also why it tends to age faster than a true modern scheme. A minimalist approach with fewer, better-chosen pieces instead of filling every surface sits comfortably inside both directions, and it's often the easiest starting point in a Dubai apartment where floor space is already at a premium. Casa Kraft's dedicated modern apartment interior design guide goes deeper into this specific direction if it's the one you're leaning toward.
              </p>
            </div>
          </div>
          
          <div className="relative w-full h-full min-h-[200px] sm:min-h-[220px] border border-[#2E2E2E] overflow-hidden">
            <Image
              src="/images/Three luxury apartment interior styles.png"
              alt="Style, materials and trends of apartment interior design in Dubai"
              title="Apartment Interior Design Style & Trends Dubai"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="w-full pt-2">
          <h3 className="text-base sm:text-lg md:text-xl text-white font-medium mb-1 font-play">
            Majlis & Arabic-Style Apartment Interiors
          </h3>
          <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
            Majlis  style apartment interior design remains a real, distinct request in Dubai rather than a niche one, particularly for clients who want a formal seating area that reflects regional tradition alongside the rest of a more contemporary apartment. A majlis influenced living space usually means low, generously proportioned seating arranged to face inward, richer textiles and a more layered material palette than a strictly minimalist scheme would use. Casa Kraft designs this as its own distinct zone within an otherwise modern apartment rather than forcing one style across the whole unit.
          </p>
        </div>
      </div>

      {/* 11. SECTION: Testimonials */}
      <TestimonialCarousel />

      {/* 12. SECTION: Frequently Asked Questions */}
      <div className="max-w-7xl mx-auto border-b border-[#2E2E2E] pb-12">
        <div className="grid md:grid-cols-2 gap-8 md:gap-10 items-stretch">
          <div>
            <h2 className="font-play text-xl sm:text-2xl md:text-3xl text-white mb-6 border-b border-[#2E2E2E] pb-3">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border-b border-[#2E2E2E] pb-3">
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full flex justify-between items-center text-left text-xs md:text-sm text-white font-medium hover:text-[#743e38] transition gap-2"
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

          <div className="relative w-full h-full min-h-[280px] sm:min-h-[400px] border border-[#2E2E2E]">
            <Image
              src="/images/Flat lay of premium renovation materials.png"
              alt="Flat lay of premium renovation materials"
             
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* 13. SECTION: Showroom & Office Design CTA */}
      <div className="relative bg-[#181818] border border-[#2E2E2E] py-8 sm:py-12 px-4 sm:px-6 text-center max-w-7xl mx-auto overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image 
            src="/images/luxury Dubai apartment under renovation.png" 
            alt="luxury Dubai apartment under renovation" 
            
            fill 
            className="object-cover" 
          />
        </div>

        <div className="relative z-10">
          <h2 className="text-xl sm:text-2xl md:text-3xl text-white font-play mb-4">
            Ready to design your apartment?
          </h2>

          <p className="text-xs md:text-sm text-[#CFCFCF] max-w-3xl mx-auto mb-4 leading-relaxed">
            Casa Kraft Interior Design & Renovation brings 8+ years of experience and 200+ residential projects to every apartment project in Dubai. Book a free consultation to get started.
          </p>

          <p className="text-xs md:text-sm text-[#CFCFCF] max-w-3xl mx-auto mb-6 leading-relaxed">
            Hire apartment interior designer in Dubai today with Casa Kraft and get a free quote after your site visit and 3D design walkthrough.
          </p>

          <p className="text-xs md:text-sm text-[#CFCFCF] mb-2 leading-relaxed">
            <span className="text-white font-medium">Call or WhatsApp:</span> +971 58 602 3677 | <span className="text-white font-medium">Landline:</span> +971 4 420 8855 | <span className="text-white font-medium">Email:</span> info@casakraft.ae
          </p>
          <p className="text-xs md:text-sm text-[#CFCFCF] leading-relaxed">
            <span className="text-white font-medium">Showroom:</span> The Curve Building, Showroom G11, Sheikh Zayed Service Road, Dubai, UAE.
          </p>
        </div>
      </div>

    </section>
  );
};

export default DProjects;