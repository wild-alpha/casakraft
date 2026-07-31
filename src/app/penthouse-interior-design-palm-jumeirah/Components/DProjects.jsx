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
    desc: ' Full 3D renders and walkthroughs of every room let the client see the finished space  layout, finishes, lighting  before any material is ordered or joinery is cut. Revisions happen on screen at this stage, which is far cheaper than revisions on-site once execution starts.',
  },
  {
    id: '05',
    title: 'Material & Finish Selection',
    desc: 'Stone, joinery finishes, and fabric choices get confirmed against the approved concept and 3D visuals usually against physical samples rather than renders alone, since stone veining and wood grain read differently in person. Everything is locked here before it is priced in the quotation.',
  },
   {
    id: '06',
    title: ' Detailed Quotation',
    desc: 'An itemized quotation broken down by room and scope  joinery, flooring, MEP, finishes instead of one lump-sum figure, so the client can see exactly where the budget goes and adjust scope room by room if needed.',
  },
   {
    id: '07',
    title: 'Approvals & NOC',
    desc: 'Dubai Municipality, Dubai Civil Defence, and the relevant developer authority  Nakheel or Trakhees for a Palm Jumeirah unit  all sign off before work begins, with Casa Kraft in-house team handling every submission directly. The client is not the one chasing paperwork.',
  },
   {
    id: '08',
    title: 'Execution, Joinery & Fit-Out',
    desc: 'This is where the design becomes physical: on-site build work, bespoke joinery installation, and MEP coordination all run in parallel under the same in-house team rather than being handed between separate contractors. Regular site updates keep the client informed through this stage.',
  },
   {
    id: '09',
    title: 'Final Styling, Quality Check & Handover',
    desc: ' Furniture and final styling go in once the build is otherwise complete. A full snag list is closed out  joinery alignment, finish quality, MEP function all checked  before a final walkthrough confirms the space matches what was agreed at the 3D stage, and it is handed over turnkey.',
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
    <section className="px-6 py-14 text-[#C8B9A7] bg-[#0D0E0D] font-sans">
      
      {/* Top Content Block */}
      <div className="max-w-7xl mx-auto py-14">
        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* Left Side - Text */}
          <div>
            <h2 className="text-2xl md:text-4xl font-serif text-white mb-6 font-normal">
              Why   <span className="text-[#B89D6A]"> <a href="https://casakraftinteriors.ae/interior-design-palm-jumeirah" className="font-bold hover:underline text-[#B89D6A]">
Palm Jumeirah </a></span> Penthouses Need a Different Design Approach
            </h2>

            <p className="text-[#C8B9A7] text-xs md:text-sm font-light leading-relaxed mb-6">
              There are certain structural differences between a penthouse and an ordinary apartment, which is why the concept of standard interior design cannot be applied to the former. Planning is needed to balance issues such as lighting, heating, and space with the help of double ceiling heights, glazing, and terraces.
This is why choosing a professional penthouse interior design company in Dubai matters. The interior of a luxury penthouse not only adds value to its architecture but also makes the investment worthwhile.  That is the reason why people prefer penthouse interior designers in Palm Jumeirah over a general construction firm.            </p>
         <h2 className="text-2xl md:text-4xl font-serif text-white mb-6 font-normal">
            Get Modern Penthouse   <span className="text-[#B89D6A]">Design Solutions</span> By Casa Kraft
            </h2>

            <p className="text-[#C8B9A7] text-xs md:text-sm font-light leading-relaxed">
              Straight lines, neutral background, and just one or two elements to create impact rather than many elements are the foundations on which a modern penthouse design is built. The Casa Kraft team takes the unique characteristics of each penthouse into consideration when designing the interior glazing, height of the ceiling, and the presence of views of water, which affect the extent to which the minimalism of the design can go. Both acoustic and thermal comfort are considered as part of the aesthetics, so the finished space looks contemporary and actually lives well day to day.
              </p>
          </div>

          {/* Right Side - Image */}
          <div className="relative overflow-hidden border border-[#3B382B] rounded-none">
            <Image
              src="/images/Penthouse (6).jpeg"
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
            Penthouse Interior <span className="text-[#B89D6A]">Design Portfolio</span>
          </h2>

          <p className="max-w-2xl mx-auto text-[#C8B9A7] text-xs sm:text-sm font-light">
            Explore a curated selection of luxury penthouses in Palm Jumeirah, showcasing bespoke joinery, expansive ocean view layouts, premium marble finishes, and tailored architectural craftsmanship.
          </p>
        </div>

        <div className="relative overflow-hidden">
          <div className="flex animate-marquee gap-5 w-max">
            {[...apartmentGallery, ...apartmentGallery].map((project, index) => (
  
             <div className="relative group overflow-hidden inline-block">
  <Image
    src={project.image}
    alt={`Penthouse Project ${index + 1}`}
    width={600}
    height={450}
    className="w-[300px] sm:w-[360px] md:w-[340px] h-[220px] sm:h-[260px] md:h-[230px] object-cover transition duration-500 group-hover:scale-105"
  />

  <div className="absolute inset-0 bg-[#0D0E0D]/80 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
    <span className="text-[#B89D6A] text-sm font-medium uppercase tracking-widest font-serif">
      View Project
    </span>
  </div>
</div>
             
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
           How Your Penthouse Project  <span className="text-[#B89D6A]">Comes to Life</span>
          </h2>

          <p className="text-center text-xs md:text-sm text-[#C8B9A7] mb-10 font-light max-w-xl mx-auto">
            The penthouse interior design process in Dubai involves more coordination than a standard apartment project, simply because more trades and approvals are involved. Casa Kraft runs this in nine stages:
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
             Luxury Penthouse Interior Design & Fit-Out Specialists in Palm Jumeirah, Dubai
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
              Dubai Communities <span className="text-[#B89D6A]">We Serve</span>
            </h2>

            <p className="text-[#C8B9A7] max-w-3xl mx-auto text-xs md:text-sm font-light">
              Our team manages approvals from authorities such as Nakheel, Emaar, Trakhees, and Dubai Municipality, ensuring a smooth project from start to finish. We create contemporary, minimalist, Moroccan-style and classic Arabic interiors, tailoring every design to the community, property, and client's vision. 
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
              <span className="text-[#B89D6A]">Casa Kraft vs. Multiple Contractors:</span> What's the Difference?
          </h2>
          <p className="text-[#C8B9A7] text-xs md:text-sm font-light leading-relaxed">
            By Choosing Casa Kraft, which is among the Top penthouse interior design companies in Dubai, you get your design, joinery, approvals, and project management from a single experienced team through a single contract. You won’t need to coordinate with various contractors because you will only have one point of contact for your design, joinery, approvals, and project management.<br/>
          Our own team takes care of approvals and NOCs from the relevant authority, thus ensuring that there aren’t any delays in the process. There will be better communication, no coordination problems among various vendors and consistent quality because of this method. Even after the completion of your project, you will have post-handover support provided to you under the same contract.
          </p>
        </div>

       {/* Pricing Guide Section */}
<div className="max-w-4xl mx-auto bg-[#121312] border border-[#3B382B] rounded-none p-6 sm:p-10 space-y-6 mt-12">
  <h3 className="text-xl md:text-2xl font-serif text-white">
    Palm Jumeirah Penthouse Interior Design <span className="text-[#B89D6A]">Pricing Guide</span>
  </h3>
  <p className="text-[#C8B9A7] text-xs md:text-sm font-light leading-relaxed">
    Penthouse interior design cost in Dubai depends on the finish level, the extent of custom joinery, and whether smart home automation is included. Understanding the price per sq ft up front helps set a realistic budget before design work starts. These are indicative Dubai market ranges; get a free, project-specific quote for exact costs. For context, villa renovation in Dubai currently runs AED 150–400 per sq ft; the higher penthouse range reflects larger glazing packages, higher-spec finishes, and more extensive bespoke joinery.
  </p>

  <div className="overflow-x-auto">
    <table className="w-full text-left border-collapse border border-[#3B382B] text-xs md:text-sm text-[#C8B9A7]">
      <thead>
        <tr className="bg-[#0D0E0D] text-[#B89D6A] font-serif border-b border-[#3B382B]">
          <th className="p-3 border-r border-[#3B382B]">Finish level</th>
          <th className="p-3 border-r border-[#3B382B]">Approx. cost per sqft (AED)</th>
          <th className="p-3 border-r border-[#3B382B]">Est. total cost*</th>
          <th className="p-3">What it typically includes</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-[#3B382B]">
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#3B382B]">Refined contemporary</td>
          <td className="p-3 border-r border-[#3B382B]">400–550</td>
          <td className="p-3 border-r border-[#3B382B]">AED 1.80M – 2.48M</td>
          <td className="p-3">Quality materials, custom joinery in key rooms, standard MEP</td>
        </tr>
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#3B382B]">High-end luxury</td>
          <td className="p-3 border-r border-[#3B382B]">550–750</td>
          <td className="p-3 border-r border-[#3B382B]">AED 2.48M – 3.38M</td>
          <td className="p-3">Premium stone/marble, full bespoke joinery, smart-home integration</td>
        </tr>
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#3B382B]">Ultra-luxury</td>
          <td className="p-3 border-r border-[#3B382B]">750–900+</td>
          <td className="p-3 border-r border-[#3B382B]">AED 3.38M – 4.05M+</td>
          <td className="p-3">Imported materials, full automation, fully custom furniture</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>


{/* Penthouse vs. Apartment Interior Design Comparison */}
<div className="max-w-4xl mx-auto bg-[#121312] border border-[#3B382B] rounded-none p-6 sm:p-10 space-y-6 mt-12">
  <h3 className="text-xl md:text-2xl font-serif text-white">
    Penthouse vs. Apartment <span className="text-[#B89D6A]">Interior Design</span>
  </h3>
  <p className="text-[#C8B9A7] text-xs md:text-sm font-light leading-relaxed">
    Penthouse vs. apartment interior design in Dubai differs in more than square footage, whether you're comparing a compact unit against a full-floor residence:
  </p>

  <div className="overflow-x-auto">
    <table className="w-full text-left border-collapse border border-[#3B382B] text-xs md:text-sm text-[#C8B9A7]">
      <thead>
        <tr className="bg-[#0D0E0D] text-[#B89D6A] font-serif border-b border-[#3B382B]">
          <th className="p-3 border-r border-[#3B382B]">Aspect</th>
          <th className="p-3 border-r border-[#3B382B]">Penthouse</th>
          <th className="p-3">Standard apartment</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-[#3B382B]">
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#3B382B]">Ceiling height</td>
          <td className="p-3 border-r border-[#3B382B]">Often double-height in living areas</td>
          <td className="p-3">Standard single-height</td>
        </tr>
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#3B382B]">Glazing</td>
          <td className="p-3 border-r border-[#3B382B]">Extensive floor-to-ceiling, multiple exposures</td>
          <td className="p-3">Standard window sizes</td>
        </tr>
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#3B382B]">Outdoor space</td>
          <td className="p-3 border-r border-[#3B382B]">Private terrace, sometimes multiple</td>
          <td className="p-3">Balcony or none</td>
        </tr>
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#3B382B]">Layout</td>
          <td className="p-3 border-r border-[#3B382B]">Larger, open-plan, sometimes multi-level</td>
          <td className="p-3">Compact, single-level</td>
        </tr>
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#3B382B]">Interior design cost per sq ft</td>
          <td className="p-3 border-r border-[#3B382B]">Higher larger glazing packages and more bespoke joinery increase cost</td>
          <td className="p-3">Lower smaller footprint and simpler layout typically reduce cost</td>
        </tr>
        <tr>
          <td className="p-3 font-medium text-white border-r border-[#3B382B]">Joinery & custom furniture</td>
          <td className="p-3 border-r border-[#3B382B]">Extensive bespoke joinery common</td>
          <td className="p-3">Standard or semi-custom joinery common</td>
        </tr>
      </tbody>
    </table>
  </div>

  <p className="text-xs text-[#C8B9A7] font-light leading-relaxed">
    Understanding these differences up front helps set the right budget and timeline before design work begins. Casa Kraft can confirm exactly where your specific unit falls during a free consultation, rather than leaving you to estimate from general ranges alone.
  </p>
</div>



       {/* Penthouse Design Styles We Specialize In */}

<div className="max-w-4xl mx-auto bg-[#121312] border border-[#3B382B] rounded-none p-6 sm:p-10 space-y-6 mt-12">
  <div className="space-y-2">
    <h2 className="text-2xl md:text-3xl font-serif text-white">
      Penthouse Design Styles <span className="text-[#B89D6A]">We Specialize In</span>
    </h2>
    <p className="text-[#C8B9A7] text-xs md:text-sm font-light leading-relaxed">
      Palm Jumeirah penthouses vary significantly in architecture, and each layout requires a tailored design approach. Casa Kraft delivers bespoke interiors for waterfront, duplex, full-floor sky-palace, Arabic-modern fusion, and terrace-focused penthouses across the island.
    </p>
  </div>

  {/* Waterfront Penthouse */}
  <div className="space-y-1">
    <h3 className="text-lg font-serif text-[#B89D6A]">Waterfront Penthouse Interior Design</h3>
    <p className="text-xs md:text-sm text-[#C8B9A7] font-light leading-relaxed">
      The waterfronts of all penthouses of Palm Jumeirah are designed in different ways, and thus, depending on the exposure and view from the window, Casa Kraft designs the interiors using UV-resistant materials and automated shades with careful positioning of furniture.
    </p>
  </div>

  {/* Duplex Penthouses */}
  <div className="space-y-1">
    <h3 className="text-lg font-serif text-[#B89D6A]">Duplex Penthouses, Palm Jumeirah</h3>
    <p className="text-xs md:text-sm text-[#C8B9A7] font-light leading-relaxed">
      Duplex penthouses consist of two floors, where living quarters are on the lower level while bedrooms are placed on the upper level. Circulation, light, and stairs should be designed to link both levels and make one whole interior.
    </p>
  </div>

  {/* Full Floor Sky-Palace */}
  <div className="space-y-1">
    <h3 className="text-lg font-serif text-[#B89D6A]">Full Floor Sky-Palace style Penthouses</h3>
    <p className="text-xs md:text-sm text-[#C8B9A7] font-light leading-relaxed">
      A full floor penthouse offers complete privacy, large spaces, and maximum impact of views. In such a type of penthouse, Casa Kraft focuses on structural planning, glazing and joinery.
    </p>
  </div>

  {/* Arabic-Modern Fusion */}
  <div className="space-y-1">
    <h3 className="text-lg font-serif text-[#B89D6A]">Arabic-Modern Fusion Penthouse Design</h3>
    <p className="text-xs md:text-sm text-[#C8B9A7] font-light leading-relaxed">
      This style is a fusion of Arabic elements with a modern interior design concept. Casa Kraft usually incorporates mashrabiya screens, geometrical shapes, stones, and wood into the design to ensure that the style looks elegant rather than cluttered.
    </p>
  </div>

  {/* Private Terrace Penthouses */}
  <div className="space-y-1">
    <h3 className="text-lg font-serif text-[#B89D6A]">Private Terrace Penthouses</h3>
    <p className="text-xs md:text-sm text-[#C8B9A7] font-light leading-relaxed">
      Some penthouses on Palm Jumeirah have only a small balcony, but others come with an entire terrace. Casa Kraft creates terrace designs which serve as exterior spaces for lounging that are compatible with the interior and climate conditions of Dubai.
    </p>
  </div>
</div>

       {/* Top Penthouse Interior Design Mistakes Homeowners Make */}
<div className="max-w-4xl mx-auto bg-[#121312] border border-[#3B382B] rounded-none p-6 sm:p-10 space-y-6 mt-12">
  <div className="space-y-2">
    <h2 className="text-2xl md:text-3xl font-serif text-white">
      Top Penthouse Interior Design  <span className="text-[#B89D6A]">Mistakes Homeowners Make</span>
    </h2>
    <p className="text-[#C8B9A7] text-xs md:text-sm font-light leading-relaxed">
      Even well-funded penthouse  projects in Dubai run into avoidable problems. The most common penthouse interior design mistakes include:
    </p>
  </div>

  {/*Skipping the Structural & Glazing Assessment */}
  <div className="space-y-1">
    <h3 className="text-lg font-serif text-[#B89D6A]">Skipping the Structural & Glazing Assessment</h3>
    <p className="text-xs md:text-sm text-[#C8B9A7] font-light leading-relaxed">
      Moving straight to furniture and finishes without first assessing ceiling height variance, glazing performance, and terrace load limits often leads to costly mid-project changes once the real constraints surface.
    </p>
  </div>

  {/* Treating the Terrace as an Afterthought */}
  <div className="space-y-1">
    <h3 className="text-lg font-serif text-[#B89D6A]">Treating the Terrace as an Afterthought</h3>
    <p className="text-xs md:text-sm text-[#C8B9A7] font-light leading-relaxed">
      Leaving outdoor space to a separate "landscaping" phase instead of designing it alongside the interior from day one usually results in a terrace that looks disconnected from the rest of the unit.
    </p>
  </div>

  {/* Ordering Furniture Before Finalizing Layout */}
  <div className="space-y-1">
    <h3 className="text-lg font-serif text-[#B89D6A]">Ordering Furniture Before Finalizing Layout</h3>
    <p className="text-xs md:text-sm text-[#C8B9A7] font-light leading-relaxed">
      Buying statement furniture before space planning and joinery drawings are locked often means custom pieces don't fit the final room dimensions, especially in double-height or irregular rooms.    </p>
  </div>

  {/* Underestimating Approval Timelines */}
  <div className="space-y-1">
    <h3 className="text-lg font-serif text-[#B89D6A]">Underestimating Approval Timelines</h3>
    <p className="text-xs md:text-sm text-[#C8B9A7] font-light leading-relaxed">
      Assuming Dubai Municipality, developer NOC, and Civil Defence sign-off will be quick, it can delay handover by weeks if approvals aren't planned into the schedule from the start.
    </p>
  </div>

  {/* Splitting Design, Joinery, and Approvals Across Separate Contractors */}
  <div className="space-y-1">
    <h3 className="text-lg font-serif text-[#B89D6A]">Splitting Design, Joinery, and Approvals Across Separate Contractors</h3>
    <p className="text-xs md:text-sm text-[#C8B9A7] font-light leading-relaxed">
      Coordinating three or more vendors for one penthouse often creates conflicting timelines, mismatched finishes, and unclear accountability if something goes wrong on site.
    </p>
  </div>

  {/* Retrofitting Smart-Home Automation After Construction */}
  <div className="space-y-1">
    <h3 className="text-lg font-serif text-[#B89D6A]">Retrofitting Smart-Home Automation After Construction</h3>
    <p className="text-xs md:text-sm text-[#C8B9A7] font-light leading-relaxed">
      Adding automation once walls and joinery are finished usually means exposed wiring or design compromises that specifying it during the design phase would have avoided entirely.
    </p>
  </div>
</div>

        {/* Style, Materials & Trends of Apartment Interior Design in Dubai (H2) */}
        <div className="max-w-4xl mx-auto bg-[#121312] border border-[#3B382B] rounded-none p-6 sm:p-10 space-y-6">
          <h2 className="text-2xl md:text-3xl font-serif text-white">
            Best Materials for Luxury  <span className="text-[#B89D6A]">Penthouse Interior Design</span> 
          </h2>
          <p className="text-[#C8B9A7] text-xs md:text-sm font-light leading-relaxed">
           Natural stone and Italian marble still top the list for flooring, kitchen islands, and bathroom vanities. Engineered marble does similar work in high traffic spots with less upkeep. Veneered wood and brushed metal add warmth against all that stone and glass. Sustainably sourced materials paired with real greenery, are turning up more often inside the unit and out on the terrace. Every material gets sourced through vetted suppliers, matched against budget before the project starts not after it's already underway.
          </p>

        </div>

        {/* Apartment Interior Design Trends in Dubai (2026) (H2) */}
        <div className="max-w-4xl mx-auto bg-[#121312] border border-[#3B382B] rounded-none p-6 sm:p-10 space-y-6">
          <h2 className="text-2xl md:text-3xl font-serif text-white">
            Latest Penthouse  
 <span className="text-[#B89D6A]"> Trends in Palm Jumeirah (2026)</span>
          </h2>
          
          <ul className="space-y-3 text-xs md:text-sm text-[#C8B9A7] font-light list-disc pl-5">
            <li><strong className="text-white font-normal">Smart Home automation systems:</strong>  can no longer be considered a bonus because automated lighting, temperature regulation, and integrated audio are already included in any project.</li>
            <li><strong className="text-white font-normal">Sustainable and biophilic designs:</strong> are becoming increasingly common as well; that includes sustainable materials and the use of plants inside the apartment and on the terrace, rather than the addition of them later.</li>
            <li><strong className="text-white font-normal">Open plan living:</strong> is also a standard for such projects; lighting, flooring, and furniture now do the work that used to be done by walls. Casa Kraft incorporates these trends into every penthouse design, offering smart-home solutions and sustainable material options tailored to your lifestyle and budget.</li>
                      </ul>
         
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
             <span className="text-[#B89D6A]">FAQs</span>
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
             Design Your Luxury Penthouse <span className="text-[#B89D6A]">with Casa Kraft</span> 
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#C8B9A7] font-light">
              Casa Kraft Interior Design & Renovation designs, builds, and manages approvals for bespoke penthouse interiors across Dubai's premium communities. Visit our Sheikh Zayed Road showroom or browse our portfolio of 200+ residential projects, then <a href="https://casakraftinteriors.ae/contact-us" className="font-bold hover:underline text-[#B89D6A]">
                book a free consultation
              </a> to hire a penthouse interior designer in Dubai and get a detailed quote for your project.
Call/WhatsApp: +971 58 602 3677 | Email: <a href="info@casakraft.ae" className="font-bold hover:underline text-[#B89D6A]">
                 info@casakraft.ae
              </a>

            </p>
          </div>
    </section>
  );
};

export default DProjects;