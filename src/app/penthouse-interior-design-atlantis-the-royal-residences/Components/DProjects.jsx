'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const TestimonialCarousel = () => {
  const testimonials = [
    {
      quote:
        "Casa Kraft handled our entire penthouse redesign across both floors, including the staircase and terrace. The result feels like one home, not two stitched together.",
      author: "Saeed Al Falasi",
    },
    {
      quote:
        "The team understood our vision from the beginning and paid attention to every detail. Our penthouse now feels elegant, comfortable, and completely personal.",
      author: "Ahmed Al Nuaimi",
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
          <h2 className="text-2xl md:text-3xl font-serif text-white font-normal">
            Client Testimonials
          </h2>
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
  {
    id: '01',
    title: 'Initial Consultation',
    week: 'Week 1',
    desc: 'Visit to the site, brief on your current lifestyle, discussion regarding the budget, and assessment of initial design direction. You can leave at this point without any obligations whatsoever.',
  },
  {
    id: '02',
    title: 'Design Concepting',
    week: 'Weeks 2–4',
    desc: 'Concept development, which includes creating photorealistic images in 3D software, creating mood boards for material finishes, creating furniture concepts, and an initial cost plan.',
  },
  {
    id: '03',
    title: 'Design Development',
    week: 'Weeks 4–8',
    desc: 'Technical drawings completed, HOA and building-management submissions, contractor procurement. All happen concurrently to keep you on track with your timeline.',
  },
  {
    id: '04',
    title: 'Construction',
    week: 'Weeks 8–18',
    desc: 'This is where premium interior design projects in Dubai are won or lost: on-site management quality, daily decisions, and relentless attention to detail.',
  },
  {
    id: '05',
    title: 'Styling & Finishing',
    week: 'Weeks 18–20',
    desc: 'Installation of all furniture, artwork, textiles, and other stylistic elements.',
  },
  {
    id: '06',
    title: 'Handover',
    week: 'Week 20',
    desc: 'Most penthouse projects in Atlantis The Royal Residences complete between 18 and 20 weeks from design approval. Partial renovations or individual room upgrades typically take 10 to 14 weeks.',
  },
];

const serviceAreas = [
  { title: "Palm Jumeirah", link: "/interior-design-palm-jumeirah" },
  { title: "Dubai Marina", link: "/interior-design-dubai-marina" },
  { title: "Business Bay", link: "/interior-design-company-business-bay" },
  { title: "Downtown Dubai" },
  { title: "Bluewaters Dubai", link: "/interior-design-bluewaters-dubai" },
];

const penthouseTypes = [
  {
    title: "Sky Court Residences",
    desc: "Upper levels with an outdoor terrace that serve as a true living area rather than the ordinary balcony. The design treats the outdoor space as a separate room, with shading, plantings, and furniture integrated into the interior design rather than added on later.",
    image: "/images/sky-court-penthouse-terrace-atlantis-the-royal.webp",
    altText: "Sky Court penthouse terrace design in Atlantis The Royal Residences",
    imageTitle: "Sky Court Penthouse Terrace in Atlantis The Royal Residences",
  },
  {
    title: "Garden Suites",
    desc: "Duplex-type apartments with an open terrace or garden, making a villa footprint within a tower structure. Split levels have to be considered in advance, because the stairs and inter-floor lines of sight determine the placement of furniture and joinery.",
    image: "/images/garden-suite-duplex-interior-design-dubai.webp",
    altText: "Luxury Garden Suite duplex interior design Dubai",
    imageTitle: "Garden Suite Duplex Interior Design Dubai",
  },
  {
    title: "Single-Level Penthouses",
    desc: "The most traditional arrangement: just one floor, with greater dimensions and height compared to a typical apartment and views from more sides. The furniture and lighting should suit large spaces rather than an extended version of a typical apartment layout.",
    image: "/images/single-level-luxury-penthouse-interior-dubai.webp",
    altText: "Single-level luxury penthouse interior design Dubai",
    imageTitle: "Single-Level Luxury Penthouse Interior Dubai",
  },
  {
    title: "Multi-Level Penthouses (Duplex & Triplex)",
    desc: "The largest apartments at this address, with two or three floors and their own staircase and living zones. Here, there has to be one design concept that ties all the floors into one single apartment.",
    image: "/images/duplex-triplex-penthouse-interior-design-dubai.webp",
    altText: "Duplex and triplex penthouse interior design in Dubai",
    imageTitle: "Duplex and Triplex Penthouse Interior Design Dubai",
  },
];

const materials = [
  {
    title: "Natural stone",
    desc: "Honed marble, limestone, or large-format porcelain for floors, kitchen islands, and bathroom surfaces, chosen for how they read across large, open-plan rooms.",
  },
  {
    title: "Engineered oak and walnut",
    desc: "Used across flooring, joinery, and staircases, selected for consistency across multiple floors and years of daily wear.",
  },
  {
    title: "Brushed brass, bronze, and matte black hardware",
    desc: "Door and cabinet hardware, staircase rails, and lighting fixtures finished to read premium without reading corporate.",
  },
  {
    title: "Performance fabrics",
    desc: "Velvets and bouclé weaves rated for daily use on upholstery and soft furnishings, since a primary residence needs to look this good in year three, not just at handover.",
  },
  {
    title: "Weather-resistant outdoor materials",
    desc: "Teak, all-weather wicker, and UV-stable fabrics for terrace and pool-deck furniture, built to hold up to direct sun and sea air.",
  },
];

const designMistakes = [
  {
    title: "Treating each floor as a separate design project",
    desc: "In the case of a duplex or triplex, there should be consistency with respect to materials, lighting, and furniture used on each level; otherwise, the home will not have a consistent feel.",
  },
  {
    title: "Underestimating outdoor space in the budget",
    desc: "If you plan to build a terrace or a pool deck, you will require materials and furniture different from those needed indoors, and it is usually too late to order them.",
  },
  {
    title: "Skipping the 3D design stage on a multi-floor unit",
    desc: "Furniture and joinery scaled for apartments may turn out to be too small in relation to the spacious rooms and high ceilings of a penthouse.",
  },
  {
    title: "Benchmarking cost and timeline against a standard apartment",
    desc: "A multi-level penthouse project has its own scale and schedule, different from the schedule for a standard apartment even in the same building.",
  },
  {
    title: "Choosing a staircase design after the layout is finalized",
    desc: "Stairs determine circulation and visibility between floors; selecting them after the design makes changing the furniture arrangement inevitable.",
  },
  {
    title: "Skipping Nakheel or building-management approval before starting work",
    desc: "Any change that affects common areas or structures between floors should be approved before the project starts.",
  },
];

const designChallenges = [
  {
    title: "A unified multi-level design",
    desc: "Two or three levels must be designed as one integrated home, not as distinct units. Materials, lighting, and joinery must be consistent to have an integrated design throughout the property.",
  },
  {
    title: "Terraces and pool deck design",
    desc: "Outdoor areas are directly exposed to sunlight and salty sea air, so furniture and materials used outside must be suitable for outdoor use and, at the same time, as luxurious and high quality as the interiors.",
  },
  {
    title: "Approvals process",
    desc: "Structural elements that are common across several floors might require prior approval from Nakheel and building management. A proper planning process will help you avoid any issues regarding approvals in the future.",
  },
  {
    title: "Customization and resale trade-off",
    desc: "A custom-designed penthouse needs to keep a good resale or rental value in mind. Structural parts of your property can be built for the long term, while decoration can be easily updated in future.",
  },
  {
    title: "Choosing the right design firm",
    desc: "The best interior design companies must be chosen based on their ability to provide all of the above services.",
  },
];

const faqs = [
  {
    question: "How much does penthouse interior design cost in Atlantis The Royal Residences?",
    answer:
      "Cost depends heavily on scope, floor count, terrace and pool-deck work, and how much custom joinery and furniture are involved. Casa Kraft doesn't publish a flat rate for penthouse interior design at this address; an itemized quote follows the site visit. Book a free consultation for a project-specific figure.",
  },
  {
    question: "Who is the best interior design company for penthouses in Atlantis The Royal Residences?",
    answer:
      "Casa Kraft has delivered 200+ residential interior design and renovation projects across Dubai, with an in-house team covering design, custom joinery, and Nakheel approvals under one contract. The right fit depends on your penthouse's scope and floor count. Book a free consultation for a specific recommendation.",
  },
  {
    question: "What's included in penthouse interior design in Atlantis The Royal Residences?",
    answer:
      "A full project covers 3D design across every floor, material and furniture selection, custom joinery including staircases on multi-level units, terrace and pool-deck design, lighting, and installation, coordinated by one in-house team. Scope can also cover a single floor or room rather than the entire residence.",
  },
  {
    question: "How long does penthouse interior design take in Atlantis The Royal Residences?",
    answer:
      "Timeline depends on scope; a single-level penthouse moves faster than a multi-floor duplex or triplex with imported materials and custom staircase joinery. Casa Kraft confirms a project-specific schedule at the quotation stage, once design and material selections are finalized.",
  },
  {
    question: "What's the difference between designing a penthouse and a regular apartment in Atlantis The Royal Residences?",
    answer:
      "A penthouse typically spans a larger footprint, sometimes across two or three floors, with a private terrace or pool-deck space that a standard apartment doesn't have. Design has to carry one consistent material and lighting language across every level, backed by Casa Kraft's in-house joinery rather than the building's standard fit-out.",
  },
  {
    question: "Do I need Nakheel approval to renovate a penthouse in Atlantis The Royal Residences?",
    answer:
      "Yes. Casa Kraft's in-house team prepares and submits the NOC application to Nakheel and building management before work begins, covering wet-area changes, structural elements between floors, and any scope that needs sign-off managed as part of the project, not billed separately.",
  },
  {
    question: "Can I renovate my penthouse in Atlantis The Royal Residences after handover?",
    answer:
      "Yes, most of Casa Kraft's work at this address is post-handover renovation and redesign rather than first fit-out. Whether it's refreshing one floor or redesigning the full multi-level unit, Casa Kraft scopes and quotes each project individually after a site visit.",
  },
  {
    question: "Does Casa Kraft offer a free consultation?",
    answer:
      "Yes. The initial consultation and site visit are free and cover your brief, budget range, and timeline for every floor of the unit, followed by a 3D concept before you commit to anything. Call or WhatsApp +971 58 602 3677 to book.",
  },
];

const DProjects = () => {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="bg-[#111111] text-[#CFCFCF] px-4 sm:px-10 md:px-16 lg:px-20 py-8 font-play overflow-x-hidden">
      
{/* 1. SECTION: Why Choose Casa Kraft */}
<div className="max-w-7xl mx-auto my-[0.5in] pb-10 border-b border-[#2E2E2E]">
  <div className="grid md:grid-cols-2 gap-8 items-center">
    
    {/* TEXT CONTAINER (LEFT SIDE) */}
    <div className="space-y-4">
      <h2 className="text-2xl md:text-3xl text-white font-normal">
        Why Choose Casa Kraft for Your Atlantis The Royal Residences Penthouse
      </h2>

      <ul className="space-y-3 text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
        <li className="flex items-start gap-2">
          <span className="text-[#743e38] shrink-0">✓</span>
          <span>
            <b className="text-white font-medium">8+ years of experience</b> — designing and fitting out homes across Dubai, with working familiarity with Nakheel, Dubai Municipality and Civil Defence approval and building-management processes.
          </span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-[#743e38] shrink-0">✓</span>
          <span>
            <b className="text-white font-medium">200+ completed residential projects</b> — spanning villas, apartments, and penthouses across Dubai&apos;s premium communities.
          </span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-[#743e38] shrink-0">✓</span>
          <span>
            <b className="text-white font-medium">In-house design team</b> — concept, 3D visualization, and material selection handled by Casa Kraft&apos;s own designers, never outsourced.
          </span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-[#743e38] shrink-0">✓</span>
          <span>
            <b className="text-white font-medium">In-house joinery team built for multi-floor work</b> — staircases and split-level cabinetry are harder to coordinate across separate vendors; keeping this in-house keeps finish quality consistent floor to floor.
          </span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-[#743e38] shrink-0">✓</span>
          <span>
            <b className="text-white font-medium">Turnkey project management</b> — one point of contact from first consultation through final styling, across every level of the unit.
          </span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-[#743e38] shrink-0">✓</span>
          <span>
            <b className="text-white font-medium">Nakheel and building-approval management</b> — Casa Kraft prepares and submits the NOC application, including anything affecting shared risers or structural elements between floors.
          </span>
        </li>
      </ul>
    </div>

    {/* IMAGE CONTAINER (RIGHT SIDE) */}
    <div className="relative h-[250px] sm:h-[420px] w-full border border-[#2E2E2E]">
      <Image
        src="/images/luxury-penthouse-sculptural-staircase-dubai.webp"
        alt="Sculptural staircase design in a luxury Dubai penthouse"
        title="Sculptural Staircase Design for Luxury Penthouse"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
    </div>

  </div>
</div>

     {/* SECTION: 2026 Trends */}
<div className="max-w-7xl mx-auto my-[0.5in] pb-10 border-b border-[#2E2E2E]">
  <div className="grid md:grid-cols-2 gap-8 items-stretch">
    
    {/* IMAGE CONTAINER (LEFT SIDE - MATCHES TEXT HEIGHT) */}
    <div className="relative w-full h-full min-h-[300px] border border-[#2E2E2E]">
      <Image
        src="/images/2026-luxury-penthouse-interior-trends-dubai.webp"
        alt="2026 luxury penthouse interior design trends Dubai"
        title="2026 Luxury Penthouse Interior Trends Dubai"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
    </div>

    {/* TEXT CONTAINER (RIGHT SIDE) */}
    <div className="space-y-4 flex flex-col justify-center">
      <h2 className="text-2xl md:text-3xl text-white font-normal">
        2026 Trends Shaping Luxury Penthouse Interiors
      </h2>
      
      <div className="space-y-2 pt-1">
        <h3 className="text-sm md:text-base text-white font-medium">
          Warm minimalism over stark minimalism
        </h3>
        <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
          Soft neutral palettes, natural textures, and layered lighting are replacing flat white-on-white schemes across Dubai&apos;s luxury interiors, showing up here as honed natural stone, walnut joinery, and brushed brass hardware in place of high-gloss, high-contrast surfaces.
        </p>
      </div>

      <div className="space-y-2 pt-1">
        <h3 className="text-sm md:text-base text-white font-medium">
          The staircase as a design feature, not a utility
        </h3>
        <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
          In duplex and triplex units, staircases are increasingly treated as a statement piece: sculptural railings, feature lighting, and material changes that carry the eye between floors rather than a plain connector.
        </p>
      </div>

      <div className="space-y-2 pt-1">
        <h3 className="text-sm md:text-base text-white font-medium">
          Indoor-outdoor terrace living
        </h3>
        <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
          Terraces and pool decks are being designed as full extensions of the interior, with matching material palettes, weatherproof furniture built to the same standard as indoor pieces, and shade structures planned at the 3D design stage.
        </p>
      </div>

      <div className="space-y-2 pt-1">
        <h3 className="text-sm md:text-base text-white font-medium">
          Invisible technology integration
        </h3>
        <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
          Voice-controlled lighting and climate, integrated audio across multiple floors, and motorized shading are specified during 3D design, so wiring and control points are built in rather than retrofitted after handover.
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
      src="/images/penthouse-interior-design-process-dubai.webp"
      alt="Penthouse interior design planning process in Dubai"
      title="Penthouse Interior Design and Planning Process Dubai"
      fill
      sizes="(max-width: 768px) 100vw, 50vw"
      className="object-cover"
    />
    <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-2 text-center">
      <h2 className="font-play text-lg sm:text-xl md:text-2xl text-white tracking-wide">
        The Journey From Concept to Handover
      </h2>
    </div>
  </div>

  {/* 6 PROCESS STEPS (GRID) */}
  <div className="px-2 sm:px-4">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {krSteps.map((step) => (
        <div key={step.id} className="flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-full border border-[#2E2E2E] bg-[#181818] flex items-center justify-center text-white mb-3 shadow-md shrink-0">
            <span className="text-xs font-bold">{step.id}</span>
          </div>
          <h3 className="text-white text-xs font-medium mb-1">
            {step.title}
          </h3>
          <p className="text-[10px] text-[#743e38] uppercase tracking-wider mb-1.5">
            {step.week}
          </p>
          <p className="text-[10px] text-[#CFCFCF]/80 leading-normal">
            {step.desc}
          </p>
        </div>
      ))}
    </div>
  </div>
</div>

     
{/* SECTION: Materials & Finishes */}
<div className="max-w-7xl mx-auto pb-10 border-b border-[#2E2E2E] my-[0.5in]">
  <div className="grid md:grid-cols-2 gap-8 items-stretch">
    {/* LEFT SIDE: CONTENT */}
    <div className="space-y-4">
      <h2 className="text-2xl md:text-3xl text-white font-normal">
        Materials & Finishes Behind Our Bespoke Interiors
      </h2>

      <div className="space-y-3">
        {materials.map((item, index) => (
          <div key={index} className="space-y-1">
            <h3 className="text-sm md:text-base text-white font-medium">
              {item.title}
            </h3>
            <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
    
    {/* RIGHT SIDE: MATCHED HEIGHT IMAGE */}
    <div className="relative w-full h-[250px] md:h-full min-h-[250px] border border-[#2E2E2E] overflow-hidden">
      <Image
        src="/images/luxury-penthouse-materials-finishes-dubai.webp"
        alt="Luxury penthouse interior materials and finishes Dubai"
        title="Luxury Penthouse Materials and Finishes"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
    </div>
  </div>
</div>

      {/* 5. SECTION: Places We Work In */}
<div className="bg-[#111111] my-[0.5in] py-6">
  <div className="max-w-7xl mx-auto px-0 sm:px-4">

    <div className="text-center mb-10">
      <p className="text-[10px] font-normal text-[#4e2825]/80 uppercase tracking-[0.2em] mb-1">
        LOCATIONS
      </p>
      <h2 className="font-play text-2xl md:text-3xl text-white font-normal tracking-wide mb-5">
        Places We Work In
      </h2>

      <p className="text-[#CFCFCF] text-xs md:text-sm leading-[1.65]">
        Casa Kraft designs penthouse interiors in Atlantis The Royal Residences and delivers luxury interior design, renovation and fit-out across Dubai. Our team handles space planning, custom joinery, furniture, lighting and full project execution, with Nakheel, Dubai Municipality and Civil Defence approvals managed in-house.
      </p>
    </div>

    {/* GRID FOR SERVICE AREA CARDS */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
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
          Start Your Atlantis The Royal Residences Penthouse Project Today!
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

    {/* MIDDLE IMAGE: Smart Home Automation */}
    <div className="relative h-[250px] md:h-auto border border-[#2E2E2E]">
      <Image
        src="/images/smart-home-automation-luxury-penthouse-dubai.webp"
        alt="Smart home automation integrated into a luxury Dubai penthouse"
        title="Smart Home Automation in Luxury Penthouse Dubai"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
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
        We deliver luxury penthouse interior design, custom joinery, staircases and turnkey fit-out across every level of your residence in Atlantis The Royal Residences.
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
        src="/images/luxury-penthouse-marble-bathroom-dubai.webp"
        alt="Luxury marble penthouse bathroom interior Dubai"
        title="Luxury Penthouse Marble Bathroom Dubai"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
    </div>
  </div>
</div>

     {/* 10. SECTION: Types of Penthouse We Design */}
<div className="max-w-7xl mx-auto my-[0.5in] pb-10 border-b border-[#2E2E2E]">
  <div className="bg-[#141414] border border-[#2E2E2E] p-6 sm:p-10 space-y-10 rounded-sm">
    
    {/* HEADER SECTION */}
    <div className="max-w-3xl space-y-2">
      <h2 className="text-2xl sm:text-3xl text-white font-normal font-play">
        Types of Penthouse We Design in Atlantis The Royal Residences
      </h2>
      <p className="text-xs sm:text-sm text-[#CFCFCF] leading-relaxed">
        Four layout types at this address, each with a different design priority before a single material is chosen:
      </p>
    </div>

    {/* OVERLAY HOVER FADE GRID */}
    <div className="grid md:grid-cols-2 gap-6">
      {penthouseTypes.map((type, index) => (
        <div
          key={index}
          className="relative min-h-[280px] border border-[#2E2E2E] overflow-hidden rounded-sm group cursor-pointer"
        >
          <Image 
            src={type.image} 
            alt={type.altText}
            title={type.imageTitle} 
            fill 
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105" 
          />
          <div className="absolute inset-0 bg-black/80 p-5 transition-opacity duration-500 group-hover:opacity-0 flex flex-col justify-end">
            <h3 className="font-semibold text-white text-sm sm:text-base font-play mb-1.5 flex items-center gap-2">
              {type.title}
            </h3>
            <p className="text-[11px] sm:text-xs text-[#CFCFCF] leading-relaxed">
              {type.desc}
            </p>
          </div>
        </div>
      ))}
    </div>

  </div>
</div>



     {/* SECTION: Design Mistakes */}
<div className="max-w-7xl mx-auto my-[0.5in] pb-10 border-b border-[#2E2E2E]">
  <div className="space-y-6">
    <h2 className="text-2xl md:text-3xl text-white font-normal border-b border-[#2E2E2E] pb-3">
      Design Mistakes That Can Affect Your Penthouse
    </h2>

    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {designMistakes.map((mistake, index) => (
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

{/* SECTION: Challenges We Navigate */}
<div className="max-w-7xl mx-auto my-[0.5in] pb-10 border-b border-[#2E2E2E]">
  <div className="grid md:grid-cols-2 gap-8 items-stretch">
    {/* LEFT: IMAGE */}
    <div className="relative w-full h-[250px] md:h-full min-h-[250px] border border-[#2E2E2E] overflow-hidden">
      <Image
        src="/images/multi-level-penthouse-space-planning-dubai.webp"
        alt="Multi-level penthouse space planning and circulation Dubai"
        title="Multi-Level Penthouse Space Planning Dubai"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
    </div>

    {/* RIGHT: CONTENT */}
    <div className="space-y-4 flex flex-col justify-center">
      <h2 className="text-2xl md:text-3xl text-white font-normal">
        Challenges We Navigate Designing a Multi-Floor Penthouse
      </h2>

      <div className="space-y-3">
        {designChallenges.map((item, index) => (
          <div key={index} className="space-y-1">
            <h3 className="text-sm md:text-base text-white font-medium">
              {item.title}
            </h3>
            <p className="text-xs md:text-sm leading-relaxed text-[#CFCFCF]">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  </div>
</div>

      {/* 11. SECTION: Client Testimonials */}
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
        src="/images/luxury-penthouse-master-bedroom-dubai.webp"
        alt="Luxury penthouse master bedroom interior design Dubai"
        title="Luxury Penthouse Master Bedroom Dubai"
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
      src="/images/luxury-penthouse-interior-design-atlantis-the-royal-final.jpg" 
      alt="Luxury penthouse interior design in Atlantis The Royal Residences, Dubai" 
      title="Luxury Penthouse Interior Design in Atlantis The Royal Residences"
      fill
      sizes="(max-width: 768px) 100vw, 50vw"
      className="object-cover" 
    />
  </div>

  <div className="relative z-10">
    <h2 className="text-2xl md:text-3xl text-white font-play mb-4">
      Ready to Start Your Penthouse Project?
    </h2>

    <p className="text-xs md:text-sm text-[#CFCFCF] max-w-3xl mx-auto mb-4 leading-relaxed">
      A penthouse at this address deserves a design planned floor by floor, not room by room.{" "}
      <Link
        href="/contact-us" 
        className="font-normal text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
      >
        Book a free consultation
      </Link>
      {" "}and site visit — Casa Kraft&apos;s team will walk your unit level by level, talk through scope and budget, and follow up with a full 3D concept before you commit to anything.
    </p>

    <div className="pt-6 border-t border-[#2E2E2E] max-w-3xl mx-auto space-y-2">
      <p className="text-xs md:text-sm text-[#CFCFCF]">
        <span className="text-white font-medium">Call or WhatsApp:</span> +971 58 602 3677 &nbsp;·&nbsp; <span className="text-white font-medium">Landline:</span> +971 4 420 8855 &nbsp;·&nbsp; <span className="text-white font-medium">Email:</span> info@casakraft.ae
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