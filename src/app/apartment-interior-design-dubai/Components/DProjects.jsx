'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from "next/link";

const textImage = {
  src: '/images/damac-9.png',
  link: '/villa-damac-hills-5-bedroom',
  title: 'Damac Hills Villa'
};

const TestimonialCarousel = () => {
  const testimonials = [
    {
      quote:
        " Casa Kraft Interiors transformed our apartment into a stylish and comfortable home. The attention to detail and quality of the finishes truly exceeded our expectations.",
      author: "Rajesh Patel, Business Bay",
    },
  ];

  const [idx, setIdx] = React.useState(0);
  const [animate, setAnimate] = React.useState(true);

  const change = (i) => {
    setAnimate(false);
    setTimeout(() => {
      setIdx((i + testimonials.length) % testimonials.length);
      setAnimate(true);
    }, 250);
  };

  React.useEffect(() => {
    const t = setInterval(() => change(idx + 1), 6000);
    return () => clearInterval(t);
  }, [idx]);

  return (
    <div className="relative max-w-4xl mx-auto my-14 px-6">
      
      {/* Subtle background glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#B89D6A]/5 via-transparent to-[#B89D6A]/5 blur-3xl"></div>

      {/* Main card */}
      <div className="relative bg-[#121312] border border-[#3B382B] p-6 sm:p-10 rounded-none space-y-6">
        
        {/* Title */}
        <div className="text-center">
          <p className="text-[11px] font-medium text-[#B89D6A] uppercase tracking-[0.25em] mb-1">
            TESTIMONIALS
          </p>
          <h2 className="text-2xl md:text-3xl font-serif text-white font-normal">
            WHAT OUR <span className="text-[#B89D6A]">CLIENTS SAY</span>
          </h2>
        </div>

        {/* Quote */}
        <div
          style={{
            opacity: animate ? 1 : 0,
            transform: animate ? "translateY(0px)" : "translateY(10px)",
            transition: "all 0.3s ease",
            minHeight: "120px",
          }}
          className="text-center flex flex-col justify-center items-center"
        >
          <p className="text-[#C8B9A7] text-sm md:text-base leading-relaxed font-light italic">
            “{testimonials[idx].quote}”
          </p>

          <div className="mt-4 text-[#B89D6A] font-serif text-sm md:text-base font-normal">
            — {testimonials[idx].author}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6">
          
          <button
            onClick={() => change(idx - 1)}
            className="w-9 h-9 rounded-full border border-[#B89D6A] text-[#B89D6A] hover:bg-[#B89D6A] hover:text-black transition duration-300 flex items-center justify-center text-lg"
          >
            ‹
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => change(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === idx
                    ? "w-5 h-1.5 bg-[#B89D6A]"
                    : "w-1.5 h-1.5 bg-[#3B382B]"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => change(idx + 1)}
            className="w-9 h-9 rounded-full border border-[#B89D6A] text-[#B89D6A] hover:bg-[#B89D6A] hover:text-black transition duration-300 flex items-center justify-center text-lg"
          >
            ›
          </button>

        </div>
      </div>
    </div>
  );
};

const apartmentGallery = [
  { image: "/images/acacia-1.png", link: "/acacia-3-bedroom-apartment" },
  { image: "/images/bulgari-9.png", link: "/bulgari-2-bedroom-apartment" },
  { image: "/images/citywalk-8.png", link: "city-walk-3-bedroom-apartment" },
  { image: "/images/jbr-1.png", link: "/jbr-3-bedroom-apartment" },
  { image: "/images/nba-1.png", link: "/nikki-beach-2-bedroom-apartment" },
  { image: "/images/pja-7.png", link: "palm-jumeirah-apartment" },
  { image: "/images/dca-9.png", link: "/dubai-creek-2-bedroom-apartment" },
  { image: "/images/ca-8.png", link: "/contemporary-2-bedroom-apartment" },
  { image: "/images/mha-2.png", link: "/mirdif-hills-apartment" },
  { image: "/images/sam-4.png", link: "/studio-apartment-in-milan" },
  { image: "/images/ba-3.png", link: "/bvlgari-one-bedroom-apartment" },
  { image: "/images/aa-7.png", link: "/amfali-4-bedroom-apartment" },
  { image: "/images/dso-5.png", link: "/dubai-silicon-oasis-apartment" },
];

const krSteps = [
  {
    id: '01',
    title: 'Discovery & Consultation',
    desc: 'Every project starts with understanding budget, lifestyle and functional requirements, since the process works best when the concept is built around how the client actually lives, not a generic template.',
  },
  {
    id: '02',
    title: 'Concept Development',
    desc: 'Casa Kraft designers produce spatial plans, mood boards and full 3D rendering so the client can visualize the apartment and make real decisions before anything is ordered.',
  },
  {
    id: '03',
    title: 'Quality Material Selection',
    desc: 'Materials, finishes, furnishings, lighting and fabrics get chosen to match the agreed design style with space planning confirmed alongside material choices rather than after them.',
  },
  {
    id: '04',
    title: 'Execution & Fit-Out',
    desc: 'Project managers, craftsmen and fit-out specialists carry out the plan from civil work through joinery installation to a consistent quality standard.',
  },
  {
    id: '05',
    title: 'Final Handover',
    desc: 'A full inspection catches anything that needs adjusting before the apartment is handed over complete.',
  },
];

const serviceAreas = [
  { title: "Dubai Marina" },
  { title: "Downtown Dubai" },
  { title: "Business Bay", link: "/interior-design-company-business-bay" },
  { title: "Palm Jumeirah", link: "/interior-design-palm-jumeirah" },
  { title: "Jumeirah Lake Towers" },
  { title: "Dubai Hills Estate" },
  { title: "Dubai Creek Harbour" },
  { title: "Bluewaters Island" },
];

const faqs = [
  {
    question: 'How much does apartment interior design cost in Dubai?',
    answer:
      'Cost depends on the apartment size, style of design, material choices, and the amount of fit-out work involved. General Dubai market ranges run from roughly AED 25,000–80,000 for a studio or 1-bedroom up to AED 250,000+ for a full turnkey 3-bedroom fit-out, depending on finish level and how much joinery and layout work is involved. Book a walkthrough for an exact quote rather than a broad estimate; the consultation is complimentary once you confirm your project with us.',
  },
  {
    question: 'Who is the best apartment interior design company in Dubai?',
    answer:
      'Casa Kraft Interiors has 8+ years of experience and 200+ residential projects, with in-house design, joinery, and approvals under one roof, making it a full-service alternative to coordinating separate designers and contractors.',
  },
  {
    question: 'How long does apartment interior design take in Dubai?',
    answer:
      'Most such projects and renovations run 4 to 8 weeks, depending on size, scope, and how much fit-out work is included alongside the design itself.',
  },
  {
    question: 'What is included in apartment interior design in Dubai?',
    answer:
      'Space planning, custom joinery, materials and furniture selection, and fit-out execution, with approvals handled in-house where structural or electrical work is involved.',
  },
  {
    question: 'Do I need building management approval or a NOC to renovate my apartment in Dubai?',
    answer:
      'Cosmetic changes to furniture, lighting, paint, and soft furnishings almost never need approval. Anything touching plumbing, electrical routing, or load-bearing walls typically requires a No Objection Certificate from building management first. We handle this submission as part of the turnkey process.',
  },
  {
    question: 'Can you design a rented apartment or only owned units?',
    answer:
      'Yes, most of our apartment clients rent rather than own. Furniture, joinery, lighting, and styling changes generally do not need landlord sign-off; structural changes do. We will flag anything that needs landlord approval before work starts.',
  },
  {
    question: 'What is included in a turnkey apartment fit-out package?',
    answer:
      'Our design packages at Casa Kraft cover design concept, material and furniture sourcing, custom joinery, on-site execution with a dedicated supervisor, and final styling one contract, one point of contact, from first walkthrough to handover.',
  },
  {
    question: 'Can you design small apartments in Dubai?',
    answer:
      'Yes. Our designers optimize available space in small units through clever layout, multi-functional furniture, and space-saving storage systems see our dedicated studio apartment interior design page for more detail.',
  },
  {
    question: 'Do you offer smart home integration as part of apartment design?',
    answer:
      'Yes, lighting scenes, scheduled climate control, motorized blinds, and video intercom integration are specified at the concept stage so wiring is planned before joinery goes in, rather than retrofitted afterward.',
  },
  {
    question: 'Do you provide custom furniture for apartments in Dubai?',
    answer:
      'Yes. Using our own joinery workshop, we design and produce custom wardrobes, kitchen units, TV units, and storage sized to your specific apartment.',
  },
  
];

const DProjects = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="px-6 py-14 text-[#C8B9A7] bg-[#0D0E0D] font-sans">
      
      {/* Top Content Block */}
      <div className="max-w-7xl mx-auto py-14">
        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* Left Side - Text */}
          <div>
            <h2 className="text-2xl md:text-4xl font-serif text-white mb-6 font-normal">
              Why Choose Casa Kraft for <span className="text-[#B89D6A]"> <a href="https://www.google.com/search?sca_esv=af942003f9f66d10&sxsrf=APpeQnvkG4jgh-s48l3uFU-gr2MlJGlPuQ:1785158445032&kgmid=/g/11yql27kgy&q=Casa+Kraft+Interiors&shem=dlvs1,epsd1,ltae,rimspwouoe&shndl=30&source=sh/x/loc/uni/m1/1&kgs=ada3c3875c102179&utm_source=dlvs1,epsd1,ltae,rimspwouoe,sh/x/loc/uni/m1/1" className="font-bold hover:underline text-[#B89D6A]">
Apartment Interior Design Dubai </a></span> 
            </h2>

            <p className="text-[#C8B9A7] text-xs md:text-sm font-light leading-relaxed">
              Casa Kraft is a licensed apartment interior design contractor in Dubai and a genuine one-company, full-journey provider. Design, custom joinery and approvals Dubai Municipality, Dubai Civil Defence, Nakheel, Emaar, Trakhees, and DDA all sit with one in-house team instead of being split across separate firms. There's also a physical showroom to back it up: Casa Kraft is a showroom-based interior design company in Dubai, based at The Curve Building, Sheikh Zayed Road, where clients can see materials and finishes in person instead of judging them from a render. That combination is what makes Casa Kraft one of the best apartment interior design companies in Dubai for anyone who wants to hire an apartment interior designer without coordinating multiple vendors themselves.
            </p>
          </div>

          {/* Right Side - Image */}
          <div className="relative overflow-hidden border border-[#3B382B] rounded-none">
            <Image
              src="/images/pja-3.png"
              alt="Villa Interior Design Dubai"
              width={700}
              height={500}
              className="w-full h-[380px] object-cover"
            />
          </div>

        </div>
      </div>

      {/* Portfolio Section */}
      <div className="max-w-7xl mx-auto overflow-hidden py-14 border-t border-[#3B382B]">

        <div className="text-center mb-10">
          <p className="text-[11px] font-medium text-[#B89D6A] uppercase tracking-[0.25em] mb-1">
            OUR PORTFOLIO
          </p>
          <h2 className="text-2xl md:text-4xl font-serif text-white mb-3 font-normal">
            Apartment Interior <span className="text-[#B89D6A]">Design Portfolio</span>
          </h2>

          <p className="max-w-2xl mx-auto text-[#C8B9A7] text-xs sm:text-sm font-light">
            Explore a selection of luxury and modern Apartments showcasing our
            craftsmanship, premium finishes, and attention to detail.
          </p>
        </div>

        <div className="relative overflow-hidden">
          <div className="flex animate-marquee gap-5 w-max">
            {[...apartmentGallery, ...apartmentGallery].map((project, index) => (
              <Link
                key={index}
                href={project.link}
                className="group relative flex-shrink-0 overflow-hidden border border-[#3B382B] rounded-none"
              >
                <Image
                  src={project.image}
                  alt={`Villa Project ${index + 1}`}
                  width={600}
                  height={450}
                  className="w-[300px] sm:w-[360px] md:w-[340px] h-[220px] sm:h-[260px] md:h-[230px] object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-[#0D0E0D]/80 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                  <span className="text-[#B89D6A] text-sm font-medium uppercase tracking-widest font-serif">
                    View Project
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Process Section */}
      <div className="bg-[#0D0E0D] py-14 border-t border-[#3B382B]">
        <div className="max-w-6xl mx-auto px-4">

          <p className="text-[11px] font-medium text-[#B89D6A] uppercase tracking-[0.25em] text-center mb-1">
            HOW WE WORK
          </p>
          <h2 className="text-2xl md:text-4xl font-serif text-white text-center mb-3 font-normal">
            Our Apartment Interior <span className="text-[#B89D6A]">Design Process in Dubai</span>
          </h2>

          <p className="text-center text-xs md:text-sm text-[#C8B9A7] mb-10 font-light max-w-xl mx-auto">
            The design process at Casa Kraft runs through five stages, from first consultation to handover.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {krSteps.map((step) => (
              <div
                key={step.id}
                className="bg-[#121312] transition p-6 sm:p-8 border border-[#3B382B] hover:border-[#B89D6A]/60 rounded-none duration-300"
              >
                <div className="text-[#B89D6A] font-serif font-semibold text-lg mb-2">
                  {step.id}
                </div>

                <h3 className="text-white font-serif text-base md:text-lg mb-2">
                  {step.title}
                </h3>

                <p className="text-xs text-[#C8B9A7] leading-relaxed font-light">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* CTA SECTION */}
      <div className="w-screen ml-[calc(50%-50vw)] bg-[#121312] py-14 border-y border-[#3B382B]">
        <div className="max-w-4xl mx-auto px-4 text-center">

          <p className="text-[11px] font-medium text-[#B89D6A] uppercase tracking-[0.25em] mb-1">
            CONTACT US
          </p>
          <h2 className="text-2xl md:text-4xl font-serif text-white mb-2 font-normal">
            Get In Touch With <span className="text-[#B89D6A]">Casa Kraft</span>
          </h2>

          <p className="text-[#C8B9A7] text-xs md:text-sm mb-8 font-light">
            Apartment Interior Design & Renovation Company in Dubai
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <a
              href="/gallery"
              className="w-full sm:w-auto bg-[#B89D6A] hover:bg-white text-black px-7 py-3 text-xs uppercase tracking-widest font-semibold transition duration-300 rounded-none text-center min-w-[200px]"
            >
              See Our Projects
            </a>

            <a
              href="https://wa.me/971586023677"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-[#3B382B] hover:bg-[#B89D6A] text-[#EADCC0] hover:text-black border border-[#B89D6A]/30 px-7 py-3 text-xs uppercase tracking-widest font-semibold transition duration-300 rounded-none text-center min-w-[200px]"
            >
              WhatsApp Us
            </a>

            <a
              href="/contact-us"
              className="w-full sm:w-auto border border-[#B89D6A] text-[#B89D6A] hover:bg-[#B89D6A] hover:text-black px-7 py-3 text-xs uppercase tracking-widest font-semibold transition duration-300 rounded-none text-center min-w-[200px]"
            >
              Request Quote
            </a>
          </div>

        </div>
      </div>

      {/* Areas We Serve */}
      <div className="bg-[#0D0E0D] py-14">
        <div className="max-w-7xl mx-auto px-4">

          <div className="text-center mb-10">
            <p className="text-[11px] font-medium text-[#B89D6A] uppercase tracking-[0.25em] mb-1">
              LOCATIONS
            </p>
            <h2 className="text-2xl md:text-4xl font-serif text-white text-center mb-3 font-normal">
              Communities We Serve <span className="text-[#B89D6A]">Across Dubai</span>
            </h2>

            <p className="text-[#C8B9A7] max-w-3xl mx-auto text-xs md:text-sm font-light">
              Palm Jumeirah, Emaar or Trakhees for several master-planned communities) handled in-house rather than left to the client. Interior styles range from contemporary and minimalist to Arabic style direction, matched to each community and client brief as a  <a href="https://casakraftinteriors.ae/about-us" className="font-bold hover:underline text-[#B89D6A]">
licensed contractor </a> with Dubai Municipality approval handled in-house.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {serviceAreas.map((area, index) => {
              const CardContent = (
                <div className="group bg-[#121312] border border-[#3B382B] p-6 hover:border-[#B89D6A] hover:-translate-y-1 transition-all duration-300 rounded-none h-full">
                  <div className="w-10 h-10 rounded-none bg-[#3B382B]/30 border border-[#B89D6A]/20 flex items-center justify-center mb-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5 text-[#B89D6A]"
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

                  <h3 className="text-base font-serif text-white">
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

      {/* Bottom Informational Blocks */}
      <div className="max-w-7xl mx-auto space-y-10 py-14 border-t border-[#3B382B]">
        
        {/* Why Apartment Interior Design in Dubai Matters (H2) */}
        <div className="max-w-4xl mx-auto bg-[#121312] border border-[#3B382B] rounded-none p-6 sm:p-10 space-y-6">
          <h2 className="text-2xl md:text-3xl font-serif text-white">
            Why <span className="text-[#B89D6A]">Apartment Interior Design</span> in Dubai Matters
          </h2>
          <p className="text-[#C8B9A7] text-xs md:text-sm font-light leading-relaxed">
            Apartment interior design in Dubai matters because an apartment's layout, glazing and shared-building rules differ from a villa's — floor plates are fixed and structural changes usually need building-management sign off. The design has to work with what the unit offers, not reshape it. Apartment interiors for investors in Dubai comes down to resale value and rental speed. For landlords, apartment interior design for landlords in Dubai is about tenant retention over years not a single sale. For tenants, apartment interior design for tenants in Dubai is usually a lighter refresh within lease terms. Is it worth it? For most owners, yes it outlasts DIY and costs less than redoing the work later.
          </p>
        </div>

        {/* Apartment Interior Design vs Renovation in Dubai (H3) */}
        <div className="max-w-4xl mx-auto bg-[#121312] border border-[#3B382B] rounded-none p-6 sm:p-10 space-y-6">
          <h3 className="text-xl md:text-2xl font-serif text-white">
            Apartment Interior Design vs <span className="text-[#B89D6A]">Renovation in Dubai</span>
          </h3>
          <p className="text-[#C8B9A7] text-xs md:text-sm font-light leading-relaxed">
            Apartment interiors vs. renovation in Dubai is a common point of confusion. Interior design covers layout, furniture, materials, and styling; renovation covers structural, civil and MEP work. Casa Kraft offers both under one roof, so it isn't really a hard choice between the two but knowing the difference sets the right budget and expectations from the start.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse border border-[#3B382B] text-xs md:text-sm text-[#C8B9A7]">
              <thead>
                <tr className="bg-[#0D0E0D] text-[#B89D6A] font-serif border-b border-[#3B382B]">
                  <th className="p-3 border-r border-[#3B382B]">Aspect</th>
                  <th className="p-3 border-r border-[#3B382B]">Interior Design and Fit-Out</th>
                  <th className="p-3">Apartment Renovation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#3B382B]">
                <tr>
                  <td className="p-3 font-medium text-white border-r border-[#3B382B]">Main purpose</td>
                  <td className="p-3 border-r border-[#3B382B]">Design and implementation of the interior</td>
                  <td className="p-3">Broader upgrading of the existing apartment and its systems</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-white border-r border-[#3B382B]">Typical works</td>
                  <td className="p-3 border-r border-[#3B382B]">Space planning, finishes, ceilings, flooring, lighting, and joinery</td>
                  <td className="p-3">Demolition, major layout changes, bathroom or kitchen rebuilding, and extensive MEP upgrades</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-white border-r border-[#3B382B]">Structural work</td>
                  <td className="p-3 border-r border-[#3B382B]">Normally excluded</td>
                  <td className="p-3">May be included where technically permitted</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-white border-r border-[#3B382B]">Approvals</td>
                  <td className="p-3 border-r border-[#3B382B]">Depends on the building and fixed works</td>
                  <td className="p-3">Usually more extensive</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-white border-r border-[#3B382B]">Best suited for</td>
                  <td className="p-3 border-r border-[#3B382B]">Developer-finished units and design-led upgrades</td>
                  <td className="p-3">Older units needing deeper structural or system changes</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-4xl mx-auto bg-[#121312] border border-[#3B382B] rounded-none p-6 sm:p-10 space-y-6">
          <h2 className="text-2xl md:text-3xl font-serif text-white">
            Mistakes to Avoid in <span className="text-[#B89D6A]">Apartment Interior Design</span>
          </h2>
          
          <ul className="space-y-3 text-xs md:text-sm text-[#C8B9A7] font-light list-disc pl-5">
            <li><strong className="text-white font-normal">Furnishing before finalizing the layout:</strong> Buying furniture before the space plan is locked almost always wastes room that proper planning would have used better.</li>
            <li><strong className="text-white font-normal">Skipping professional space planning:</strong>  Dubai apartments rarely have spare square footage to absorb a layout mistake once furniture is already in place.</li>
            <li><strong className="text-white font-normal">Starting fit-out work before building approval is confirmed:</strong> Most Dubai apartment buildings require developer or management NOC before partition, flooring, or electrical work begins skipping this step is a common source of costly delay.</li>
            <li><strong className="text-white font-normal">Underestimating joinery lead times:</strong> Custom wardrobes, kitchen units, and storage take longer to produce than off-the-shelf furniture; planning for it late in the project pushes back the whole timeline.</li>
            <li><strong className="text-white font-normal">Splitting design and execution across separate providers:</strong> Coordinating a designer and a separate contractor yourself often creates mismatched expectations and unclear accountability if something goes wrong.</li>
            <li><strong className="text-white font-normal">Choosing furniture sized for a villa, not an apartment:</strong> Ceiling height and room proportions in most Dubai apartments don't match villa-scale furniture scale to match the actual unit.</li>
          </ul>
         
        </div>

        {/* Types of Apartments We Design */}
        <div className="max-w-4xl mx-auto bg-[#121312] border border-[#3B382B] rounded-none p-6 sm:p-10 space-y-6">
          <h2 className="text-2xl md:text-3xl font-serif text-white">
            Types of <span className="text-[#B89D6A]">Apartments We Design</span>
          </h2>
          <p className="text-[#C8B9A7] text-xs md:text-sm font-light leading-relaxed">
            Dubai's apartment market spans a wide range of layouts and each type comes with different design priorities:
          </p>
          <ul className="space-y-3 text-xs md:text-sm text-[#C8B9A7] font-light list-disc pl-5">
            <li><strong className="text-white font-normal">Studio apartments:</strong> living, sleeping and kitchen in one open zone — the priority is multi-functional furniture and clear visual zoning</li>
            <li><strong className="text-white font-normal">1BHK apartments:</strong> one separate bedroom, common for couples and young professionals; storage and a flexible second use space (home office or guest area) matter most</li>
            <li><strong className="text-white font-normal">2BHK apartments:</strong> family oriented — needs clear zoning between children's areas, guest-facing living space and private family space</li>
            <li><strong className="text-white font-normal">3BHK apartments:</strong> larger families, often with a maid's room or study — benefits from splitting formal living/dining from everyday family space</li>
            <li><strong className="text-white font-normal">Penthouses:</strong> larger floor plates, often with a terrace or double height ceiling — the design opportunity is usually a statement living area and indoor outdoor flow</li>
            <li><strong className="text-white font-normal">Duplex apartments:</strong> two internal levels connected by a staircase; the staircase becomes a design feature and zoning typically splits social space downstairs from private space upstairs</li>
          </ul>
          <p className="text-xs text-[#C8B9A7] font-light leading-relaxed">
            Whatever the layout, the same apartment interior design process applies the difference is in the space plan not the service.
          </p>
        </div>

        {/* Style, Materials & Trends of Apartment Interior Design in Dubai (H2) */}
        <div className="max-w-4xl mx-auto bg-[#121312] border border-[#3B382B] rounded-none p-6 sm:p-10 space-y-6">
          <h2 className="text-2xl md:text-3xl font-serif text-white">
            Style, Materials & <span className="text-[#B89D6A]">Trends of Apartment Interior Design</span> in Dubai
          </h2>
          <p className="text-[#C8B9A7] text-xs md:text-sm font-light leading-relaxed">
            Style and material choices are where an apartment stops looking like a show-home template and starts looking like it belongs to the person living in it. Casa Kraft treats this as its own stage of the design process, not an afterthought layered on once the layout is finished.
          </p>

          <div className="space-y-6">
            <div className="border-l-2 border-[#B89D6A] pl-4">
              <h3 className="text-lg font-serif text-white mb-2"> <a href="https://casakraftinteriors.ae/apartment-interior-design-dubai" className="font-bold hover:underline text-[#B89D6A]">
Contemporary & Modern Apartment Interior Design </a></h3>
              <p className="text-xs md:text-sm text-[#C8B9A7] font-light leading-relaxed">
                Modern apartment interior design and contemporary apartment design both lean toward clean lines and function-first layouts, though the two aren't quite the same thing. Modern design follows a more fixed, historically rooted set of principles: clean geometry, limited ornamentation, and materials like steel and glass used honestly rather than disguised as something else. Contemporary design is looser and shifts with current taste, which is also why it tends to age faster than a true modern scheme. A minimalist approach with fewer, better-chosen pieces instead of filling every surface sits comfortably inside both directions, and it's often the easiest starting point in a Dubai apartment where floor space is already at a premium. Casa Kraft's dedicated modern apartment interior design guide goes deeper into this specific direction if it's the one you're leaning toward.
              </p>
            </div>

            <div className="border-l-2 border-[#B89D6A] pl-4">
              <h3 className="text-lg font-serif text-white mb-2">Majlis & Arabic-Style Apartment Interiors</h3>
              <p className="text-xs md:text-sm text-[#C8B9A7] font-light leading-relaxed">
                Majlis style apartment interior design remains a real, distinct request in Dubai rather than a niche one, particularly for clients who want a formal seating area that reflects regional tradition alongside the rest of a more contemporary apartment. A majlis influenced living space usually means low, generously proportioned seating arranged to face inward, richer textiles and a more layered material palette than a strictly minimalist scheme would use. Casa Kraft designs this as its own distinct zone within an otherwise modern apartment rather than forcing one style across the whole unit.
              </p>
            </div>
          </div>
        </div>

        {/* Apartment Interior Design Trends in Dubai (2026) (H2) */}
        <div className="max-w-4xl mx-auto bg-[#121312] border border-[#3B382B] rounded-none p-6 sm:p-10 space-y-6">
          <h2 className="text-2xl md:text-3xl font-serif text-white">
            Apartment Interior Design <span className="text-[#B89D6A]">Trends in Dubai (2026)</span>
          </h2>
          <p className="text-[#C8B9A7] text-xs md:text-sm font-light leading-relaxed">
            Here's what's actually shaping apartment design trends in Dubai for 2026, rather than a generic "what's in style" list:
          </p>
          <ul className="space-y-3 text-xs md:text-sm text-[#C8B9A7] font-light list-disc pl-5">
            <li><strong className="text-white font-normal">Warm minimalism:</strong> neutral bases (taupe, warm white and soft stone) built around one or two statement natural stone or wood elements replacing the flatter all white look that was popular a few years ago. It keeps the pared back feel most Dubai apartments favor without the room reading as cold.</li>
            <li><strong className="text-white font-normal">The loft-style apartment interior touches:</strong> exposed textures, black metal frames and concrete-effect surfaces mixed with soft textiles so the finish reads warm rather than industrial cold. Casa Kraft is seeing more of these requests specifically in apartments with genuine architectural character worth showing off rather than covering up.</li>
            <li><strong className="text-white font-normal">Biophilic detailing:</strong> Natural materials, real planting and layouts that maximize daylight reach into interior rooms rather than a single feature wall of plants treated as decoration. This ties into a broader push toward sustainable apartment interior design using responsibly sourced materials and generating less waste during fit-out.</li>
            <li><strong className="text-white font-normal">Arabic-modern fusion:</strong> Geometric mashrabiya inspired screens and brass detailing paired with otherwise contemporary furniture giving an apartment a distinct regional identity without tipping into a fully traditional scheme.</li>
            <li><strong className="text-white font-normal">Open-plan apartment layout ideas:</strong> living, dining, and a home office corner defined by furniture and lighting rather than walls which has become close to a standard request Casa Kraft sees as more residents work from home at least part of the week.</li>
          </ul>
          <p className="text-xs text-[#C8B9A7] font-light leading-relaxed">
            Casa Kraft folds smart home apartment interior design, lighting scenes and climate control from a single panel into most of these trends by default rather than treating automation as a separate add on.
          </p>
        </div>

        {/* Project Cost (H2) */}
        <div className="max-w-4xl mx-auto bg-[#121312] border border-[#3B382B] rounded-none p-6 sm:p-10 space-y-6">
          <h2 className="text-2xl md:text-3xl font-serif text-white">
            Project <span className="text-[#B89D6A]">Cost</span>
          </h2>
          <p className="text-[#C8B9A7] text-xs md:text-sm font-light leading-relaxed">
             <a href="https://casakraftinteriors.ae/apartment-renovation" className="font-bold hover:underline text-[#B89D6A]">
Apartment interior design cost in Dubai </a> depends on the apartment's size, style of design, material choices, and how much fit-out work is included alongside the design. Casa Kraft provides a tailored apartment interior design quote after an initial site inspection rather than a fixed price list. For an apartment renovation cost breakdown specifically, see our dedicated apartment interior design cost page.
          </p>

          {/* Cost Factor Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse border border-[#3B382B] text-xs md:text-sm text-[#C8B9A7]">
              <thead>
                <tr className="bg-[#0D0E0D] text-[#B89D6A] font-serif border-b border-[#3B382B]">
                  <th className="p-3 border-r border-[#3B382B]">Cost Factor</th>
                  <th className="p-3 border-r border-[#3B382B]">Tends Toward Lower Cost</th>
                  <th className="p-3">Tends Toward Higher Cost</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#3B382B]">
                <tr>
                  <td className="p-3 font-medium text-white border-r border-[#3B382B]">Scope</td>
                  <td className="p-3 border-r border-[#3B382B]">Design-only, no structural work</td>
                  <td className="p-3">Full fit-out with structural/MEP changes</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-white border-r border-[#3B382B]">Finish level</td>
                  <td className="p-3 border-r border-[#3B382B]">Standard materials and fixtures</td>
                  <td className="p-3">Premium or bespoke materials and fixtures</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-white border-r border-[#3B382B]">Joinery volume</td>
                  <td className="p-3 border-r border-[#3B382B]">Minimal built-in storage</td>
                  <td className="p-3">Extensive custom joinery throughout</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-white border-r border-[#3B382B]">Unit size</td>
                  <td className="p-3 border-r border-[#3B382B]">Studio or 1-bedroom</td>
                  <td className="p-3">3+ bedroom apartment</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-xs text-[#C8B9A7]">
            Approximate cost by unit size (general Dubai market range, not Casa Kraft's confirmed pricing):
          </p>

          {/* Unit Size Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse border border-[#3B382B] text-xs md:text-sm text-[#C8B9A7]">
              <thead>
                <tr className="bg-[#0D0E0D] text-[#B89D6A] font-serif border-b border-[#3B382B]">
                  <th className="p-3 border-r border-[#3B382B]">Unit Size</th>
                  <th className="p-3">Estimated Cost (AED)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#3B382B]">
                <tr>
                  <td className="p-3 font-medium text-white border-r border-[#3B382B]">Studio / 1-Bedroom</td>
                  <td className="p-3">25,000 – 80,000</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-white border-r border-[#3B382B]">2-Bedroom</td>
                  <td className="p-3">60,000 – 150,000</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-white border-r border-[#3B382B]">3+ Bedroom</td>
                  <td className="p-3">100,000 – 250,000+</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-xs text-[#C8B9A7] font-light leading-relaxed">
            These figures are drawn from current Dubai interior design market data across multiple sources, which vary fairly widely depending on finish level and scope; they're a planning reference, not a Casa Kraft rate card. Book a consultation for an apartment interior design in Dubai to get an exact figure for your unit.
          </p>
        </div>

      </div>

      {/* Testimonials Block */}
      <div className="max-w-4xl mx-auto bg-[#121312] border border-[#3B382B] rounded-none p-6 sm:p-10 space-y-6">
        <TestimonialCarousel />
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto bg-[#121312] border border-[#3B382B] rounded-none p-6 sm:p-10 my-14 space-y-6">
        <div className="text-center">
          <p className="text-[11px] font-medium text-[#B89D6A] uppercase tracking-[0.25em] mb-1">
            SUPPORT
          </p>
          <h2 className="text-2xl md:text-4xl font-serif text-white font-normal">
            Apartment Interior Design – <span className="text-[#B89D6A]">FAQs</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((item, index) => (
            <details
              key={index}
              className="group border-b border-[#3B382B] py-4"
            >
              <summary className="flex items-center justify-between cursor-pointer list-none">
                <span className="font-serif text-sm sm:text-base text-white text-left font-normal">
                  {item.question}
                </span>
                <span className="ml-3 text-[#B89D6A] text-lg transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-xs sm:text-sm font-light text-[#C8B9A7] leading-relaxed">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-[#0D0E0D]/95 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl w-full">
            <button
              className="absolute -top-10 right-0 text-[#B89D6A] text-2xl hover:text-white"
              onClick={() => setSelectedImage(null)}
            >
              ✕
            </button>

            <Image
              src={selectedImage}
              alt="Preview"
              width={1200}
              height={800}
              className="w-full h-auto object-contain rounded-none border border-[#3B382B]"
            />
          </div>
        </div>
      )}
      <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-2xl md:text-4xl font-serif font-normal text-white">
              Ready To <span className="text-[#B89D6A]">Design</span> Your Apartment?
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#C8B9A7] font-light">
              Casa Kraft Interior Design & Renovation brings 8+ years of experience and 200+ residential projects to every apartment project in Dubai. Book a free consultation to get started. The Curve Building, Showroom G11, Sheikh Zayed Service Road, Dubai, UAE. Phone/WhatsApp: +971 58 602 3677. Landline: +971 58 602 3677. Email: info@casakraft.ae.
Hire apartment interior designer in Dubai today with Casa Kraft and get a free quote after your site visit and 3D design walkthrough.

            </p>
          </div>
    </section>
  );
};

export default DProjects;