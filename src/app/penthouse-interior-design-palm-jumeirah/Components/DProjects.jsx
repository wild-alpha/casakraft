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
        " It was really amazing to work with Casa Kraft Interiors. They knew what we wanted and made our penthouse look like a luxury and comfortable house. The whole process went well, and we got results that exceeded our expectations.",
      author: "Aisha Al Hammadi",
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
  { image: "/images/Penthouse (2).jpeg"},
  { image: "/images/Penthouse (3).jpeg" },
  { image: "/images/Penthouse (4).jpeg" },
  { image: "/images/Penthouse (5).jpeg" },
];

const krSteps = [
  {
    id: '01',
    title: 'Initial Consultation & Brief',
    desc: ' A first meeting at the showroom or on-site where we map budget, how the space is actually used day to day, and any style direction the client already has in mind. This becomes the reference brief every later decision gets checked against.',
  },
  {
    id: '02',
    title: 'Site Visit & Measurement',
    desc: 'Our team surveys the unit in person, recording structural conditions, glazing and window details, ceiling heights, and terrace or balcony specifics where relevant. These measurements feed straight into the concept and 3D stages, so nothing gets redesigned later over a missed dimension.',
  },
  {
    id: '03',
    title: 'Concept Development & Moodboarding',
    desc: 'Before any detailed drawing starts, we settle the material palette, colour direction, and overall style contemporary, timeless, or a specific reference the client brings through moodboards and material samples. The look of the space gets agreed in principle here, so the 3D stage is refining a direction rather than inventing one.',
  },
  {
    id: '04',
    title: '3D Design & Visualization',
    desc: ' Full 3D renders and walkthroughs of every room let the client see the finished space layout, finishes, lighting before any material is ordered or joinery is cut. Revisions happen on screen at this stage, which is far cheaper than revisions on-site once execution starts.',
  },
  {
    id: '05',
    title: 'Material & Finish Selection',
    desc: 'Stone, joinery finishes, and fabric choices get confirmed against the approved concept and 3D visuals usually against physical samples rather than renders alone, since stone veining and wood grain read differently in person. Everything is locked here before it is priced in the quotation.',
  },
  {
    id: '06',
    title: ' Detailed Quotation',
    desc: 'An itemized quotation broken down by room and scope joinery, flooring, MEP, finishes instead of one lump-sum figure, so the client can see exactly where the budget goes and adjust scope room by room if needed.',
  },
  {
    id: '07',
    title: 'Approvals & NOC',
    desc: 'Dubai Municipality, Dubai Civil Defence, and the relevant developer authority Nakheel or Trakhees for a Palm Jumeirah unit all sign off before work begins, with Casa Kraft in-house team handling every submission directly. The client is not the one chasing paperwork.',
  },
  {
    id: '08',
    title: 'Execution, Joinery & Fit-Out',
    desc: 'This is where the design becomes physical: on-site build work, bespoke joinery installation, and MEP coordination all run in parallel under the same in-house team rather than being handed between separate contractors. Regular site updates keep the client informed through this stage.',
  },
  {
    id: '09',
    title: 'Final Styling, Quality Check & Handover',
    desc: ' Furniture and final styling go in once the build is otherwise complete. A full snag list is closed out joinery alignment, finish quality, MEP function all checked before a final walkthrough confirms the space matches what was agreed at the 3D stage, and it is handed over turnkey.',
  },
];

const serviceAreas = [
  { title: "Dubai Marina", link: "/interior-design-dubai-marina" },
  { title: "Downtown Dubai", link: "/interior-design-downtown-dubai" },
  { title: "Business Bay", link: "/interior-design-company-business-bay" },
  { title: "Palm Jumeirah" },
  { title: "Jumeirah Lake Towers" },
  { title: "Dubai Hills Estate" },
  { title: "Dubai Creek Harbour" },
  { title: "Bluewaters Island" },
];

const faqs = [
  {
    question: 'How much does penthouse interior design cost in Palm Jumeirah?',
    answer:
      'Costs generally range from AED 400 to 900+ per square foot depending on finish level, materials, and whether smart-home automation is included. Larger, fully bespoke units sit at the higher end of that range.',
  },
  {
    question: 'How long does a penthouse interior design project take?',
    answer:
      'A full penthouse project typically runs 10 to 20 weeks from initial consultation to handover, depending on size, approval timelines, and the extent of custom joinery involved.',
  },
  {
    question: 'Do you provide 3D visualization before starting a penthouse project?',
    answer:
      'Yes. Casa Kraft provides full 3D design visualization before any material orders or construction begins, so clients can review the layout and finishes in advance.',
  },
  {
    question: 'Is penthouse interior design more expensive than villa interior design in Palm Jumeirah?',
    answer:
      ' It can be, largely due to higher-spec finishes, more extensive bespoke joinery, and the technical complexity of double-height ceilings and large glazing. Villa renovation in Dubai currently runs AED 150–400 per sq ft as a comparison point.',
  },
  {
    question: 'Who is the best penthouse interior design company in Palm Jumeirah?',
    answer:
      'Casa Kraft Interior Design & Renovation has 8+ years of experience and 200+ residential projects, with in-house approvals handled across Dubai Municipality, Civil Defense, Trakhees, and DDA, a full-service alternative to managing design, joinery, and approvals through separate contractors.',
  },
  {
    question: 'Can one company handle penthouse design, joinery, and approvals together?',
    answer:
      'Yes. Casa Kraft manages the full journey design, custom joinery, and regulatory approvals under a single contract, which removes the coordination gaps that come from hiring separate firms for each stage.',
  },
  {
    question: 'How do I hire a penthouse interior designer in Dubai?',
    answer:
      ' Start with a free consultation to share your brief, budget, and timeline. Casa Kraft follows up with a site visit and 3D concept before any commitment, so you can see the direction before signing off on execution.',
  },
];

const DProjects = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="bg-[#111111] text-[#CFCFCF] px-4 sm:px-10 md:px-16 lg:px-20 py-16 font-play">
      
      {/* Top Content Block */}
    <div className="max-w-7xl mx-auto py-14">
  <div className="grid md:grid-cols-2 gap-10 items-center">

    {/* Left Side - Text */}
    <div>
      <h2 className="font-play text-2xl md:text-4xl text-white mb-6 font-normal tracking-wide">
        Why <span className="text-white"> <a href="https://casakraftinteriors.ae/interior-design-palm-jumeirah" className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300">
        Palm Jumeirah </a></span> Penthouses Need a Different Design Approach
      </h2>

      <p className="text-[#CFCFCF] text-xs md:text-sm font-normal leading-[1.65]">
        There are certain structural differences between a penthouse and an ordinary apartment, which is why the concept of standard interior design cannot be applied to the former. Planning is needed to balance issues such as lighting, heating, and space with the help of double ceiling heights, glazing, and terraces.
        This is why choosing a professional penthouse interior design company in Dubai matters. The interior of a luxury penthouse not only adds value to its architecture but also makes the investment worthwhile. That is the reason why people prefer penthouse interior designers in Palm Jumeirah over a general construction firm.
      </p>
    </div>

    {/* Right Side - Image with controlled height */}
    <div className="relative overflow-hidden border border-[#4e2825] rounded-sm shadow-xl">
      <Image
        src="/images/Penthouse (6).jpeg"
        alt="Villa Interior Design Dubai"
        width={700}
        height={500}
        className="w-full h-[280px] md:h-[320px] object-cover cursor-pointer hover:scale-105 transition-transform duration-500"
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
      Penthouse Interior <span className="text-white">Design Portfolio</span>
    </h2>

    <p className="max-w-2xl mx-auto text-[#CFCFCF] text-xs sm:text-sm font-normal leading-[1.6]">
      Explore a curated selection of luxury penthouses in Palm Jumeirah, showcasing bespoke joinery, expansive ocean view layouts, premium marble finishes, and tailored architectural craftsmanship.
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
            How Your Penthouse Project <span className="text-white">Comes to Life</span>
          </h2>

          <p className="text-center text-xs md:text-sm text-[#CFCFCF] mb-10 font-normal max-w-xl mx-auto leading-[1.6]">
            The penthouse interior design process in Dubai involves more coordination than a standard apartment project, simply because more trades and approvals are involved. Casa Kraft runs this in nine stages:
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
               Luxury Penthouse Interior Design & Fit-Out Specialists in Palm Jumeirah, Dubai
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
              Dubai Communities <span className="text-white">We Serve</span>
            </h2>

            <p className="text-[#CFCFCF] max-w-3xl mx-auto text-xs md:text-sm font-normal leading-[1.6]">
              Our team manages approvals from authorities such as Nakheel, Emaar, Trakhees, and Dubai Municipality, ensuring a smooth project from start to finish. We create contemporary, minimalist, Moroccan-style and classic Arabic interiors, tailoring every design to the community, property, and client's vision. 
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
      </div>

      {/* Bottom Informational Blocks */}
      <div className="max-w-7xl mx-auto space-y-10 py-14 border-t border-[#4e2825]">
        
        {/* Why Apartment Interior Design in Dubai Matters */}
        <div className="max-w-4xl mx-auto bg-[#181818]/95 backdrop-blur-lg border border-[#4e2825] rounded-sm p-6 sm:p-10 space-y-6 shadow-xl">
          <h2 className="font-play text-2xl md:text-3xl text-white font-normal tracking-wide">
            <span className="text-white">Casa Kraft vs. Multiple Contractors:</span> What's the Difference?
          </h2>
          <p className="text-[#CFCFCF] text-xs md:text-sm font-normal leading-[1.65]">
            By Choosing Casa Kraft, which is among the Top penthouse interior design companies in Dubai, you get your design, joinery, approvals, and project management from a single experienced team through a single contract. You won’t need to coordinate with various contractors because you will only have one point of contact for your design, joinery, approvals, and project management.<br/><br/>
            Our own team takes care of approvals and NOCs from the relevant authority, thus ensuring that there aren’t any delays in the process. There will be better communication, no coordination problems among various vendors and consistent quality because of this method. Even after the completion of your project, you will have post-handover support provided to you under the same contract.
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-[#181818]/95 backdrop-blur-lg border border-[#4e2825] rounded-sm p-6 sm:p-10 space-y-6 shadow-xl">
          <h2 className="font-play text-2xl md:text-3xl text-white font-normal tracking-wide">
            Get Modern Penthouse <span className="text-white">Design Solutions</span> By Casa Kraft
          </h2>
          <p className="text-[#CFCFCF] text-xs md:text-sm font-normal leading-[1.65]">
           Straight lines, neutral background, and just one or two elements to create impact rather than many elements are the foundations on which a modern penthouse design is built. The Casa Kraft team takes the unique characteristics of each penthouse into consideration when designing the interior glazing, height of the ceiling, and the presence of views of water, which affect the extent to which the minimalism of the design can go. Both acoustic and thermal comfort are considered as part of the aesthetics, so the finished space looks contemporary and actually lives well day to day.
          </p>
        </div>

        

        {/* Pricing Guide Section */}
        <div className="max-w-4xl mx-auto bg-[#181818]/95 backdrop-blur-lg border border-[#4e2825] rounded-sm p-6 sm:p-10 space-y-6 mt-12 shadow-xl">
          <h3 className="font-play text-xl md:text-2xl text-white font-normal tracking-wide">
            Palm Jumeirah Penthouse Interior Design <span className="text-white">Pricing Guide</span>
          </h3>
          <p className="text-[#CFCFCF] text-xs md:text-sm font-normal leading-[1.65]">
            Penthouse interior design cost in Dubai depends on the finish level, the extent of custom joinery, and whether smart home automation is included. Understanding the price per sq ft up front helps set a realistic budget before design work starts. These are indicative Dubai market ranges; get a free, project-specific quote for exact costs. For context, villa renovation in Dubai currently runs AED 150–400 per sq ft; the higher penthouse range reflects larger glazing packages, higher-spec finishes, and more extensive bespoke joinery.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse border border-[#4e2825] text-xs md:text-sm text-[#CFCFCF]">
              <thead>
                <tr className="bg-[#111111] text-white font-play font-normal border-b border-[#4e2825]">
                  <th className="p-3 border-r border-[#4e2825]">Finish level</th>
                  <th className="p-3 border-r border-[#4e2825]">Approx. cost per sqft (AED)</th>
                  <th className="p-3 border-r border-[#4e2825]">Est. total cost*</th>
                  <th className="p-3">What it typically includes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#4e2825]">
                <tr>
                  <td className="p-3 font-medium text-white border-r border-[#4e2825]">Refined contemporary</td>
                  <td className="p-3 border-r border-[#4e2825]">400–550</td>
                  <td className="p-3 border-r border-[#4e2825]">AED 1.80M – 2.48M</td>
                  <td className="p-3">Quality materials, custom joinery in key rooms, standard MEP</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-white border-r border-[#4e2825]">High-end luxury</td>
                  <td className="p-3 border-r border-[#4e2825]">550–750</td>
                  <td className="p-3 border-r border-[#4e2825]">AED 2.48M – 3.38M</td>
                  <td className="p-3">Premium stone/marble, full bespoke joinery, smart-home integration</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-white border-r border-[#4e2825]">Ultra-luxury</td>
                  <td className="p-3 border-r border-[#4e2825]">750–900+</td>
                  <td className="p-3 border-r border-[#4e2825]">AED 3.38M – 4.05M+</td>
                  <td className="p-3">Imported materials, full automation, fully custom furniture</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Penthouse vs. Apartment Interior Design Comparison */}
        <div className="max-w-4xl mx-auto bg-[#181818]/95 backdrop-blur-lg border border-[#4e2825] rounded-sm p-6 sm:p-10 space-y-6 mt-12 shadow-xl">
          <h3 className="font-play text-xl md:text-2xl text-white font-normal tracking-wide">
            Penthouse vs. Apartment <span className="text-white">Interior Design</span>
          </h3>
          <p className="text-[#CFCFCF] text-xs md:text-sm font-normal leading-[1.65]">
            Penthouse vs. apartment interior design in Dubai differs in more than square footage, whether you're comparing a compact unit against a full-floor residence:
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse border border-[#4e2825] text-xs md:text-sm text-[#CFCFCF]">
              <thead>
                <tr className="bg-[#111111] text-white font-play font-normal border-b border-[#4e2825]">
                  <th className="p-3 border-r border-[#4e2825]">Aspect</th>
                  <th className="p-3 border-r border-[#4e2825]">Penthouse</th>
                  <th className="p-3">Standard apartment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#4e2825]">
                <tr>
                  <td className="p-3 font-medium text-white border-r border-[#4e2825]">Ceiling height</td>
                  <td className="p-3 border-r border-[#4e2825]">Often double-height in living areas</td>
                  <td className="p-3">Standard single-height</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-white border-r border-[#4e2825]">Glazing</td>
                  <td className="p-3 border-r border-[#4e2825]">Extensive floor-to-ceiling, multiple exposures</td>
                  <td className="p-3">Standard window sizes</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-white border-r border-[#4e2825]">Outdoor space</td>
                  <td className="p-3 border-r border-[#4e2825]">Private terrace, sometimes multiple</td>
                  <td className="p-3">Balcony or none</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-white border-r border-[#4e2825]">Layout</td>
                  <td className="p-3 border-r border-[#4e2825]">Larger, open-plan, sometimes multi-level</td>
                  <td className="p-3">Compact, single-level</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-white border-r border-[#4e2825]">Interior design cost per sq ft</td>
                  <td className="p-3 border-r border-[#4e2825]">Higher larger glazing packages and more bespoke joinery increase cost</td>
                  <td className="p-3">Lower smaller footprint and simpler layout typically reduce cost</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-white border-r border-[#4e2825]">Joinery & custom furniture</td>
                  <td className="p-3 border-r border-[#4e2825]">Extensive bespoke joinery common</td>
                  <td className="p-3">Standard or semi-custom joinery common</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-xs text-[#CFCFCF] font-normal leading-[1.65]">
            Understanding these differences up front helps set the right budget and timeline before design work starts. Casa Kraft can confirm exactly where your specific unit falls during a free consultation, rather than leaving you to estimate from general ranges alone.
          </p>
        </div>

        {/* Penthouse Design Styles We Specialize In */}
        <div className="max-w-4xl mx-auto bg-[#181818]/95 backdrop-blur-lg border border-[#4e2825] rounded-sm p-6 sm:p-10 space-y-6 mt-12 shadow-xl">
          <div className="space-y-2">
            <h2 className="font-play text-2xl md:text-3xl text-white font-normal tracking-wide">
              Penthouse Design Styles <span className="text-white">We Specialize In</span>
            </h2>
            <p className="text-[#CFCFCF] text-xs md:text-sm font-normal leading-[1.65]">
              Palm Jumeirah penthouses vary significantly in architecture, and each layout requires a tailored design approach. Casa Kraft delivers bespoke interiors for waterfront, duplex, full-floor sky-palace, Arabic-modern fusion, and terrace-focused penthouses across the island.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="font-play text-lg text-white font-normal tracking-wide">Waterfront Penthouse Interior Design</h3>
              <p className="text-xs md:text-sm text-[#CFCFCF] font-normal leading-[1.65]">
                The waterfronts of all penthouses of Palm Jumeirah are designed in different ways, and thus, depending on the exposure and view from the window, Casa Kraft designs the interiors using UV-resistant materials and automated shades with careful positioning of furniture.
              </p>
            </div>

            <div>
              <h3 className="font-play text-lg text-white font-normal tracking-wide">Duplex Penthouses, Palm Jumeirah</h3>
              <p className="text-xs md:text-sm text-[#CFCFCF] font-normal leading-[1.65]">
                Duplex penthouses consist of two floors, where living quarters are on the lower level while bedrooms are placed on the upper level. Circulation, light, and stairs should be designed to link both levels and make one whole interior.
              </p>
            </div>

            <div>
              <h3 className="font-play text-lg text-white font-normal tracking-wide">Full Floor Sky-Palace style Penthouses</h3>
              <p className="text-xs md:text-sm text-[#CFCFCF] font-normal leading-[1.65]">
                A full floor penthouse offers complete privacy, large spaces, and maximum impact of views. In such a type of penthouse, Casa Kraft focuses on structural planning, glazing and joinery.
              </p>
            </div>

            <div>
              <h3 className="font-play text-lg text-white font-normal tracking-wide">Arabic-Modern Fusion Penthouse Design</h3>
              <p className="text-xs md:text-sm text-[#CFCFCF] font-normal leading-[1.65]">
                This style is a fusion of Arabic elements with a modern interior design concept. Casa Kraft usually incorporates mashrabiya screens, geometrical shapes, stones, and wood into the design to ensure that the style looks elegant rather than cluttered.
              </p>
            </div>

            <div>
              <h3 className="font-play text-lg text-white font-normal tracking-wide">Private Terrace Penthouses</h3>
              <p className="text-xs md:text-sm text-[#CFCFCF] font-normal leading-[1.65]">
                Some penthouses on Palm Jumeirah have only a small balcony, but others come with an entire terrace. Casa Kraft creates terrace designs which serve as exterior spaces for lounging that are compatible with the interior and climate conditions of Dubai.
              </p>
            </div>
          </div>
        </div>

        {/* Top Penthouse Interior Design Mistakes Homeowners Make */}
        <div className="max-w-4xl mx-auto bg-[#181818]/95 backdrop-blur-lg border border-[#4e2825] rounded-sm p-6 sm:p-10 space-y-6 mt-12 shadow-xl">
          <div className="space-y-2">
            <h2 className="font-play text-2xl md:text-3xl text-white font-normal tracking-wide">
              Top Penthouse Interior Design <span className="text-white">Mistakes Homeowners Make</span>
            </h2>
            <p className="text-[#CFCFCF] text-xs md:text-sm font-normal leading-[1.65]">
              Even well-funded penthouse projects in Dubai run into avoidable problems. The most common penthouse interior design mistakes include:
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="font-play text-lg text-white font-normal tracking-wide">Skipping the Structural & Glazing Assessment</h3>
              <p className="text-xs md:text-sm text-[#CFCFCF] font-normal leading-[1.65]">
                Moving straight to furniture and finishes without first assessing ceiling height variance, glazing performance, and terrace load limits often leads to costly mid-project changes once the real constraints surface.
              </p>
            </div>

            <div>
              <h3 className="font-play text-lg text-white font-normal tracking-wide">Treating the Terrace as an Afterthought</h3>
              <p className="text-xs md:text-sm text-[#CFCFCF] font-normal leading-[1.65]">
                Leaving outdoor space to a separate "landscaping" phase instead of designing it alongside the interior from day one usually results in a terrace that looks disconnected from the rest of the unit.
              </p>
            </div>

            <div>
              <h3 className="font-play text-lg text-white font-normal tracking-wide">Ordering Furniture Before Finalizing Layout</h3>
              <p className="text-xs md:text-sm text-[#CFCFCF] font-normal leading-[1.65]">
                Buying statement furniture before space planning and joinery drawings are locked often means custom pieces don't fit the final room dimensions, especially in double-height or irregular rooms.
              </p>
            </div>

            <div>
              <h3 className="font-play text-lg text-white font-normal tracking-wide">Underestimating Approval Timelines</h3>
              <p className="text-xs md:text-sm text-[#CFCFCF] font-normal leading-[1.65]">
                Assuming Dubai Municipality, developer NOC, and Civil Defence sign-off will be quick, it can delay handover by weeks if approvals aren't planned into the schedule from the start.
              </p>
            </div>

            <div>
              <h3 className="font-play text-lg text-white font-normal tracking-wide">Splitting Design, Joinery, and Approvals Across Separate Contractors</h3>
              <p className="text-xs md:text-sm text-[#CFCFCF] font-normal leading-[1.65]">
                Coordinating three or more vendors for one penthouse often creates conflicting timelines, mismatched finishes, and unclear accountability if something goes wrong on site.
              </p>
            </div>

            <div>
              <h3 className="font-play text-lg text-white font-normal tracking-wide">Retrofitting Smart-Home Automation After Construction</h3>
              <p className="text-xs md:text-sm text-[#CFCFCF] font-normal leading-[1.65]">
                Adding automation once walls and joinery are finished usually means exposed wiring or design compromises that specifying it during the design phase would have avoided entirely.
              </p>
            </div>
          </div>
        </div>

        {/* Best Materials for Luxury Penthouse Interior Design */}
        <div className="max-w-4xl mx-auto bg-[#181818]/95 backdrop-blur-lg border border-[#4e2825] rounded-sm p-6 sm:p-10 space-y-6 mt-12 shadow-xl">
          <h2 className="font-play text-2xl md:text-3xl text-white font-normal tracking-wide">
            Best Materials for Luxury <span className="text-white">Penthouse Interior Design</span> 
          </h2>
          <p className="text-[#CFCFCF] text-xs md:text-sm font-normal leading-[1.65]">
            Natural stone and Italian marble still top the list for flooring, kitchen islands, and bathroom vanities. Engineered marble does similar work in high traffic spots with less upkeep. Veneered wood and brushed metal add warmth against all that stone and glass. Sustainably sourced materials paired with real greenery, are turning up more often inside the unit and out on the terrace. Every material gets sourced through vetted suppliers, matched against budget before the project starts not after it's already underway.
          </p>
        </div>

        {/* Latest Penthouse Trends in Palm Jumeirah */}
        <div className="max-w-4xl mx-auto bg-[#181818]/95 backdrop-blur-lg border border-[#4e2825] rounded-sm p-6 sm:p-10 space-y-6 mt-12 shadow-xl">
          <h2 className="font-play text-2xl md:text-3xl text-white font-normal tracking-wide">
            Latest Penthouse <span className="text-white">Trends in Palm Jumeirah</span>
          </h2>
          
          <ul className="space-y-3 text-xs md:text-sm text-[#CFCFCF] font-normal list-disc pl-5">
            <li><strong className="text-white font-normal">Smart Home automation systems:</strong> can no longer be considered a bonus because automated lighting, temperature regulation, and integrated audio are already included in any project.</li>
            <li><strong className="text-white font-normal">Sustainable and biophilic designs:</strong> are becoming increasingly common as well; that includes sustainable materials and the use of plants inside the apartment and on the terrace, rather than the addition of them later.</li>
            <li><strong className="text-white font-normal">Open plan living:</strong> is also a standard for such projects; lighting, flooring, and furniture now do the work that used to be done by walls. Casa Kraft incorporates these trends into every penthouse design, offering smart-home solutions and sustainable material options tailored to your lifestyle and budget.</li>
          </ul>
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

      {/* Bottom Footer Callout */}
      <div className="text-center max-w-3xl mx-auto space-y-3 py-10">
        <h2 className="font-play text-2xl md:text-4xl font-normal text-white tracking-wide">
          Design Your Luxury Penthouse <span className="text-white">with Casa Kraft</span> 
        </h2>
        <p className="text-sm sm:text-base leading-relaxed text-[#CFCFCF] font-normal">
          Casa Kraft Interior Design & Renovation designs, builds, and manages approvals for bespoke penthouse interiors across Dubai's premium communities. Visit our Sheikh Zayed Road showroom or browse our portfolio of 200+ residential projects, then <a href="https://casakraftinteriors.ae/contact-us" className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300">
            book a free consultation
          </a> to hire a penthouse interior designer in Dubai and get a detailed quote for your project.
          <br /><br />
          Call/WhatsApp: <a href="https://wa.me/971586023677" className="font-normal text-[#F3F1EC] hover:text-[#743e38] transition-colors duration-300">+971 58 602 3677</a> | Email: <a href="mailto:info@casakraft.ae" className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300">
            info@casakraft.ae
          </a>
        </p>
      </div>

    </section>
  );
};

export default DProjects;