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
        "It was really amazing to work with Casa Kraft Interiors. They knew what we wanted and made our penthouse look like a luxury and comfortable house. The whole process went well, and we got results that exceeded our expectations.",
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
      className="relative max-w-4xl mx-auto my-14 px-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative bg-[#121212] border border-[#2E2E2E] p-6 sm:p-10 rounded-none space-y-6 shadow-2xl">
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
          className="text-center flex flex-col justify-center items-center"
        >
          <p className="text-gray-300 text-sm md:text-base leading-relaxed font-light italic">
            “{testimonials[idx].quote}”
          </p>

          <div className="mt-4 text-white font-serif text-sm md:text-base font-normal">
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
  { id: '01', title: 'Step 1 – Initial Consultation & Brief', desc: 'A first meeting at the showroom or on-site where we map budget, how the space is actually used day to day, and any style direction the client already has in mind. This becomes the reference brief every later decision gets checked against.' },
  { id: '02', title: 'Step 2 – Site Visit & Measurement', desc: 'Our team surveys the unit in person, recording structural conditions, glazing and window details, ceiling heights, and terrace or balcony specifics where relevant. These measurements feed straight into the concept and 3D stages, so nothing gets redesigned later over a missed dimension.' },
  { id: '03', title: 'Step 3 – Concept Development & Moodboarding', desc: 'Before any detailed drawing starts, we settle the material palette, colour direction, and overall style contemporary, timeless, or a specific reference the client brings through moodboards and material samples. The look of the space gets agreed in principle here, so the 3D stage is refining a direction rather than inventing one.' },
  { id: '04', title: 'Step 4 – 3D Design & Visualization', desc: ' Full 3D renders and walkthroughs of every room let the client see the finished space  layout, finishes, lighting  before any material is ordered or joinery is cut. Revisions happen on screen at this stage, which is far cheaper than revisions on-site once execution starts.' },
  { id: '05', title: 'Step 5 – Material & Finish Selection', desc: 'Stone, joinery finishes, and fabric choices get confirmed against the approved concept and 3D visuals usually against physical samples rather than renders alone, since stone veining and wood grain read differently in person. Everything is locked here before it is priced in the quotation.' },
  { id: '06', title: 'Step 6 – Detailed Quotation', desc: ' An itemized quotation broken down by room and scope  joinery, flooring, MEP, finishes instead of one lump-sum figure, so the client can see exactly where the budget goes and adjust scope room by room if needed.' },
  { id: '07', title: 'Step 7 – Approvals & NOC', desc: ' Dubai Municipality, Dubai Civil Defence, and the relevant developer authority  Nakheel or Trakhees for a Palm Jumeirah unit  all sign off before work begins, with Casa Krafts in-house team handling every submission directly. The client is not the one chasing paperwork.' },
  { id: '08', title: 'Step 8 – Execution, Joinery & Fit-Out', desc: 'This is where the design becomes physical: on-site build work, bespoke joinery installation, and MEP coordination all run in parallel under the same in-house team rather than being handed between separate contractors. Regular site updates keep the client informed through this stage.' },
  { id: '09', title: 'Step 9 – Final Styling, Quality Check & Handover', desc: 'Furniture and final styling go in once the build is otherwise complete. A full snag list is closed out  joinery alignment, finish quality, MEP function all checked  before a final walkthrough confirms the space matches what was agreed at the 3D stage, and it is handed over turnkey.' },
];


const mistakes = [
  {
    title: "Skipping the Structural & Glazing Assessment",
    desc: "Moving straight to furniture and finishes without first assessing ceiling height variance, glazing performance, and terrace load limits often leads to costly mid-project changes once the real constraints surface.",
    img: "/images/penthouse-structural-glazing-assessment-plans.jpeg",
    alt: "Architectural floor plans and glazing assessment layout inside an empty luxury Dubai penthouse"
  },
  {
    title: "Treating the Terrace as an Afterthought",
    desc: "Leaving outdoor space to a separate \"landscaping\" phase instead of designing it alongside the interior from day one usually results in a terrace that looks disconnected from the rest of the unit.",
    img: "/images/integrated-penthouse-terrace-and-indoor-design.jpeg",
    alt: "Seamlessly integrated penthouse terrace and indoor living room design in Palm Jumeirah"
  },
  {
    title: "Ordering Furniture Before Finalizing Layout",
    desc: "Buying statement furniture before space planning and joinery drawings are locked often means custom pieces don't fit the final room dimensions, especially in double-height or irregular rooms.",
    img: "/images/penthouse-space-planning-furniture-layout-design.jpeg",
    alt: "3D floor plan layout and custom furniture scale planning inside a Palm Jumeirah penthouse"
  },
  {
    title: "Underestimating Approval Timelines",
    desc: "Assuming Dubai Municipality, developer NOC, and Civil Defence sign-off will be quick, it can delay handover by weeks if approvals aren't planned into the schedule from the start.",
    img: "/images/dubai-municipality-and-noc-approvals-penthouse.jpeg",
    alt: "Official Dubai authority approvals and NOC paperwork for penthouse interior fit-out"
  },
  {
    title: "Splitting Design, Joinery, and Approvals Across Separate Contractors",
    desc: "Coordinating three or more vendors for one penthouse often creates conflicting timelines, mismatched finishes, and unclear accountability if something goes wrong on site.",
    img: "/images/turnkey-penthouse-design-joinery-approvals-package.jpeg",
    alt: "Turnkey interior design package including joinery samples and approval documents by Casa Kraft"
  },
  {
    title: "Retrofitting Smart-Home Automation After Construction",
    desc: "Adding automation once walls and joinery are finished usually means exposed wiring or design compromises that specifying it during the design phase would have avoided entirely.",
    img: "/images/integrated-smart-home-automation-penthouse-joinery.jpeg",
    alt: "Smart home automation touch panel built directly into penthouse custom wood joinery"
  }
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
    question: "How much does penthouse interior design cost in Palm Jumeirah?",
    answer: "Costs generally range from AED 400 to 900+ per square foot depending on finish level, materials, and whether smart-home automation is included. Larger, fully bespoke units sit at the higher end of that range."
  },
  {
    question: "How long does a penthouse interior design project take?",
    answer: "A full penthouse project typically runs 10 to 20 weeks from initial consultation to handover, depending on size, approval timelines, and the extent of custom joinery involved."
  },
  {
    question: "Do you provide 3D visualization before starting a penthouse project?",
    answer: "Yes. Casa Kraft provides full 3D design visualization before any material orders or construction begins, so clients can review the layout and finishes in advance."
  },
  {
    question: "Is penthouse interior design more expensive than villa interior design in Palm Jumeirah?",
    answer: "It can be, largely due to higher-spec finishes, more extensive bespoke joinery, and the technical complexity of double-height ceilings and large glazing. Villa renovation in Dubai currently runs AED 150–400 per sq ft as a comparison point."
  },
  {
    question: "Who is the best penthouse interior design company in Palm Jumeirah?",
    answer: "Casa Kraft Interior Design & Renovation has 8+ years of experience and 200+ residential projects, with in-house approvals handled across Dubai Municipality, Civil Defense, Trakhees, and DDA, offering a full-service alternative to managing design, joinery, and approvals through separate contractors."
  },
  {
    question: "Can one company handle penthouse design, joinery, and approvals together?",
    answer: "Yes. Casa Kraft manages the full journey — design, custom joinery, and regulatory approvals — under a single contract, which removes the coordination gaps that come from hiring separate firms for each stage."
  },
  {
    question: "How do I hire a penthouse interior designer in Dubai?",
    answer: "Start with a free consultation to share your brief, budget, and timeline. Casa Kraft follows up with a site visit and 3D concept before any commitment, so you can see the direction before signing off on execution."
  }
];

const DProjects = () => {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="bg-[#111111] text-[#CFCFCF] px-4 sm:px-10 md:px-16 lg:px-20 py-16 font-play">

      {/* SECTION 1: Latest Penthouse Trends (2026) */}
<div className="max-w-7xl mx-auto py-10 border-b border-[#2E2E2E]">
  <div className="grid md:grid-cols-2 gap-8 items-stretch">
    {/* LEFT SIDE: CONTENT */}
    <div className="space-y-4">
      <h2 className="text-2xl md:text-3xl text-white font-normal">
        Latest Penthouse Trends in Palm Jumeirah (2026)
      </h2>
      <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
        Smart Home automation systems can no longer be considered a bonus because automated lighting, temperature regulation, and integrated audio are already included in any project. Sustainable and biophilic designs are becoming increasingly common as well; that includes sustainable materials and the use of plants inside the apartment and on the terrace, rather than the addition of them later. Open plan living is also a standard for such projects; lighting, flooring, and furniture now do the work that used to be done by walls. Casa Kraft incorporates these trends into every penthouse design, offering smart-home solutions and sustainable material options tailored to your lifestyle and budget.
      </p>
    </div>
    
    {/* RIGHT SIDE: MATCHED HEIGHT IMAGE */}
    <div className="relative w-full h-full min-h-[250px] border border-[#2E2E2E] overflow-hidden">
      <Image
        src="/images/latest-penthouse-trends-palm-jumeirah-2026.jpeg"
        alt="Latest 2026 penthouse interior design trends in Palm Jumeirah featuring biophilic elements and open-plan living by Casa Kraft"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
    </div>
  </div>
</div>

{/* SECTION 2: Best Materials for Luxury Penthouse */}
<div className="max-w-7xl mx-auto py-10 border-b border-[#2E2E2E]">
  <div className="grid md:grid-cols-2 gap-8 items-stretch">
    {/* LEFT SIDE: CONTENT */}
    <div className="space-y-4">
      <h2 className="text-2xl md:text-3xl text-white font-normal">
        Best Materials for Luxury Penthouse Interior Design
      </h2>
      <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
        Natural stone and Italian marble still top the list for flooring, kitchen islands, and bathroom vanities. Engineered marble does similar work in high traffic spots with less upkeep. Veneered wood and brushed metal add warmth against all that stone and glass. Sustainably sourced materials paired with real greenery, are turning up more often inside the unit and out on the terrace. Every material gets sourced through vetted suppliers, matched against budget before the project starts not after it's already underway.
      </p>
    </div>
    
    {/* RIGHT SIDE: MATCHED HEIGHT IMAGE */}
    <div className="relative w-full h-full min-h-[250px] border border-[#2E2E2E] overflow-hidden">
      <Image
        src="/images/best-materials-luxury-penthouse-interior-design.jpeg"
        alt="Best luxury penthouse interior materials including Italian marble, veneered wood, and brushed metals by Casa Kraft"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
    </div>
  </div>
</div>
{/* 2. SECTION: process */}
      <div className="max-w-7xl mx-auto my-12 bg-black border border-[#2E2E2E] py-8 px-4">
      {/* Top Banner Image */}
      <div className="relative w-full h-[120px] mb-6 border-b border-[#2E2E2E] overflow-hidden">
        <Image
          src="/images/dubai-penthouse-interior-design-process-execution.jpeg"
          alt="Luxury penthouse interior design and execution process overview by Casa Kraft Dubai"
          fill
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <h2 className="font-play text-xl md:text-2xl text-white tracking-wide ">
            How Your Penthouse Project Comes to Life
          </h2>
        </div>
      </div>

      <p className="text-center text-xs md:text-sm text-[#CFCFCF] max-w-4xl mx-auto mb-8">
        The penthouse interior design process in Dubai involves more coordination than a standard apartment project, simply because more trades and approvals are involved. Casa Kraft runs this in nine stages:
      </p>

      {/* SLIDER WITHOUT BOXES */}
      <div className="relative px-8">
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={16}
          slidesPerView={2}
          navigation={{
            nextEl: ".swiper-button-next-custom",
            prevEl: ".swiper-button-prev-custom",
          }}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: { slidesPerView: 3, spaceBetween: 20 },
            1024: { slidesPerView: 6, spaceBetween: 16 },
          }}
          className="w-full"
        >
          {krSteps.map((step) => (
            <SwiperSlide key={step.id}>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full border border-[#2E2E2E] bg-[#181818] flex items-center justify-center text-white mb-3 shadow-md">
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
<div className="max-w-7xl mx-auto py-10 border-b border-[#2E2E2E]">
  <div className="grid md:grid-cols-2 gap-10 items-stretch">
    
    {/* امیج ڈیو: ٹیکسٹ کی اونچائی کے بالکل برابر */}
    <div className="flex items-center justify-center">
      <div className="relative w-full h-full min-h-[250px] max-h-full border border-[#2E2E2E] rounded-sm overflow-hidden">
        <Image
          src="/images/palm-jumeirah-penthouse-structural-design-approach.jpeg"
          alt="Double-height ceiling and floor-to-ceiling glazing in a Palm Jumeirah luxury penthouse by Casa Kraft"
          fill
          className="object-cover"
        />
      </div>
    </div>

    {/* ٹیکسٹ ڈیو */}
    <div className="flex flex-col justify-center space-y-4">
      <h2 className="font-play text-2xl md:text-3xl text-white font-normal tracking-wide">
        Why {" "}
        <a 
          href="https://casakraftinteriors.ae/interior-design-palm-jumeirah" 
          className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
        >
Palm Jumeirah      
  </a>
        {", "} Penthouses Need a Different Design Approach
      </h2>
      <p className="text-[#CFCFCF] text-xs md:text-sm leading-[1.65]">
        There are certain structural differences between a penthouse and an ordinary apartment, which is why the concept of standard interior design cannot be applied to the former. Planning is needed to balance issues such as lighting, heating, and space with the help of double ceiling heights, glazing, and terraces.
      </p>
      <p className="text-[#CFCFCF] text-xs md:text-sm leading-[1.65]">
        This is why choosing a professional penthouse interior design company in Dubai matters. The interior of a luxury penthouse not only adds value to its architecture but also makes the investment worthwhile. That is the reason why people prefer penthouse interior designers in Palm Jumeirah over a general construction firm.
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

      {/* 4. SECTION: Types of Villas We Design (Split Text & Image) */}
      <div className="max-w-7xl mx-auto py-10 border-b border-[#2E2E2E]">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="relative h-[250px] sm:h-[300px] border border-[#2E2E2E]">
            <Image src="/images/modern-penthouse-design-solutions-dubai.jpeg" alt="Modern minimalist penthouse interior design with neutral color palette and water views by Casa Kraft" fill className="object-cover" />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl text-white font-normal mb-4">
              Get Modern Penthouse Design Solutions By Casa Kraft
            </h2>
            <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF] mb-4">
              Straight lines, neutral background, and just one or two elements to create impact rather than many elements are the foundations on which a modern penthouse design is built. The Casa Kraft team takes the unique characteristics of each penthouse into consideration when designing the interior glazing, height of the ceiling, and the presence of views of water, which affect the extent to which the minimalism of the design can go. Both acoustic and thermal comfort are considered as part of the aesthetics, so the finished space looks contemporary and actually lives well day to day.
            </p>
          </div>
        </div>
      </div>

      {/* 5. SECTION: Areas We Serve (Visual Grid Cards with Images) */}
    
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
                   Casa Kraft delivers best interior design services across Dubai's leading residential communities, including
                 </p>
               </div>
     
               <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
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
               <p className="text-[#CFCFCF]  mx-auto text-xs md:text-sm font-normal leading-[1.6] mt-10">
                   Our team manages approvals from authorities such as Nakheel, Emaar, Trakhees, and Dubai Municipality, ensuring a smooth project from start to finish. We create contemporary, minimalist, Moroccan-style and classic Arabic interiors, tailoring every design to the community, property, and client's vision.
                 </p>
             </div>
           </div>
           

      {/* 6. SECTION: Composite Experience Banner & Stats */}
     <div className="max-w-7xl mx-auto py-10 border-b border-[#2E2E2E]">
  <div className="grid md:grid-cols-3 gap-4">
    {/* CARD 1: CONTACT DETAILS */}
    <div className="bg-[#181818] border border-[#2E2E2E] p-6 flex flex-col justify-between">
      <div>
        <div className="w-10 h-10 rounded-full bg-green-500 mb-4 flex items-center justify-center text-black font-bold">
          ✓
        </div>
        <h3 className="text-white text-lg font-bold mb-2">
          Start Your Penthouse Design Project Today!
        </h3>
        <p className="text-xs text-neutral-400 font-semibold uppercase mb-2">
          24/7 Support
        </p>
        <p className="text-xs text-neutral-300">Call Us at: +971 58 602 3677</p>
        <p className="text-xs text-neutral-300">Email at: info@casakraft.ae</p>
      </div>
      <Link
        href="/contact-us"
        className="mt-6 inline-block border border-white text-white text-center py-2 text-xs uppercase tracking-wider hover:bg-white hover:text-black transition duration-300"
      >
        Contact Us
      </Link>
    </div>

    {/* CARD 2: MIDDLE IMAGE */}
    <div className="relative h-[250px] md:h-auto border border-[#2E2E2E]">
      <Image
        src="/images/start-penthouse-design-project-dubai-contact.jpeg"
        alt="Luxury penthouse interior scene with contact devices for Casa Kraft interior design in Dubai"
        fill
        className="object-cover"
      />
    </div>

    {/* CARD 3: EXPERIENCE STATS */}
    <div className="bg-[#2E2E2E] text-white p-6 flex flex-col justify-center items-center text-center">
      <h2 className="text-4xl font-bold mb-2">8+ Years</h2>
      <p className="text-xs uppercase tracking-widest font-semibold mb-3">
        On The Market
      </p>
      <p className="text-xs text-neutral-200 leading-relaxed">
        We are available to offer luxury penthouse interior design services in Palm Jumeirah with your preferred styles and finishes.
      </p>
    </div>
  </div>

  {/* BOTTOM BANNER CARD */}
  <div className="mt-4 bg-[#181818] border border-[#2E2E2E] p-6 flex flex-col md:flex-row items-center justify-between gap-4">
    <div>
      <h3 className="text-white text-xl font-bold">8+ Years Of Trusted Services</h3>
      <p className="text-xs text-neutral-400 mt-1">
        Completed over 200+ luxury penthouse and residential design projects in Dubai with 100% excellence ratings
      </p>
    </div>
    <div className="w-full md:w-1/3 h-[80px] relative border border-[#2E2E2E]">
      <Image
        src="/images/casa-kraft-trusted-portfolio-luxury-residential-design.jpeg"
        alt="Display of completed luxury residential and penthouse design projects by Casa Kraft in Dubai"
        fill
        className="object-cover"
      />
    </div>
  </div>
</div>

      {/* 7. SECTION: Penthouse Design Styles We Specialize In */}
<div className="max-w-7xl mx-auto py-10 border-b border-[#2E2E2E]">
  <h2 className="text-2xl md:text-3xl text-white font-normal mb-4">
    Penthouse Design Styles We Specialize In
  </h2>
  <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF] mb-8">
    Palm Jumeirah penthouses come in different formats, and each one needs a different design approach. Casa Kraft designs waterfront, duplex, full-floor, Arabic-modern fusion, and private terrace penthouses across the island.
  </p>

  <div className="grid lg:grid-cols-3 gap-8 items-start">
    {/* LEFT SIDE: TEXT LIST (2 COLUMNS) */}
    <div className="lg:col-span-2 space-y-6">
      <div>
        <h3 className="text-white text-base font-medium mb-1 font-play">
          Waterfront Penthouse Interior Design
        </h3>
        <p className="text-xs text-[#CFCFCF] leading-relaxed">
          The waterfronts of all penthouses of Palm Jumeirah are designed in different ways, and thus, depending on the exposure and view from the window, Casa Kraft designs the interiors using UV-resistant materials and automated shades with careful positioning of furniture.
        </p>
      </div>

      <div>
        <h3 className="text-white text-base font-medium mb-1 font-play">
          Duplex Penthouses, Palm Jumeirah
        </h3>
        <p className="text-xs text-[#CFCFCF] leading-relaxed">
          Duplex penthouses consist of two floors, where living quarters are on the lower level while bedrooms are placed on the upper level. Circulation, light, and stairs should be designed to link both levels and make one whole interior.
        </p>
      </div>

      <div>
        <h3 className="text-white text-base font-medium mb-1 font-play">
          Full Floor Sky-Palace style Penthouses
        </h3>
        <p className="text-xs text-[#CFCFCF] leading-relaxed">
          A full floor penthouse offers complete privacy, large spaces, and maximum impact of views. In such a type of penthouse, Casa Kraft focuses on structural planning, glazing and joinery.
        </p>
      </div>

      <div>
        <h3 className="text-white text-base font-medium mb-1 font-play">
          Arabic-Modern Fusion Penthouse Design
        </h3>
        <p className="text-xs text-[#CFCFCF] leading-relaxed">
          This style is a fusion of Arabic elements with a modern interior design concept. Casa Kraft usually incorporates mashrabiya screens, geometrical shapes, stones, and wood into the design to ensure that the style looks elegant rather than cluttered.
        </p>
      </div>

      <div>
        <h3 className="text-white text-base font-medium mb-1 font-play">
          Private Terrace Penthouses
        </h3>
        <p className="text-xs text-[#CFCFCF] leading-relaxed">
          Some penthouses on Palm Jumeirah have only a small balcony, but others come with an entire terrace. Casa Kraft creates terrace designs which serve as exterior spaces for lounging that are compatible with the interior and climate conditions of Dubai.
        </p>
      </div>
    </div>

    {/* RIGHT SIDE: FIXED STATIC IMAGE (NO STICKY) */}
    <div className="relative w-full h-[320px] md:h-[400px] border border-[#2E2E2E] rounded-sm overflow-hidden mt-10">
      <Image
        src="/images/specialized-penthouse-interior-design-styles-dubai.jpeg"
        alt="Various penthouse interior design styles including waterfront and duplex residences in Palm Jumeirah by Casa Kraft"
        fill
        className="object-cover"
      />
    </div>
  </div>
</div>

    {/* 10. SECTION: Casa Kraft vs. Multiple Contractors */}
<div className="max-w-7xl mx-auto py-10 border-b border-[#2E2E2E]">
  <div className="bg-[#181818] border border-[#2E2E2E] p-6 md:p-8">
    <h2 className="text-xl md:text-2xl text-white font-medium mb-3">
      Casa Kraft vs. Multiple Contractors: What's the Difference?
    </h2>
    
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
      {/* LEFT SIDE: CONTENT */}
      <div className="lg:col-span-2 space-y-4 text-xs md:text-sm text-[#CFCFCF] leading-relaxed">
        <p>
          By choosing Casa Kraft, which is among the top penthouse interior design companies in Dubai, you get your design, joinery, approvals, and project management from a single experienced team through a single contract. You won’t need to coordinate with various contractors because you will only have one point of contact for your design, joinery, approvals, and project management.
        </p>

        <p>
          Our own team takes care of approvals and NOCs from the relevant authority, thus ensuring that there aren’t any delays in the process. There will be better communication, no coordination problems among various vendors, and consistent quality because of this method.
        </p>

        <p>
          Even after the completion of your project, you will have post-handover support provided to you under the same contract.
        </p>
      </div>

      {/* RIGHT SIDE: MATCHED HEIGHT IMAGE CONTAINER */}
      <div className="relative w-full h-full min-h-[220px] border border-[#2E2E2E] rounded-sm overflow-hidden shrink-0">
        <Image
          src="/images/casa-kraft-turnkey-project-management-vs-contractors.jpeg"
          alt="Turnkey interior design and approval management services by Casa Kraft vs multiple contractors in Dubai"
          fill
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="object-cover"
        />
      </div>
    </div>
  </div>
</div>

      {/* 9. SECTION: Penthouse vs. Apartment Interior Design (Table with Side Image) */}
<div className="max-w-7xl mx-auto py-10 border-b border-[#2E2E2E]">
  <h2 className="text-2xl md:text-3xl text-white font-normal mb-4">
    Penthouse vs. {" "}
        <a 
          href="https://casakraftinteriors.ae/apartment-interior-design-dubai" 
          className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
        >
Apartment Interior Design      
  </a>
        {", "}
  </h2>
  
  <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF] mb-6">
    Penthouse vs. apartment interior design in Dubai differs in more than square footage, whether you're comparing a compact unit against a full-floor residence:
  </p>

  {/* items-stretch کی مدد سے دونوں کالمز کی ہائیٹ برابر ہو جائے گی */}
  <div className="grid lg:grid-cols-3 gap-6 items-stretch mb-6">
    {/* LEFT SIDE: COMPARISON TABLE */}
    <div className="lg:col-span-2 overflow-x-auto">
      <table className="w-full text-left border-collapse border border-[#2E2E2E] text-xs text-[#CFCFCF] h-full">
        <thead>
          <tr className="bg-[#181818] text-white font-play border-b border-[#2E2E2E]">
            <th className="p-3 border-r border-[#2E2E2E]">Aspect</th>
            <th className="p-3 border-r border-[#2E2E2E]">Penthouse</th>
            <th className="p-3">Standard Apartment</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#2E2E2E]">
          <tr className="hover:bg-[#222222]/50 transition-colors">
            <td className="p-3 text-white font-semibold border-r border-[#2E2E2E]">Ceiling height</td>
            <td className="p-3 border-r border-[#2E2E2E]">Often double-height in living areas</td>
            <td className="p-3">Standard single-height</td>
          </tr>
          <tr className="hover:bg-[#222222]/50 transition-colors">
            <td className="p-3 text-white font-semibold border-r border-[#2E2E2E]">Glazing</td>
            <td className="p-3 border-r border-[#2E2E2E]">Extensive floor-to-ceiling, multiple exposures</td>
            <td className="p-3">Standard window sizes</td>
          </tr>
          <tr className="hover:bg-[#222222]/50 transition-colors">
            <td className="p-3 text-white font-semibold border-r border-[#2E2E2E]">Outdoor space</td>
            <td className="p-3 border-r border-[#2E2E2E]">Private terrace, sometimes multiple</td>
            <td className="p-3">Balcony or none</td>
          </tr>
          <tr className="hover:bg-[#222222]/50 transition-colors">
            <td className="p-3 text-white font-semibold border-r border-[#2E2E2E]">Layout</td>
            <td className="p-3 border-r border-[#2E2E2E]">Larger, open-plan, sometimes multi-level</td>
            <td className="p-3">Compact, single-level</td>
          </tr>
          <tr className="hover:bg-[#222222]/50 transition-colors">
            <td className="p-3 text-white font-semibold border-r border-[#2E2E2E]">Interior design cost per ft</td>
            <td className="p-3 border-r border-[#2E2E2E]">Higher — larger glazing packages and more bespoke joinery increase cost</td>
            <td className="p-3">Lower — smaller footprint and simpler layout typically reduce cost</td>
          </tr>
          <tr className="hover:bg-[#222222]/50 transition-colors">
            <td className="p-3 text-white font-semibold border-r border-[#2E2E2E]">Joinery & custom furniture</td>
            <td className="p-3 border-r border-[#2E2E2E]">Extensive bespoke joinery common</td>
            <td className="p-3">Standard or semi-custom joinery common</td>
          </tr>
        </tbody>
      </table>
    </div>

    {/* RIGHT SIDE: IMAGE (ایکٹیکٹ ٹیبل کی اونچائی کے برابر) */}
    <div className="relative w-full h-full min-h-[250px] border border-[#2E2E2E] rounded-sm overflow-hidden">
      <Image 
        src="/images/penthouse-vs-apartment-interior-design-dubai.jpeg" 
        alt="Comparison of double-height glazing and bespoke joinery in luxury penthouse vs standard apartment interior design" 
        fill 
        className="object-cover" 
      />
    </div>
  </div>

  {/* BOTTOM CLOSING TEXT */}
  <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
    Understanding these differences up front helps set the right budget and timeline before design work begins. Casa Kraft can confirm exactly where your specific unit falls during a free consultation, rather than leaving you to estimate from general ranges alone.
  </p>
</div>

     {/* 8. SECTION: Common Mistakes Homeowners Make */}
<div className="max-w-7xl mx-auto py-10 border-b border-[#2E2E2E]">
  <h2 className="text-2xl md:text-3xl text-white font-normal mb-3">
    Top Penthouse Interior Design Mistakes Homeowners Make
  </h2>
  <p className="text-xs md:text-sm text-[#CFCFCF] mb-6">
    Even well-funded penthouse  projects in Dubai run into avoidable problems. The most common penthouse interior design mistakes include:
  </p>

  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {mistakes.map((mistake, idx) => (
      <div key={idx} className="bg-[#181818] border border-[#2E2E2E] overflow-hidden flex flex-col justify-between rounded-sm hover:border-[#743e38] transition-colors duration-300">
        <div className="relative h-32 w-full border-b border-[#2E2E2E]">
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
<div className="max-w-7xl mx-auto py-14 border-b border-[#2E2E2E]">
  <div className="grid md:grid-cols-2 gap-10 items-stretch">
    {/* LEFT SIDE: FAQS */}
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

    {/* RIGHT SIDE: MATCHED HEIGHT IMAGE CONTAINER */}
    <div className="relative w-full h-full min-h-[300px] border border-[#2E2E2E] overflow-hidden">
      <Image
        src="/images/frequently-asked-questions-penthouse-interior-dubai.jpeg"
        alt="Luxury penthouse interior setting accompanying frequently asked questions about interior design in Dubai"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
    </div>
  </div>
</div>

    {/* 13. SECTION: Showroom CTA (Full Backdrop Image Box) */}
<div className="relative bg-[#181818] border border-[#2E2E2E] py-12 px-6 text-center max-w-7xl mx-auto my-10 overflow-hidden">
  <div className="absolute inset-0 opacity-20">
    <Image 
      src="/images/casa-kraft-luxury-penthouse-interior-banner-bg.jpeg" 
      alt="Panoramic dark luxury penthouse interior background for Casa Kraft design consultation banner" 
      fill 
      className="object-cover" 
    />
  </div>
  <div className="relative z-10 max-w-4xl mx-auto">
    <h2 className="text-2xl md:text-3xl text-white font-play mb-4">
      Design Your Luxury Penthouse with Casa Kraft
    </h2>
    <p className="text-xs md:text-sm text-[#CFCFCF] leading-relaxed mb-6">
      Casa Kraft Interior Design & Renovation designs, builds, and manages approvals for bespoke penthouse interiors across Dubai's premium communities. Visit our Sheikh Zayed Road showroom or browse our portfolio of 200+ residential projects, then
      {" "}
        <a 
          href="https://casakraftinteriors.ae/contact-us" 
          className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
        >
book a free consultation      
  </a>
        {", "}
      to hire a penthouse interior designer in Dubai and get a detailed quote for your project.
    </p>

    <div className="text-xs md:text-sm text-[#CFCFCF] space-y-1">
      <p>
        <span className="text-white font-medium">Call/WhatsApp:</span> +971 58 602 3677 | <span className="text-white font-medium">Email:</span> info@casakraft.ae
      </p>
      <p className="text-[#A0A0A0] text-xs mt-2">
        Casa Kraft Interior Design & Renovation, The Curve Building, Showroom G11, Sheikh Zayed Service Road, Dubai, UAE.
      </p>
    </div>
  </div>
</div>

    </section>
  );
};

export default DProjects;