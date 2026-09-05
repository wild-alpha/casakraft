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
        "Casa Kraft handled our entire apartment redesign, including custom joinery and all building approvals. The 3D design matched the final result almost exactly.",
      author: "Reem Al Mazrouei, Dubai Client",
    },
    {
      quote:
        "From the first site visit to final styling, one team handled everything, including the building approvals we were dreading. Worth the investment.",
      author: "Dana Al Kaabi, Atlantis The Royal Residences",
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
        <div className="text-center space-y-3">
          <h2 className="text-2xl md:text-3xl font-serif text-white font-normal">
            Completed Projects & Client Testimonials
          </h2>
          <p className="text-xs md:text-sm text-[#CFCFCF] leading-relaxed max-w-2xl mx-auto">
            Casa Kraft has one documented project at this address so far — the Royal Atlantis Apartment currently shown on our{" "}
            <Link
              href="/gallery"
              className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
            >
              project gallery
            </Link>
            .
          </p>
        </div>

        <div
          style={{ minHeight: "120px" }}
          className="text-center flex flex-col justify-center items-center px-2 border-t border-[#2E2E2E] pt-6"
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
            aria-label="Previous testimonial"
            className="w-9 h-9 rounded-full border border-[#2E2E2E] text-white flex items-center justify-center text-lg hover:bg-[#2E2E2E] transition shrink-0"
          >
            ‹
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => change(i)}
                aria-label={`Go to testimonial ${i + 1}`}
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
            aria-label="Next testimonial"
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
  { id: '01', title: 'Initial Consultation', desc: 'Discuss brief, budget range, and timeline. Free.' },
  { id: '02', title: 'Site Visit & Measurement', desc: 'Full survey of the unit, including the existing developer finish and building constraints.' },
  { id: '03', title: 'Concept & 3D Design', desc: 'Mood boards plus a walkthrough-ready 3D model of the proposed design.' },
  { id: '04', title: 'Material & Furniture Selection', desc: 'Finalize stone, joinery finishes, fabrics, and furniture from the approved concept.' },
  { id: '05', title: 'Detailed Quotation', desc: 'Itemized cost breakdown by room and scope.' },
  { id: '06', title: 'Building Approvals & NOC', desc: 'Casa Kraft submits and manages the NOC process on your behalf.' },
  { id: '07', title: 'Execution', desc: 'In-house joinery production runs in parallel with on-site works to hold the schedule.' },
  { id: '08', title: 'Final Styling & Handover', desc: 'Furniture placement, styling, and a final walkthrough before keys are back to you.' },
];

const serviceAreas = [
  { title: "Palm Jumeirah", link: "/interior-design-palm-jumeirah" },
  { title: "Dubai Marina", link: "/interior-design-dubai-marina" },
  { title: "Damac Hills", link: "/interior-design-company-damac-hills" },
  { title: "Business Bay", link: "/interior-design-company-business-bay" },
  { title: "Downtown Dubai" },
  { title: "Bluewaters Dubai", link: "/interior-design-bluewaters-dubai" },
  { title: "Dubai Creek Harbour", link: "/interior-design-dubai-creek-harbour" },
];

const designStyles = [
  {
    title: "Contemporary luxury",
    desc: "Clean lines, premium materials, and restrained detailing define this style, avoiding ornament in favour of quality execution. It suits apartment interior design in Atlantis The Royal Residences particularly well, where the base architecture is already bold enough on its own.",
    image: "/images/atlantis-the-royal-apartment-living-room-design.webp",
    altText: "Contemporary living room design in Atlantis The Royal Residences",
    imageTitle: "Atlantis The Royal Residences Apartment Living Room Design",
  },
  {
    title: "Modern minimal",
    desc: "Simple colour schemes and negative spaces ensure that each item is justified by giving it purpose and designing furniture to be both functional and stylish. It is appropriate for people seeking a luxurious yet clutter-free apartment interior design.",
    image: "/images/atlantis-the-royal-apartment-living-dining-interior.webp",
    altText: "Open-plan living and dining interior in Atlantis The Royal Residences",
    imageTitle: "Open-Plan Living and Dining in Atlantis The Royal Residences",
  },
  {
    title: "Warm minimalism",
    desc: "2026's dominant direction across Dubai: soft neutrals, natural textures, and layered lighting replace stark white-on-white schemes. It's currently the most requested style for Atlantis The Royal Residences apartment living room design and primary suites alike.",
    image: "/images/atlantis-the-royal-warm-minimalist-interior.webp",
    altText: "Warm minimalist apartment interior in Atlantis The Royal Residences",
    imageTitle: "Warm Minimalist Apartment Interior",
  },
  {
    title: "Contemporary classic",
    desc: "Traditional proportions and detailing are rendered in a current material palette, blending timeless structure with present-day finishes. Casa Kraft applies this through custom joinery and tailored millwork rather than off-the-shelf classical trim.",
    image: "/images/atlantis-the-royal-contemporary-classic-interior.webp",
    altText: "Contemporary classic apartment interior in Atlantis The Royal Residences",
    imageTitle: "Contemporary Classic Apartment Interior",
  },
  {
    title: "Modern Arabic",
    desc: "Arabic architectural motifs and craftsmanship are reinterpreted with clean, current lines: arched details, geometric pattern work, and warm materials without feeling dated. It's a popular choice for owners who want Atlantis The Royal Residences custom joinery and furniture that nods to regional design heritage.",
    image: "/images/atlantis-the-royal-modern-arabic-interior-design.webp",
    altText: "Modern Arabic interior design in Atlantis The Royal Residences",
    imageTitle: "Modern Arabic Interior Design in Atlantis The Royal Residences",
  },
  {
    title: "Hotel-inspired luxury",
    desc: "Layered lighting, tactile materials, and furniture scaled and finished the way five-star hospitality interiors are, without copying any one property's specific look. This is one of the most requested styles for Atlantis The Royal Residences apartment interior design, where residents already live alongside five-star design daily.",
    image: "/images/atlantis-the-royal-hotel-inspired-apartment-interior.webp",
    altText: "Hotel-inspired luxury apartment interior in Atlantis The Royal Residences",
    imageTitle: "Hotel-Inspired Luxury Apartment Interior",
  },
];

const comparisonRows = [
  {
    factor: "Layout & space use",
    developer: "Fixed, standardized across the building",
    casaKraft: "Reconfigured around how you actually live",
  },
  {
    factor: "Storage",
    developer: "Standard wardrobe/cabinet allocation",
    casaKraft: "Custom joinery sized to what you actually own",
  },
  {
    factor: "Materials & fixtures",
    developer: "One specification, building-wide",
    casaKraft: "Selected per room, across multiple tiers",
  },
  {
    factor: "Lighting",
    developer: "Standard fixture plan",
    casaKraft: "Layered, integrated lighting designed with the space",
  },
  {
    factor: "Furniture & joinery",
    developer: "Not included / generic",
    casaKraft: "Bespoke, built and installed by our in-house team",
  },
  {
    factor: "Approvals",
    developer: "Not applicable — unit delivered as-is",
    casaKraft: "Casa Kraft manages the building NOC for you",
  },
  {
    factor: "Personalization",
    developer: "Same finish as every neighbouring unit",
    casaKraft: "Designed specifically around your brief",
  },
  {
    factor: "Long-term durability",
    developer: "Standard-grade finishes",
    casaKraft: "Premium materials selected for daily wear",
  },
];

const commonMistakes = [
  {
    title: "Skipping building-management approval before starting work",
    desc: "Wet-area changes, structural joinery adjustments, and anything affecting shared risers typically need sign-off before a contractor can begin.",
  },
  {
    title: "Benchmarking cost and timeline against a standard Dubai apartment renovation",
    desc: "A full custom interior at this scale runs on a different scope and schedule than a typical unit refresh elsewhere in the city.",
  },
  {
    title: "Over-customizing in a way that suits only one very specific taste",
    desc: "Especially relevant if the unit may ever be leased separately: separate what's structural or finish-level (should hold broad appeal) from what's decorative and easy to swap later.",
  },
  {
    title: "Skipping the 3D design stage to save time",
    desc: "Furniture scaled for a standard apartment often reads as undersized in these larger, higher-ceilinged layouts.",
  },
  {
    title: "Choosing furniture and materials before the layout is finalized",
    desc: "Reworking a floor plan after furniture is ordered usually means re-ordering; scale and placement need to be decided together, not sequentially.",
  },
  {
    title: "Treating lighting as an afterthought",
    desc: "Layered lighting needs wiring changes that are far easier and cheaper to make before walls and ceilings are closed up.",
  },
];

const faqs = [
  {
    question: "Which interior design company can design apartments at Atlantis The Royal Residences?",
    answer:
      "Casa Kraft has executed over 200 interior designs and renovations for Dubai properties, where our internal team takes care of all aspects – design, bespoke joinery, and approval within a single contract.",
  },
  {
    question: "What's included in interior design for an apartment at this address?",
    answer:
      "A full project covers 3D design, material and furniture selection, custom joinery wardrobes, kitchens, TV units, soft furnishings, lighting design and installation, coordinated by a single in-house team rather than separate contractors. Scope can also cover a single room, such as a kitchen or primary bedroom, rather than the entire unit.",
  },
  {
    question: "How is custom interior design different from the developer's finish?",
    answer:
      "The developer finish is the same specification applied across every unit in the building: fixed layout, standard materials, no personalization. Casa Kraft's custom design reworks layout, materials, and furniture around your brief specifically, backed by our own in-house joinery rather than the building's standard fit-out.",
  },
  {
    question: "Can Casa Kraft renovate an apartment after handover, including a unit in a rental programme?",
    answer:
      "Yes, most of our work at this address is post-handover renovation and re-design rather than first fit-out. For units placed in a managed rental programme, Casa Kraft can specify more durable, performance-grade materials and furniture built for higher turnover, without sacrificing the finish.",
  },
  {
    question: "Does Casa Kraft handle building-management approvals for interior changes?",
    answer:
      "Yes. Casa Kraft's in-house team prepares and submits the NOC application to building management before work begins, covering wet-area changes, joinery affecting risers, and any scope that needs sign-off managed as part of the project, not billed separately.",
  },
  {
    question: "What affects the cost of apartment interior design at this address?",
    answer:
      "Cost depends on unit size, scope, material tier, and how much custom joinery and furniture are involved; see the Budget & Cost Factors section above. Casa Kraft scopes and quotes each project individually; book a free consultation and site visit for an itemized figure.",
  },
  {
    question: "How long does a full interior design and fit-out project take?",
    answer:
      "Timeline depends on scope; a single-room refresh moves faster than a full multi-bedroom custom interior with imported materials and bespoke joinery. Casa Kraft confirms a project-specific schedule at the quotation stage, once design and material selections are finalized.",
  },
  {
    question: "Does Casa Kraft offer a free consultation?",
    answer:
      "Yes. The initial consultation and site visit are free and include a discussion of your brief, budget range, and timeline, followed by a 3D concept before you commit to anything. Call or WhatsApp +971 58 602 3677 to book.",
  },
];

const DProjects = () => {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="bg-[#111111] text-[#CFCFCF] px-4 sm:px-10 md:px-16 lg:px-20 py-8 font-play overflow-x-hidden">
      
{/* 1. SECTION: Who Manages What */}
<div className="max-w-7xl mx-auto my-[0.5in] pb-10 border-b border-[#2E2E2E]">
  <div className="grid md:grid-cols-2 gap-8 items-center">
    
    {/* TEXT CONTAINER (LEFT SIDE) */}
    <div className="space-y-4">
      <h2 className="text-2xl md:text-3xl text-white font-normal">
        Who Manages What
      </h2>
      <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
        One Casa Kraft project manager oversees every phase of your apartment interior design, from initial concept through final handover; you deal with a single point of contact, not separate vendors for each stage. That coverage spans design, approvals, procurement, joinery, site execution, quality control, installation and handover, each handled in-house rather than passed to a subcontractor, with quality checked against the approved 3D design and material specification before anything is signed off.
      </p>
      <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
        Casa Kraft is a{" "}
        <a
          href="https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID" 
          className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
        >
          showroom-based interior design company in Dubai
        </a>
        , based at The Curve Building, Sheikh Zayed Service Road, where clients can review materials and finishes in person instead of judging them from a render.
      </p>
    </div>

    {/* IMAGE CONTAINER (RIGHT SIDE) */}
    <div className="relative h-[250px] sm:h-[320px] w-full border border-[#2E2E2E]">
      <Image
        src="/images/atlantis-the-royal-apartment-3d-interior-design.webp"
        alt="3D interior design planning for an Atlantis The Royal Residences apartment"
        title="3D Interior Design Planning for Atlantis The Royal Residences"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
    </div>

  </div>
</div>

     {/* SECTION: 2026 Interior Design Trends */}
<div className="max-w-7xl mx-auto my-[0.5in] pb-10 border-b border-[#2E2E2E]">
  <div className="grid md:grid-cols-2 gap-8 items-stretch">
    
    {/* IMAGE CONTAINER (LEFT SIDE - MATCHES TEXT HEIGHT) */}
    <div className="relative w-full h-full min-h-[300px] border border-[#2E2E2E]">
      <Image
        src="/images/atlantis-the-royal-curved-furniture-interior.webp"
        alt="Curved sculptural furniture in an Atlantis The Royal Residences apartment"
        title="Curved Sculptural Furniture in a Luxury Apartment"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
    </div>

    {/* TEXT CONTAINER (RIGHT SIDE) */}
    <div className="space-y-4 flex flex-col justify-center">
      <h2 className="text-2xl md:text-3xl text-white font-normal">
        2026 Interior Design Trends for Luxury Atlantis The Royal Residences Apartments
      </h2>
      
      <div className="space-y-2 pt-1">
        <h3 className="text-sm md:text-base text-white font-medium">
          Warm minimalism over stark minimalism
        </h3>
        <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
          The colour palette is moving towards softer neutrals, layered fabrics, and tactile natural materials, instead of stark white-on-white. In this building, it appears as honed natural stone, walnut and oak carpentry, and brushed brass or bronze hardware against high-gloss, high-contrast materials.
        </p>
      </div>

      <div className="space-y-2 pt-1">
        <h3 className="text-sm md:text-base text-white font-medium">
          Curved, sculptural furniture
        </h3>
        <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
          Rounded sofas, arched joinery details, and statement pendant lighting are trending over sharp lines and heavy ornament in new luxury interiors.
        </p>
      </div>

      <div className="space-y-2 pt-1">
        <h3 className="text-sm md:text-base text-white font-medium">
          Bespoke, investment-grade furniture
        </h3>
        <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
          Pieces are built to be used and kept for years, not swapped out with the next trend cycle — the brief Casa Kraft's in-house joinery team is built around.
        </p>
      </div>

      <div className="space-y-2 pt-1">
        <h3 className="text-sm md:text-base text-white font-medium">
          Invisible technology integration
        </h3>
        <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
          Voice-controlled lighting and climate, integrated audio, and motorized shading are specified at the 3D design stage, so wiring and control points are built in, not retrofitted after handover.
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
      src="/images/atlantis-the-royal-apartment-kitchen-details.webp"
      alt="Bespoke kitchen cabinetry and stone details in Atlantis The Royal Residences"
      title="Bespoke Kitchen Details in Atlantis The Royal Residences"
      fill
      sizes="(max-width: 768px) 100vw, 50vw"
      className="object-cover"
    />
    <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-2 text-center">
      <h2 className="font-play text-lg sm:text-xl md:text-2xl text-white tracking-wide">
        From Consultation to Handover
      </h2>
    </div>
  </div>

  {/* 8 PROCESS STEPS (GRID) */}
  <div className="px-2 sm:px-4">
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {krSteps.map((step) => (
        <div key={step.id} className="flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-full border border-[#2E2E2E] bg-[#181818] flex items-center justify-center text-white mb-3 shadow-md shrink-0">
            <span className="text-xs font-bold">{step.id}</span>
          </div>
          <h3 className="text-white text-xs font-medium mb-1 min-h-[32px] flex items-center justify-center">
            {step.title}
          </h3>
          <p className="text-[10px] text-[#CFCFCF]/80 leading-normal">
            {step.desc}
          </p>
        </div>
      ))}
    </div>
  </div>
</div>

     
{/* SECTION: Furniture, Joinery & Materials */}
<div className="max-w-7xl mx-auto pb-10 border-b border-[#2E2E2E] my-[0.5in]">
  <div className="grid md:grid-cols-2 gap-8 items-stretch">
    {/* LEFT SIDE: CONTENT */}
    <div className="space-y-4">
      <h2 className="text-2xl md:text-3xl text-white font-normal">
        Right Kind Of Furniture For Your Apartment Design Is Crucial
      </h2>
      <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
        Every wardrobe, TV unit, and bespoke furniture piece under our Atlantis The Royal Residences custom joinery and furniture service is designed, built, and installed by Casa Kraft's in-house joinery team, not outsourced to a third-party workshop, which keeps finish quality and delivery timelines under one roof.
      </p>

      <h3 className="text-sm md:text-base text-white font-medium pt-1">
        Add Some Touchy Looks Into Your Apartment Design
      </h3>
      <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
        Casa Kraft specifies materials to match the standard this address is known for, without claiming to replicate it; the tower's original interiors were designed by its own architecture and design team, and Casa Kraft has no affiliation with that work. Our own material palette for units here typically draws on honed marble or large-format porcelain for floors and wet areas, engineered European oak or walnut for joinery and flooring, and brushed brass, bronze, or matte black hardware for a finish that reads premium without reading corporate. For furniture materials, we rely on performance fabrics such as velvets and bouclé weaves, which are rated for frequent use rather than purely decorative ones — this is going to be the owner's principal home or a rental unit, and it should still look this way three years after delivery.
      </p>
    </div>
    
    {/* RIGHT SIDE: MATCHED HEIGHT IMAGE */}
    <div className="relative w-full h-[250px] md:h-full min-h-[250px] border border-[#2E2E2E] overflow-hidden">
      <Image
        src="/images/atlantis-the-royal-apartment-material-selection.webp"
        alt="Luxury interior materials for Atlantis The Royal Residences apartment design"
        title="Luxury Interior Material Selection"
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
        Areas We Serve
      </h2>

      <p className="text-[#CFCFCF] text-xs md:text-sm leading-[1.65]">
        Casa Kraft delivers interior design and fit-out across Dubai's leading residential addresses. Our team manages building-management, Trakhees and Dubai Municipality approvals as part of the project, so your fit-out runs from first submission to handover without you chasing paperwork.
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
          Start Your Atlantis The Royal Residences Apartment Design Today!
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

    {/* MIDDLE IMAGE: Bespoke Furniture */}
    <div className="relative h-[250px] md:h-auto border border-[#2E2E2E]">
      <Image
        src="/images/atlantis-the-royal-apartment-bespoke-furniture.webp"
        alt="Bespoke luxury furniture in an Atlantis The Royal Residences apartment"
        title="Bespoke Furniture for Atlantis The Royal Residences"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
    </div>

    {/* STATS CARD */}
    <div className="bg-[#2E2E2E] text-white p-6 flex flex-col justify-center items-center text-center">
      <div className="text-4xl font-bold mb-2">8+ Years</div>
      <p className="text-xs uppercase tracking-widest font-semibold mb-3">
        On The Market
      </p>
      <p className="text-xs text-neutral-200 leading-relaxed">
        We deliver luxury apartment interior design, custom joinery and turnkey fit-out tailored to your lifestyle, preferred style and layout in Atlantis The Royal Residences.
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
        src="/images/atlantis-the-royal-apartment-soft-furnishings.webp"
        alt="Luxury curtains and soft furnishings in Atlantis The Royal Residences"
        title="Luxury Curtains and Soft Furnishings"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
    </div>
  </div>
</div>

     {/* 10. SECTION: Design Styles */}
<div className="max-w-7xl mx-auto my-[0.5in] pb-10 border-b border-[#2E2E2E]">
  <div className="bg-[#141414] border border-[#2E2E2E] p-6 sm:p-10 space-y-10 rounded-sm">
    
    {/* HEADER SECTION */}
    <div className="max-w-3xl space-y-2">
      <h2 className="text-2xl sm:text-3xl text-white font-normal font-play">
        Give Your Place a Contemporary Theme With Apartment Design
      </h2>
      <p className="text-xs sm:text-sm text-[#CFCFCF] leading-relaxed">
        Six design directions Casa Kraft works in most often for apartments at this address, each adapted to the unit rather than applied as a template:
      </p>
    </div>

    {/* OVERLAY HOVER FADE GRID */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {designStyles.map((style, index) => (
        <div
          key={index}
          className="relative min-h-[240px] border border-[#2E2E2E] overflow-hidden rounded-sm group cursor-pointer"
        >
          <Image 
            src={style.image} 
            alt={style.altText}
            title={style.imageTitle} 
            fill 
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105" 
          />
          <div className="absolute inset-0 bg-black/80 p-5 transition-opacity duration-500 group-hover:opacity-0 flex flex-col justify-end">
            <h3 className="font-semibold text-white text-sm sm:text-base font-play mb-1.5 flex items-center gap-2">
              {style.title}
            </h3>
            <p className="text-[11px] sm:text-xs text-[#CFCFCF] leading-relaxed">
              {style.desc}
            </p>
          </div>
        </div>
      ))}
    </div>

  </div>
</div>



     {/* SECTION: Common Mistakes to Avoid */}
<div className="max-w-7xl mx-auto my-[0.5in] pb-10 border-b border-[#2E2E2E]">
  <div className="space-y-6">
    <h2 className="text-2xl md:text-3xl text-white font-normal border-b border-[#2E2E2E] pb-3">
      Common Mistakes to Avoid
    </h2>

    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {commonMistakes.map((mistake, index) => (
        <div
          key={index}
          className="bg-[#181818] border border-[#2E2E2E] p-5 flex flex-col justify-between hover:border-[#743e38] transition-colors duration-300"
        >
          <div>
            <h3 className="text-sm md:text-base text-white font-medium mb-2">
              {mistake.title}
            </h3>
            <p className="text-xs text-[#CFCFCF] leading-relaxed">
              {mistake.desc}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
</div>

{/* SECTION: Custom Interior Design vs. Developer Finish */}
<div className="max-w-7xl mx-auto my-[0.5in] pb-10 border-b border-[#2E2E2E]">
  <div className="space-y-6">
    <h2 className="text-2xl md:text-3xl text-white font-normal">
      Custom Interior Design vs. Developer Finish
    </h2>

    <div className="overflow-x-auto border border-[#2E2E2E] rounded-sm w-full">
      <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[600px]">
        <thead>
          <tr className="bg-[#111111] text-white font-play border-b border-[#2E2E2E]">
            <th className="p-3.5 border-r border-[#2E2E2E]">&nbsp;</th>
            <th className="p-3.5 border-r border-[#2E2E2E]">Developer Finish</th>
            <th className="p-3.5">Casa Kraft Custom Design</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#2E2E2E] text-[#CFCFCF]">
          {comparisonRows.map((row, index) => (
            <tr key={index} className="hover:bg-[#222222]/50 transition-colors">
              <td className="p-3.5 font-medium text-white border-r border-[#2E2E2E]">
                {row.factor}
              </td>
              <td className="p-3.5 border-r border-[#2E2E2E]">
                {row.developer}
              </td>
              <td className="p-3.5 text-[#F3F1EC]">
                {row.casaKraft}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
</div>

      {/* 11. SECTION: Completed Projects & Testimonials */}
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
        src="/images/atlantis-the-royal-apartment-bathroom-design.webp"
        alt="Luxury bathroom design in Atlantis The Royal Residences, Dubai"
        title="Luxury Bathroom Interior Design in Atlantis The Royal Residences"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
    </div>
  </div>
</div>

     {/* 13. SECTION: Ready to Start CTA */}
<div className="relative bg-[#181818] border border-[#2E2E2E] py-12 px-4 sm:px-6 text-center max-w-7xl mx-auto mb-8 overflow-hidden">
  {/* Backdrop Image */}
  <div className="absolute inset-0 opacity-20">
    <Image 
      src="/images/atlantis-the-royal-apartment-interior-design-dubai.webp" 
      alt="Luxury apartment interior design in Atlantis The Royal Residences, Dubai" 
      title="Luxury Apartment Interior Design in Atlantis The Royal Residences"
      fill
      sizes="(max-width: 768px) 100vw, 50vw"
      className="object-cover" 
    />
  </div>

  <div className="relative z-10">
    <h2 className="text-2xl md:text-3xl text-white font-play mb-4">
      Ready to Start?
    </h2>

    <p className="text-xs md:text-sm text-[#CFCFCF] max-w-3xl mx-auto mb-4 leading-relaxed">
      Ready to get started on interior design services for your apartment in Atlantis The Royal Residences? Hire an interior designer for your Atlantis The Royal Residences apartment and have Casa Kraft's team work on creating an ideal place that suits you perfectly.{" "}
      <Link
        href="/contact-us" 
        className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
      >
        Schedule a free consultation
      </Link>
      {" "}and site visit where we will discuss your needs and give you a comprehensive 3D concept.
    </p>

    <div className="pt-6 border-t border-[#2E2E2E] max-w-3xl mx-auto space-y-2">
      <p className="text-xs md:text-sm text-[#CFCFCF]">
        <span className="text-white font-medium">Contact:</span> +971 58 602 3677 | +971 4 420 8855
      </p>
      <p className="text-xs md:text-sm text-[#CFCFCF]">
        <span className="text-white font-medium">Showroom:</span> The Curve Building, Showroom G11, Sheikh Zayed Service Road, Dubai, UAE
      </p>
    </div>
  </div>
</div>

    </section>
  );
};

export default DProjects;