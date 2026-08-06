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
        " Casa Kraft Interiors has made our villa into a luxury house that mirrors our way of life. Every step of the process from the first conception to the final installation has been managed by their team with professionalism. We love our interiors created by Casa Kraft Interiors. I would definitely recommend them for any villa interior design project in Dubai.",
      author: "Mariam Al Dhaheri ",
    },
    {
      quote:
        " It was really amazing to work with Casa Kraft Interiors. They knew what we wanted and made our villa look like a luxurious and comfortable house. The whole process went well, and we got results that exceeded our expectations.",
      author: "Aisha Al Hammadi ",
    },
  ];

  const [idx, setIdx] = React.useState(0);

  const change = (i) => {
    setIdx((i + testimonials.length) % testimonials.length);
  };

  return (
    <div className="relative max-w-4xl mx-auto my-14 px-6">
      
      {/* Main card */}
      <div className="relative bg-[#121212] border border-neutral-800 p-6 sm:p-10 rounded-none space-y-6">
        
        {/* Title */}
        <div className="text-center">
          <p className="text-[11px] font-light  text-[#4e2825] uppercase tracking-[0.25em] mb-1">
            TESTIMONIALS
          </p>
          <h2 className="text-2xl md:text-3xl font-serif text-white font-normal">
            WHAT OUR <span className="text-white font-normal">CLIENTS SAY</span>
          </h2>
        </div>

        {/* Quote */}
        <div
          style={{ minHeight: "120px" }}
          className="text-center flex flex-col justify-center items-center"
        >
          <p className="text-gray-300 text-sm md:text-base leading-relaxed font-light italic">
            “{testimonials[idx].quote}”
          </p>

          <div className="mt-4 text-white font-serif text-sm md:text-base font-normal">
            — {testimonials[idx].author}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6">
          
          <button
            onClick={() => change(idx - 1)}
            className="w-9 h-9 rounded-full border border-neutral-700 text-white flex items-center justify-center text-lg"
          >
            ‹
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => change(i)}
                className={`rounded-full ${
                  i === idx
                    ? "w-5 h-1.5 bg-white"
                    : "w-1.5 h-1.5 bg-neutral-700"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => change(idx + 1)}
            className="w-9 h-9 rounded-full border border-neutral-700 text-white flex items-center justify-center text-lg"
          >
            ›
          </button>

        </div>
      </div>
    </div>
  );
};

const apartmentGallery = [
  { image: "/images/villa (6).jpeg"},
  { image: "/images/villa (3).jpeg" },
  { image: "/images/villa (4).jpeg" },
  { image: "/images/villa (5).jpeg" },
];

const krSteps = [
  {
    id: '01',
    title: 'Inquiry & Understanding',
    desc: 'We receive your query through phone calls, WhatsApp, or even the contact form on our website. You tell us your needs, vision, and timelines.', 
  },
  {
    id: '02',
    title: ' Free Site Visit',
    desc: 'Our team of interior designers visits your villa, measures and assesses your villa space along with architectural considerations.',
    
  },
  {
    id: '03',
    title: ' Free 3D Design Concept',
    desc: 'We present a unique 3D design concept that gives you a clear picture of how the design will appear in your villa before investing.',
    
  },
  {
    id: '04',
    title: 'Quotation ',
    desc: 'You get a detailed and clear quotation that states what is involved in the entire work.',
    
  },
  {
    id: '05',
    title: 'NOC & Authority Approvals',
    desc: 'Our team manages all permissions from relevant Dubai authorities.',
    
  },
  {
    id: '06',
    title: ' Execution & Handover',
    desc: 'Our team of experts executes the entire process, keeping in touch with you every step of the way. Your villa becomes your dream home as shown in the 3D designs.',
    
  },
];

const serviceAreas = [
  { title: "Dubai Marina", link: "/interior-design-dubai-marina" },
  { title: "Downtown Dubai", link: "/interior-design-downtown-dubai" },
  { title: "Business Bay", link: "/interior-design-company-business-bay" },
  { title: "Palm Jumeirah", link: "/interior-design-palm-jumeirah"},
  { title: "Dubai Lake Towers" },
  { title: "Damac Hills", link: "/interior-design-company-damac-hills" },
  { title: "Dubai Creek Harbour", link: "/interior-design-dubai-creek-harbour"  },
  { title: " Bluewaters Dubai", link: "/interior-design-bluewaters-dubai"  },
];

const faqs = [
  {
    question: 'How much does villa interior design in Dubai cost?',
    answer:
      'Cost depends on villa size, material grade, and how many rooms are in scope. Casa Kraft issues an itemized quote after the site visit and 3D design stage rather than a flat rate — book a free consultation for a tailored budget.',
  },
  {
    question: 'Who is the best villa interior design company near me in Dubai?',
    answer:
      'Casa Kraft Interior Design & Renovation is a Dubai-based interior design company with 8+ years, 200+ residential projects, and in-house design, approvals, and execution under one contract — request a free consultation to compare scope and pricing directly.',
  },
  {
    question: 'How long does villa interior design take in Dubai?',
    answer:
      'Timeline depends on villa size and scope of rooms included — confirm current project timelines with Casa Kraft directly, as duration varies between a single-room refresh and a full villa turnkey package.',
  },
  {
    question: 'What are the latest villa interior design trends for 2026 in Dubai?',
    answer:
      'The top 2026 villa trends in Dubai include warm minimalism in sand and taupe tones, smart home integration with AI lighting and voice control, and biophilic design using indoor plants and natural stone. Other emerging trends include curved architecture, statement marble feature walls, and sustainable materials for luxury eco-friendly villas.',
  },
  {
    question: "What's the difference between villa interior design and villa renovation?",
    answer:
      'Villa interior styling focuses on layout, furniture, finishes, and styling within the existing structure; villa renovation includes structural changes such as layout modifications, plumbing, or electrical work. Casa Kraft offers both under one company.',
  },
  {
    question: 'Can Casa Kraft handle Dubai Municipality and Trakhees approvals for villa interior design?',
    answer:
      'Yes. Casa Kraft handles Dubai Municipality, Dubai Civil Defence, Trakhees, DDA, Nakheel, and Emaar approvals in-house, so villa owners do not need to coordinate authority sign-off separately from the design and fit-out team.',
  },
  {
    question: 'Is it worth hiring a professional interior designer for a villa in Dubai?',
    answer:
      'For full villa projects spanning multiple rooms, a professional team consolidates design, approvals, and execution into one schedule and one point of contact, which typically reduces coordination delays compared to managing several contractors independently.',
  },
  {
    question: 'What should I expect during a villa design consultation?',
    answer:
      'The initial consultation covers villa size, style direction, and budget range, followed by a site visit and measurement stage before any 3D design or material selection begins.',
  },
];
const DProjects = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="bg-[#111111] text-[#CFCFCF] px-4 sm:px-10 md:px-16 lg:px-20 py-16 font-play">
      
     {/* Top Content Block */}
<div className="max-w-7xl mx-auto py-14">
  <div className="grid md:grid-cols-2 gap-10 items-stretch">

    {/* Left Side - Text */}
    <div className="flex flex-col justify-center">
      <h2 className="font-play text-2xl md:text-4xl text-white mb-6 font-normal tracking-wide">
        Why Choose Casa Kraft for Your villa Interior project in Dubai 
      </h2>

      <p className="text-[#CFCFCF] text-xs md:text-sm font-normal leading-[1.65]">
        The choice of villa interior design company in Dubai could be a determining factor in the success of your project. Casa Kraft Interior Design & Renovation offers you creativity, expertise, and professional in-house implementation, allowing us to provide beautiful and practical villas, without the stress of managing multiple contractors. All-in-one solutions for your needs include concepts, 3D visualizations, joinery, fit-outs, and styling. Thanks to our extensive experience of more than 8 years in the business with <a 
          href="https://casakraftinteriors.ae/gallery" 
          className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
        >
          200+ successful projects
        </a>, our qualified designers develop interiors for each client individually, taking into account their lifestyle. The in-house workshop makes joinery and custom furniture such as wardrobes and kitchens. The project manager takes care of transparent management and approvals from Dubai Municipality, Civil Defence, Trakhees, DDA, Nakheel, and Emaar.
      </p>
    </div>

    {/* Right Side - Image matches exact text height */}
    <div className="relative overflow-hidden border border-[#4e2825] rounded-sm shadow-xl min-h-[280px] h-full w-full">
      <Image
        src="/images/villa (2).jpeg"
        alt="Villa Interior Design Dubai"
        fill
        className="object-cover cursor-pointer hover:scale-105 transition-transform duration-500"
        onClick={() => setSelectedImage("/images/Penthouse (6).jpeg")}
      />
    </div>

  </div>
</div>

      {/* Portfolio Section */}
     <div className="max-w-7xl mx-auto overflow-hidden py-14 border-t border-[#4e2825]">

  <div className="text-center mb-10">
    <p className="text-[10px] font-normal text-[#4e2825]/80 uppercase tracking-[0.2em] mb-1">
        OUR PORTFOLIO
    </p>
    <h2 className="font-play text-2xl md:text-4xl text-white mb-3 font-normal tracking-wide">
        Villa Interior <span className="text-white">Design Services in Dubai</span>
    </h2>

    <p className="max-w-2xl mx-auto text-[#CFCFCF] text-xs sm:text-sm font-normal leading-[1.6]">
        From conception to final delivery, Casa Kraft Interior Design & Renovation manages the entire process of designing modern villa interiors, making it seamless and effortless for you.
    </p>
</div>

  {/* Animated Slider Container */}
  <div className="relative overflow-hidden w-full flex whitespace-nowrap group">
    <div className="flex gap-4 animate-marquee hover:[animation-play-state:paused] w-max">
      {/* Duplicating the array to create a seamless infinite loop effect */}
      {[...apartmentGallery, ...apartmentGallery].map((project, index) => (
        <div 
          key={index} 
          className="relative overflow-hidden border border-[#4e2825] rounded-sm shadow-lg cursor-pointer inline-block w-[260px] sm:w-[300px] md:w-[320px] flex-shrink-0"
          onClick={() => setSelectedImage(project.image)}
        >
          <Image
            src={project.image}
            alt={`Penthouse Project ${index + 1}`}
            width={600}
            height={450}
            className="w-full h-[220px] sm:h-[260px] md:h-[230px] object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>
      ))}
    </div>
  </div>
</div>

      {/* Process Section */}
      <div className="bg-[#111111] py-14 border-t border-[#4e2825]">
        <div className="max-w-6xl mx-auto px-4">

          <p className="text-[10px] font-normal text-[#4e2825]/80 uppercase tracking-[0.2em] text-center mb-1">
            HOW WE WORK
          </p>
          <h2 className="font-play text-2xl md:text-4xl text-white text-center mb-3 font-normal tracking-wide">
            Villa Interior Design in Dubai Process
          </h2>

          <p className="text-center text-xs md:text-sm text-[#CFCFCF] mb-10 font-normal max-w-xl mx-auto leading-[1.6]">
            Casa Kraft's villa interior design and fitout process runs through twelve stages, expanded from the company's core six-stage delivery framework to reflect the added complexity of a full villa project spanning multiple rooms, approvals, and trades:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {krSteps.map((step) => (
              <div
                key={step.id}
                className="bg-[#181818]/95 backdrop-blur-lg p-6 sm:p-8 border border-[#4e2825] rounded-sm shadow-xl transition-all duration-300 hover:border-[#743e38]"
              >
                <div className="font-play font-normal text-xl text-white mb-2">
                  {step.id}
                </div>

                <h3 className="font-play text-white text-base md:text-lg mb-2 font-normal tracking-wide">
                  {step.title}
                </h3>

                <p className="text-xs text-[#CFCFCF] leading-relaxed font-normal">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* CTA SECTION */}
     <div className="w-screen ml-[calc(50%-50vw)] bg-[#111111] py-16 border-y border-[#4e2825]/40 font-play">
           <div className="max-w-4xl mx-auto px-4 text-center">
             {/* Top Sub-label */}
             <p className="text-[11px] uppercase tracking-[2px] text-[#4e2825] font-medium mb-3">
               GET IN TOUCH
             </p>
     
             {/* Main Serif Heading */}
             <h2 className="text-[32px] sm:text-[38px] md:text-[44px] font-normal text-white mb-4 leading-[1.12] tracking-[-0.02em]">
               Get In Touch With <span className="font-normal text-white">Casa Kraft</span>
             </h2>
     
             {/* Sub-text */}
             <p className="text-[#CFCFCF] text-xs sm:text-[16px] mb-10 font-normal max-w-xl mx-auto leading-[1.45]">
               Villa Interior Design & Renovation Company in Dubai
             </p>
     
             {/* Action Buttons */}
             <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
               {/* Main Outlined Maroon Button (Hover par solid fill) */}
               <Link
                 href="/gallery"
                 className="w-full sm:w-auto bg-transparent hover:bg-[#4e2825] text-white border-2 border-[#4e2825] hover:border-[#743e38] px-8 py-3.5 text-xs uppercase tracking-widest font-semibold rounded-sm text-center min-w-[190px] transition duration-300"
               >
                 See Our Projects
               </Link>
     
               {/* Secondary Dark Neutral Button */}
               <a
                 href="https://wa.me/971586023677"
                 target="_blank"
                 rel="noopener noreferrer"
                 className="w-full sm:w-auto bg-[#1C1C1C] text-[#F3F1EC] border border-[#3A3A3A] hover:border-[#743e38] hover:text-white px-8 py-3.5 text-xs uppercase tracking-widest font-semibold rounded-sm text-center min-w-[190px] transition duration-300"
               >
                 WhatsApp Us
               </a>
     
               {/* White Border Outline Button */}
               <Link
                 href="/contact-us"
                 className="w-full sm:w-auto border-2 border-white text-white bg-transparent hover:bg-white hover:text-black px-8 py-3.5 text-xs uppercase tracking-widest font-semibold rounded-sm text-center min-w-[190px] transition duration-300"
               >
                 Request Quote
               </Link>
             </div>
           </div>
         </div>

      {/* Areas We Serve */}
      <div className="bg-[#111111] py-14">
        <div className="max-w-7xl mx-auto px-4">

          <div className="text-center mb-10">
            <p className="text-[10px] font-normal text-[#4e2825]/80 uppercase tracking-[0.2em] mb-1">
              LOCATIONS
            </p>
            <h2 className="font-play text-2xl md:text-4xl text-white text-center mb-3 font-normal tracking-wide">
              Areas We Serve
            </h2>

            <p className="text-[#CFCFCF] max-w-3xl mx-auto text-xs md:text-sm font-normal leading-[1.6]">
              Casa Kraft delivers the <a 
                href="https://casakraftinteriors.ae/interior-design-dubai" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
               best interior design services             
 </a> across Dubai's leading residential communities, including:
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {serviceAreas.map((area, index) => {
              const CardContent = (
                <div className="bg-[#181818]/95 backdrop-blur-lg border border-[#4e2825] p-6 rounded-sm h-full transition-all duration-300 hover:border-[#743e38] shadow-lg">
                  <div className="w-10 h-10 rounded-sm bg-[#111111] border border-[#4e2825] flex items-center justify-center mb-4">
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
         <p className="text-[#CFCFCF]  mx-auto text-xs md:text-sm font-normal leading-[1.6] mt-10 text-left">
              each with its own approval authority (Nakheel for Palm Jumeirah, Emaar or Trakhees for several master-planned communities) handled in-house rather than left to the client. Interior styles range from contemporary and minimalist to Moroccan-style and classic Arabic direction, matched to each community and client brief as a licensed contractor with Dubai Municipality approval handled in-house.
            </p>
      </div>

      {/* Bottom Informational Blocks */}
      <div className="max-w-7xl mx-auto space-y-10 py-14 border-t border-[#4e2825]">
        
        {/* Why Apartment Interior Design in Dubai Matters */}
        <div className="max-w-4xl mx-auto bg-[#181818]/95 backdrop-blur-lg border border-[#4e2825] rounded-sm p-6 sm:p-10 space-y-6 shadow-xl">
          <h2 className="font-play text-2xl md:text-3xl text-white font-normal tracking-wide">
            Types of Villas We Design
          </h2>
          <p className="text-[#CFCFCF] text-xs md:text-sm font-normal leading-[1.65]">
           At Casa Kraft Interior Design & Renovation, we offer modern interior designs of villas in Dubai for many different types of residences, each having its own unique architectural style and living demands. Whether it is about designing your brand new property or remodeling an existing one, we at Casa Kraft will provide customized interior design solutions that make use of space efficiently, along with adding functionality and elegance to the property. Our expertise in the field includes designing luxury villas, modern villas, <a 
                href="https://casakraftinteriors.ae/meadows-contemporary-villa" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
               contemporary villas
              </a>, Mediterranean villas, Arabic-style villas, classical villas, smart villas, waterfront villas, and custom-made villas in Dubai. Every project is tailored to the property's layout and the homeowner's vision, ensuring a seamless blend of elegance, comfort, and practicality.
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-[#181818]/95 backdrop-blur-lg border border-[#4e2825] rounded-sm p-6 sm:p-10 space-y-6 shadow-xl">
          <h2 className="font-play text-2xl md:text-3xl text-white font-normal tracking-wide">
            Premium Materials We Use for Villa Interiors
          </h2>
          <p className="text-[#CFCFCF] text-xs md:text-sm font-normal leading-[1.65]">
           Exceptional interior spaces can only be created using superior materials. In Casa Kraft Interior Design & Renovation, we carefully source premium materials that are durable yet elegant. We offer you the chance to choose from a variety of natural stones such as marble, porcelain tiles, engineered wooden floors, solid wooden flooring, quartz and granite countertops, decorative wall panels, luxury wall coverings, micro cement finishes, high-grade paints, glass and metals, and upholstery fabrics, depending on your preferred style and budget. Every material is selected to complement the overall design while delivering long-lasting performance and a refined finish throughout your home.
          </p>
        </div>

       {/* Project Timeline Section */}
<div className="max-w-4xl mx-auto bg-[#181818]/95 backdrop-blur-lg border border-[#4e2825] rounded-sm p-6 sm:p-10 space-y-6 mt-12 shadow-xl">
  <div className="space-y-2">
    <h2 className="font-play text-2xl md:text-3xl text-white font-normal tracking-wide">
      Project <span className="text-white">Timeline</span>
    </h2>
    <p className="text-[#CFCFCF] text-xs md:text-sm font-normal leading-[1.65]">
      The timeline for an interior design project in Dubai depends on the property's size, design complexity, material availability, custom joinery requirements, and authority approvals. The table below outlines typical project stages to help you plan your interior design journey.
    </p>
  </div>

  {/* Table 1: Stages */}
  <div className="overflow-x-auto">
    <table className="w-full table-fixed text-left border-collapse border border-[#4e2825] text-xs md:text-sm text-[#CFCFCF]">
      <thead>
        <tr className="bg-[#111111] text-white font-play font-normal border-b border-[#4e2825]">
          <th className="p-3 w-3/5 border-r border-[#4e2825]">Project Stage</th>
          <th className="p-3 w-2/5">Typical Timeline</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-[#4e2825]">
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#4e2825]">Initial Consultation</td>
          <td className="p-3">1 day</td>
        </tr>
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#4e2825]">Site Visit & Measurements</td>
          <td className="p-3">1–2 days</td>
        </tr>
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#4e2825]">Concept Design & Mood Board</td>
          <td className="p-3">3–5 days</td>
        </tr>
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#4e2825]">3D Design & Space Planning</td>
          <td className="p-3">1–2 weeks</td>
        </tr>
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#4e2825]">Material & Furniture Selection</td>
          <td className="p-3">1–2 weeks</td>
        </tr>
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#4e2825]">Final Design Approval</td>
          <td className="p-3">2–5 days</td>
        </tr>
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#4e2825]">Authority Approvals (if required)</td>
          <td className="p-3">1–3 weeks</td>
        </tr>
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#4e2825]">Custom Joinery Manufacturing</td>
          <td className="p-3">3–6 weeks</td>
        </tr>
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#4e2825]">Interior Fit-Out & Installation</td>
          <td className="p-3">4–10 weeks</td>
        </tr>
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#4e2825]">Final Inspection & Handover</td>
          <td className="p-3">2–5 days</td>
        </tr>
      </tbody>
    </table>
  </div>

  <div className="pt-4 space-y-3 border-t border-[#4e2825]">
    <h3 className="font-play text-lg text-white font-normal tracking-wide">
      Estimated total project duration:
    </h3>

    {/* Table 2: Total Duration */}
    <div className="overflow-x-auto">
      <table className="w-full table-fixed text-left border-collapse border border-[#4e2825] text-xs md:text-sm text-[#CFCFCF]">
        <thead>
          <tr className="bg-[#111111] text-white font-play font-normal border-b border-[#4e2825]">
            <th className="p-3 w-3/5 border-r border-[#4e2825]">Project Type</th>
            <th className="p-3 w-2/5">Typical Completion Time</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#4e2825]">
          <tr>
            <td className="p-3 font-medium text-white border-r border-[#4e2825]">Single-Room Interior Design</td>
            <td className="p-3">2–4 weeks</td>
          </tr>
          <tr>
            <td className="p-3 font-medium text-white border-r border-[#4e2825]">Multiple-Room Interior Design</td>
            <td className="p-3">6–10 weeks</td>
          </tr>
          <tr>
            <td className="p-3 font-medium text-white border-r border-[#4e2825]">Complete Villa Interior Design</td>
            <td className="p-3">10–20 weeks</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <p className="text-xs text-[#CFCFCF] font-normal leading-[1.65]">
    Timelines above are estimates and may vary depending on villa size, scope of work, material lead times, custom joinery, and approval requirements. Casa Kraft provides a detailed, project-specific schedule during your consultation.
  </p>
</div>

       {/* Pricing Guide Section */}
<div className="max-w-4xl mx-auto bg-[#181818]/95 backdrop-blur-lg border border-[#4e2825] rounded-sm p-6 sm:p-10 space-y-6 mt-12 shadow-xl">
  <h3 className="font-play text-xl md:text-2xl text-white font-normal tracking-wide">
    Project <span className="text-white">Cost</span>
  </h3>
  <p className="text-[#CFCFCF] text-xs md:text-sm font-normal leading-[1.65]">
    Villa interior pricing in Dubai varies by villa size, material grade, and how many rooms are included in scope. The table below gives estimated cost ranges to help with initial budgeting — Casa Kraft confirms the exact figure with an itemized quote after the site visit and 3D design stage.
  </p>

  <div className="overflow-x-auto">
    <table className="w-full text-left border-collapse border border-[#4e2825] text-xs md:text-sm text-[#CFCFCF]">
      <thead>
        <tr className="bg-[#111111] text-white font-play font-normal border-b border-[#4e2825]">
          <th className="p-3 border-r border-[#4e2825]">Scope</th>
          <th className="p-3 border-r border-[#4e2825]">What's Included</th>
          <th className="p-3">Estimated Cost (AED)</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-[#4e2825]">
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#4e2825]">Single-Room Refresh</td>
          <td className="p-3 border-r border-[#4e2825]">One room (e.g. majlis-only or kitchen-only) — design, materials, furniture</td>
          <td className="p-3">25,000 – 60,000</td>
        </tr>
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#4e2825]">Multi-Room Package</td>
          <td className="p-3 border-r border-[#4e2825]">Selected rooms (e.g. living + dining + bedrooms) under one design concept</td>
          <td className="p-3">80,000 – 200,000</td>
        </tr>
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#4e2825]">Full-Villa Turnkey</td>
          <td className="p-3 border-r border-[#4e2825]">Every room — living, bedrooms, kitchen, bathrooms, majlis, outdoor, pool styling</td>
          <td className="p-3">350,000 – 900,000+</td>
        </tr>
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#4e2825]">Add-On Services</td>
          <td className="p-3 border-r border-[#4e2825]">Custom joinery, lighting design, 3D rendering, approvals handling</td>
          <td className="p-3">5,000 – 40,000 per item</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p className="text-500/90 text-xs italic mt-4">
    ⚠️ These are estimated market ranges for budgeting purposes only. Confirm current rate card figures with Casa Kraft before publishing.
  </p>
</div>

       {/* Villa Interiors vs. Villa Renovation Comparison */}
<div className="max-w-4xl mx-auto bg-[#181818]/95 backdrop-blur-lg border border-[#4e2825] rounded-sm p-6 sm:p-10 space-y-6 mt-12 shadow-xl">
  <h3 className="font-play text-xl md:text-2xl text-white font-normal tracking-wide">
    Villa Interiors vs. <span className="text-white">Villa Renovation</span>
  </h3>
  <p className="text-[#CFCFCF] text-xs md:text-sm font-normal leading-[1.65]">
    Villa owners comparing options often ask about villa interiors vs <a 
                href="https://casakraftinteriors.ae/villa-renovation" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
               villa renovation
              </a> before booking a consultation. The table below breaks down the two services side by side.
  </p>

  <div className="overflow-x-auto">
    <table className="w-full text-left border-collapse border border-[#4e2825] text-xs md:text-sm text-[#CFCFCF]">
      <thead>
        <tr className="bg-[#111111] text-white font-play font-normal border-b border-[#4e2825]">
          <th className="p-3 border-r border-[#4e2825]">Aspect</th>
          <th className="p-3 border-r border-[#4e2825]">Villa Interiors</th>
          <th className="p-3">Villa Renovation</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-[#4e2825]">
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#4e2825]">Scope</td>
          <td className="p-3 border-r border-[#4e2825]">Layout, furniture, finishes, and styling within the existing structure</td>
          <td className="p-3">Structural changes , walls, plumbing, electrical, or layout modification</td>
        </tr>
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#4e2825]">Structural work</td>
          <td className="p-3 border-r border-[#4e2825]">Not included</td>
          <td className="p-3">Included</td>
        </tr>
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#4e2825]">Typical trigger</td>
          <td className="p-3 border-r border-[#4e2825]">New villa furnishing, style refresh, or handover styling</td>
          <td className="p-3">Outdated layout, damage, or a major structural upgrade</td>
        </tr>
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#4e2825]">Approvals needed</td>
          <td className="p-3 border-r border-[#4e2825]">Minimal — limited to specific fit-out elements where applicable</td>
          <td className="p-3">Dubai Municipality, Trakhees, DDA, Nakheel, or Emaar as applicable</td>
        </tr>
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#4e2825]">Typical timeline</td>
          <td className="p-3 border-r border-[#4e2825]">Shorter — varies by room count and material lead times</td>
          <td className="p-3">Longer  varies by scope of structural work</td>
        </tr>
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#4e2825]">Best suited for</td>
          <td className="p-3 border-r border-[#4e2825]">New villa owners, handover styling, room-by-room refreshes</td>
          <td className="p-3">Villas needing structural or layout changes before restyling</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

        {/* Common Mistakes Homeowners Make Section */}
<div className="max-w-4xl mx-auto bg-[#181818]/95 backdrop-blur-lg border border-[#4e2825] rounded-sm p-6 sm:p-10 space-y-6 mt-12 shadow-xl">
  <div className="space-y-2">
    <h2 className="font-play text-2xl md:text-3xl text-white font-normal tracking-wide">
      Common Mistakes Homeowners Make <span className="text-white">During Interior Design Projects</span>
    </h2>
    <p className="text-[#CFCFCF] text-xs md:text-sm font-normal leading-[1.65]">
      Designing a luxury home needs thoughtful planning. The following are common mistakes to avoid to save yourself from wasting valuable time and money and to have a perfect end product.
    </p>
  </div>

  <div className="space-y-4">
    <div>
      <h3 className="font-play text-lg text-white font-normal tracking-wide">Choose Style Over Function</h3>
      <p className="text-xs md:text-sm text-[#CFCFCF] font-normal leading-[1.65]">
        The best home design not only looks good but also helps you carry out your activities without any difficulty.
      </p>
    </div>

    <div>
      <h3 className="font-play text-lg text-white font-normal tracking-wide">Ignore Storage Requirements</h3>
      <p className="text-xs md:text-sm text-[#CFCFCF] font-normal leading-[1.65]">
        Inadequate storage space can cause your house to look untidy and messy. Smart storage is our hallmark for all rooms.
      </p>
    </div>

    <div>
      <h3 className="font-play text-lg text-white font-normal tracking-wide">Select Materials Before Conceptualization</h3>
      <p className="text-xs md:text-sm text-[#CFCFCF] font-normal leading-[1.65]">
        It is best to select materials after having a concept in mind.
      </p>
    </div>

    <div>
      <h3 className="font-play text-lg text-white font-normal tracking-wide">Neglect Lighting</h3>
      <p className="text-xs md:text-sm text-[#CFCFCF] font-normal leading-[1.65]">
        Lighting plays an important role in creating a cozy and welcoming environment. Proper lighting adds warmth to spaces.
      </p>
    </div>

    <div>
      <h3 className="font-play text-lg text-white font-normal tracking-wide">Hiring Multiple Contractors</h3>
      <p className="text-xs md:text-sm text-[#CFCFCF] font-normal leading-[1.65]">
        Having different designers, joiners, and contractors for each activity can result in confusion and delays. Our turnkey solution takes care of everything.
      </p>
    </div>
  </div>
</div>

       {/* Common Interior Design Challenges We Solve Section */}
<div className="max-w-4xl mx-auto bg-[#181818]/95 backdrop-blur-lg border border-[#4e2825] rounded-sm p-6 sm:p-10 space-y-6 mt-12 shadow-xl">
  <div className="space-y-2">
    <h2 className="font-play text-2xl md:text-3xl text-white font-normal tracking-wide">
      Common Interior Design <span className="text-white">Challenges We Solve</span>
    </h2>
    <p className="text-[#CFCFCF] text-xs md:text-sm font-normal leading-[1.65]">
      Every house comes with its own set of design problems. Our group creates solutions that optimize function without compromising luxury.
    </p>
  </div>

  <ul className="list-disc list-inside space-y-2 text-[#CFCFCF] text-xs md:text-sm font-normal leading-[1.65]">
    <li>Limited storage space with no room for basic needs.</li>
    <li>Poor space planning hampers usability.</li>
    <li>Outdated interiors that do not match your present-day life.</li>
    <li>Insufficient natural and artificial light.</li>
    <li>Small spaces that feel constricted or isolated.</li>
    <li>Inefficient kitchen designs that do not have sufficient space for work.</li>
    <li>Lack of storage space in bathrooms.</li>
    <li>Non-uniform finishes and materials within the interior of the house.</li>
    <li>Difficulties in coordinating different contractors working on the job.</li>
    <li>Project delays due to a lack of proper project management.</li>
  </ul>

  <p className="text-[#CFCFCF] text-xs md:text-sm font-normal leading-[1.65] pt-2 border-t border-[#4e2825]">
    With proper planning and excellent craftsmanship, our interiors become both luxurious and functional.
  </p>
</div>

        

       

      </div>

      {/* Testimonials Block */}
      <div className="max-w-4xl mx-auto bg-[#181818]/95 backdrop-blur-lg border border-[#4e2825] rounded-sm p-6 sm:p-10 space-y-6 mt-12 shadow-xl">
        <TestimonialCarousel />
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto bg-[#181818]/95 backdrop-blur-lg border border-[#4e2825] rounded-sm p-6 sm:p-10 my-14 space-y-6 shadow-xl">
        <div className="text-center">
          <p className="text-[10px] font-normal text-[#4e2825]/80 uppercase tracking-[0.2em] mb-1">
            SUPPORT
          </p>
          <h2 className="font-play text-2xl md:text-4xl text-white font-normal tracking-wide">
            <span className="text-white">FAQs</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((item, index) => (
            <details
              key={index}
              className="group border-b border-[#4e2825] py-4"
            >
              <summary className="flex items-center justify-between cursor-pointer list-none">
                <span className="font-play text-sm sm:text-base text-white text-left font-normal tracking-wide">
                  {item.question}
                </span>
                <span className="ml-3 text-white text-lg font-light">
                  +
                </span>
              </summary>
              <p className="mt-3 text-xs sm:text-sm font-normal text-[#CFCFCF] leading-relaxed">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/95 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-5xl w-full">
            <button
              className="absolute -top-10 right-0 text-white text-2xl font-light hover:text-[#743e38] transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              ✕
            </button>

            <Image
              src={selectedImage}
              alt="Preview"
              width={1200}
              height={800}
              className="w-full h-auto object-contain rounded-sm border border-[#4e2825] shadow-2xl"
            />
          </div>
        </div>
      )}

     {/* Bottom Footer Callout & Showroom Section */}
<div className="text-center max-w-3xl mx-auto space-y-4 py-10">
  <h2 className="font-play text-2xl md:text-4xl font-normal text-white tracking-wide">
    Visit Casa Kraft's <span className="text-white">Showroom</span>
  </h2>
  
  <p className="text-sm sm:text-base leading-relaxed text-[#CFCFCF] font-normal">
   Casa Kraft Interior Design & Renovation, The Curve Building, Showroom G11, Sheikh Zayed Service Road, Dubai, UAE. Phone/WhatsApp: +971 58 602 3677. Landline: +971 4 420 8855. Email: info@casakraft.ae.
  </p>

  <p className="text-sm sm:text-base leading-relaxed text-[#CFCFCF] font-normal pt-2">
    Hire a villa interior design expert in Dubai today — <a 
                href="https://casakraftinteriors.ae/contact-us" 
                className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
              >
               book a consultation
              </a> with Casa Kraft and get a free quote after your site visit and 3D design walkthrough.
  </p>
</div>
    </section>
  );
};

export default DProjects;