import Image from "next/image";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/*  IMAGES – swap any path here and it updates everywhere on the page   */
/* ------------------------------------------------------------------ */
const IMG = {
  intro: "/images/downtown-dubai-apartment-interior-detail.webp",
  introSmall: "/images/luxury-penthouse-interior-design-downtown-dubai.webp",
  apartment: "/images/apartment-penthouse-interior-design-downtown-dubai.webp",
  office: "/images/office-interior-design-downtown-dubai.webp",
  joinery: "/images/bespoke-joinery-downtown-dubai-apartment.webp",
  restaurant: "/images/restaurant-cafe-interior-design-downtown-dubai.webp",
  retail: "/images/retail-interior-design-downtown-dubai.webp",
  burj: "/images/burj-khalifa-address-boulevard-apartment-interior.webp",
  opera: "/images/opera-district-apartment-interior-downtown-dubai.webp",
  oldTown: "/images/old-town-downtown-dubai-interior-design.webp",
  views: "/images/downtown-dubai-apartment-interior-with-burj-khalifa-views.webp",
  materials: "/images/luxury-apartment-materials-finishes-downtown-dubai.webp",
  consultation: "/images/interior-design-consultation-downtown-dubai.webp",
  approvals: "/images/interior-fitout-approvals-downtown-dubai.webp",
  cost: "/images/interior-design-cost-downtown-dubai-apartment.webp",
  whyPlanning: "/images/interior-design-planning-downtown-dubai-property.webp",
  whyJoinery: "/images/in-house-joinery-custom-cabinetry-dubai.webp",
  whyFitout: "/images/interior-fitout-quality-downtown-dubai.webp",
  whyExperience: "/images/interior-design-project-experience-dubai.webp",
  portfolioBoulevard: "/images/boulevard-5.png",
  portfolioRajResidence: "/images/trd-2.png",
  portfolioBedroomApt: "/images/ca-7.png",
  portfolioAcaciaApartment: "/images/acacia-6.png",
  faq: "/images/downtown-dubai-interior-design-faq.webp",
  cta: "/images/book-interior-design-consultation-downtown-dubai.webp",
};

/* ------------------------------------------------------------------ */
/*  CONTENT                                                             */
/* ------------------------------------------------------------------ */
const keyFacts = [
  ["Approvals", "Dubai Municipality (DM) and Dubai Civil Defence (DCD) approved contractor credentials."],
  ["Location", "Downtown Dubai, UAE."],
  ["Residential Services", "Apartment and penthouse interior design."],
  ["Commercial Services", "Office, restaurant, cafe and retail interior design."],
  ["Design Services", "Space planning, concept development, mood boards and 3D visualisation."],
  ["Apartment Design Timeline", "Approximately 2–4 weeks."],
  ["3–4 Bedroom Apartment / Penthouse Design Timeline", "Approximately 4–8 weeks or longer."],
  ["In-House Facilities", "Own joinery manufacturing facility and dedicated project teams."],
  ["Key Areas Covered", "Burj Khalifa, The Address Boulevard, Opera District and Old Town."],
];

const services = [
  {
    title: "Apartment and Penthouse Interior Design",
    image: IMG.apartment,
    alt: "Apartment and penthouse interior design in Downtown Dubai",
    imgTitle: "Apartment & Penthouse Interior Design Downtown Dubai",
    links: [
      { href: "/apartment-interior-design-dubai", label: "Apartment Interior Design in Dubai" },
      { href: "/penthouse-interior-design-dubai", label: "Penthouse Interior Design in Dubai" },
    ],
    body: [
      "Apartment interior design in Downtown requires special attention, as the area itself is so luxurious and the interior design should complement the views and aesthetics of the location. For studio and smaller apartments, we focus on furniture placement, storage, open layouts and appropriate lighting to make the apartments look spacious, with built-in wardrobes to optimise space.",
      "For larger 4-bedroom family apartments and penthouses, we focus on proper dining areas, furniture selection, master bedroom designs, custom wardrobes and premium selections of materials to enhance the look of apartments.",
    ],
  },
  {
    title: "Office Interior Design",
    image: IMG.office,
    alt: "Office interior design in Downtown Dubai",
    imgTitle: "Office Interior Design Downtown Dubai",
    links: [
      { href: "/office-interior-design-dubai", label: "Office Interior Design in Dubai" },
    ],
    body: [
      "An office interior should be luxurious and human-friendly for daily work operations while creating a professional environment between employees, outsiders and clients. In our office interior design services, we pay attention to workspace planning, employee movements and meeting room requirements to match the interior with the brand identity.",
      "We can develop concepts for reception areas, private offices, collaborative workspaces, meeting rooms and other functional areas.",
    ],
  },
  {
    title: "Custom Furniture and Joinery for Downtown Homes",
    image: IMG.joinery,
    alt: "Custom furniture and joinery for Downtown Dubai homes",
    imgTitle: "Bespoke Joinery Downtown Dubai Apartment",
    links: [
      { href: "/custom-furniture-joinery-dubai", label: "Custom Furniture & Joinery in Dubai" },
      { href: "/wardrobes-and-cabinets", label: "Wardrobes and Cabinets" },
    ],
    body: [
      "Custom furniture and joinery play an important role in apartment interiors because standard furniture often doesn't match the space's dimensions. We have our own in-house joinery production that helps us to create bespoke cabinetry and furniture requirements to coordinate with the wider interior design concept.",
    ],
    tagsIntro: "Our services include:",
    tags: ["Built-in bedroom wardrobes", "Kitchen cabinetry and storage", "TV walls", "Bathroom vanities", "Wall panelling"],
  },
  {
    title: "Restaurant and Cafe Interior Design",
    image: IMG.restaurant,
    alt: "Restaurant and cafe interior design in Downtown Dubai",
    imgTitle: "Restaurant & Cafe Interior Design Downtown Dubai",
    links: [
      { href: "/restaurant-interior-design-dubai", label: "Restaurant Interior Design in Dubai" },
      { href: "/cafe-interior-design-dubai", label: "Cafe Interior Design in Dubai" },
    ],
    body: [
      "Restaurant and cafe interiors in Downtown are very significant if you want customers to visit you again. Casa Kraft designs interiors that reflect the brand while providing comfortable and practical spaces for customers and staff.",
      "Our commercial design approach considers customer circulation, seating arrangements, lighting, furniture, finishes and the relationship between different functional areas. From reception to dining, we focus on every tiny detail that supports the interior and brand identity.",
    ],
  },
  {
    title: "Retail Interior Design",
    image: IMG.retail,
    alt: "Retail interior design in Downtown Dubai",
    imgTitle: "Retail Interior Design Downtown Dubai",
    links: [
      { href: "/retail-interior-design-dubai", label: "Retail Interior Design in Dubai" },
    ],
    body: [
      "Retail interior design is all about creating an environment that enhances the beauty of your products, and the presentation should attract customers at first impression. Casa Kraft pays special attention to space planning so that customers can move easily through your space.",
      "We consider product displays, shelving, lighting, circulation, storage and brand presentation when developing retail design concepts. We design retail interiors that make a memorable shopping experience and set a benchmark.",
    ],
  },
];

const communities = [
  {
    title: "Burj Khalifa & The Address Boulevard",
    image: IMG.burj,
    alt: "Apartment interior near Burj Khalifa and The Address Boulevard",
    imgTitle: "Burj Khalifa Area Apartment Interior",
    text: "Casa Kraft serves properties around Burj Khalifa and The Address Boulevard, which have high-rise apartments, so their views, window arrangements and layout planning are very important in influencing the entire interior design direction.",
  },
  {
    title: "Opera District",
    image: IMG.opera,
    alt: "Apartment interior design in Opera District, Downtown Dubai",
    imgTitle: "Opera District Apartment Interior Downtown Dubai",
    text: "The Opera District is an urban residential area near Dubai Opera and Downtown's entertainment destinations. Apartment interiors here are mostly created with a modern design approach, premium finishes, durable materials and functional furniture that create an attractive interior design.",
  },
  {
    title: "Old Town",
    image: IMG.oldTown,
    alt: "Interior design for a residence in Old Town, Downtown Dubai",
    imgTitle: "Old Town Downtown Dubai Interior Design",
    text: "Old Town has a different architectural style compared to Downtown's newer high-rise developments. Its Arabic-inspired architectural details provide opportunities for warmer and more textured interiors.",
  },
];

const materials = [
  "Porcelain",
  "Natural stone",
  "Engineered wood",
  "Textured wall finishes",
  "Decorative metal details",
  "Bespoke cabinetry",
];

const processSteps = [
  {
    title: "Initial Consultation and Site Assessment",
    image: IMG.whyPlanning,
    text: "We start the process by understanding your space, your choice, budget and final output. Our team visits the site, takes measurements and notes the existing condition. This information forms the basis of the design brief.",
  },
  {
    title: "Concept Development and Space Planning",
    image: IMG.apartment,
    text: "Our designers create designs using mood boards, colour palettes, material choices and furniture layouts. Then we work on space planning to decide how different areas will function and how furniture, storage and other elements contribute to the required outcome.",
  },
  {
    title: "3D Interior Design and Visualisation",
    image: IMG.views,
    text: "After space planning, we convert the idea into 3D visualisation, so you can see how your space will look after completion. It shows furniture placement, wall finishes, lighting concepts, cabinetry, colours and other design details. At this stage, you can make necessary changes before moving forward.",
  },
  {
    title: "Material and Furniture Selection",
    image: IMG.materials,
    text: "We coordinate materials, finishes, furniture and lighting according to the approved concept and project budget. Selections are considered for their appearance, durability, maintenance requirements and suitability for the property.",
  },
  {
    title: "Detailed Drawings and Custom Joinery",
    image: IMG.joinery,
    text: "Where required, detailed design drawings and joinery specifications communicate dimensions, materials, finishes and construction requirements. This is particularly important for built-in wardrobes, kitchens, TV units, bespoke storage and other custom furniture.",
  },
  {
    title: "Installation and Interior Styling",
    image: IMG.approvals,
    text: "If execution is included in the project, the approved design can be coordinated with the relevant teams. This stage may involve joinery installation, furniture placement, lighting coordination, decorative elements and final styling, depending on the contract.",
  },
  {
    title: "Final Review and Handover",
    image: IMG.whyFitout,
    text: "The completed work is reviewed against the agreed project scope. Any outstanding items are identified and addressed before final handover.",
  },
];

const costRows = [
  ["Studio apartment", "Efficient space planning, multifunctional furniture, storage and lighting"],
  ["One-bedroom apartment", "Living and bedroom layouts, finishes and furniture selection"],
  ["Two- or three-bedroom apartment", "Multiple room concepts, coordinated materials and storage"],
  ["Penthouse", "Detailed planning, bespoke furniture, premium finishes and lighting"],
  ["Office", "Workstations, meeting rooms, reception, circulation and brand identity"],
];

const budgetFactors = [
  ["Property size", "Larger properties generally need more detailed design documentation, planning and coordination."],
  ["Joinery requirements", "Built-in wardrobes, kitchen cabinets, TV units and bespoke storage differ in materials, dimensions and manufacturing requirements."],
  ["Material selection", "Natural stone, porcelain, wood finishes, decorative surfaces and specialist materials can vary considerably in cost."],
  ["Furniture and lighting", "Furniture specifications, quantities, lighting selections and decorative elements influence the overall budget."],
  ["Design complexity", "Custom ceilings, feature walls, detailed cabinetry and integrated lighting can require additional design development."],
  ["Project scope", "Design-only services have different costs from projects that include procurement, manufacturing, installation and complete fit-out execution."],
];

const whyUs = [
  {
    title: "Design That Aligns to Your Property",
    image: IMG.whyPlanning,
    alt: "Property-specific interior design in Downtown Dubai",
    imgTitle: "Interior Design Planning Downtown Dubai",
    text: "Every commercial or residential space has different design requirements. Our team considers the available floor plan, the window views and positions, storage options and every tiny detail before creating the design.",
  },
  {
    title: "In-House Joinery and Project Capabilities",
    image: IMG.whyJoinery,
    alt: "In-house joinery and custom cabinetry for Dubai interiors",
    imgTitle: "Custom Joinery and Cabinetry Dubai",
    text: "Casa Kraft Interiors has its own joinery manufacturing facility and dedicated teams supporting different project activities. We have an in-house interior design, joinery, civil works, project management and approvals team. The exact responsibilities and deliverables are defined in the individual project agreement.",
  },
  {
    title: "Approved Contractor Credentials",
    image: IMG.whyFitout,
    alt: "Interior fit-out workmanship in Downtown Dubai",
    imgTitle: "Downtown Dubai Interior Fit-Out Quality",
    text: "Casa Kraft Interiors is approved by Dubai Municipality (DM) and Dubai Civil Defence (DCD) for relevant contractor activities. This helps us get involved in the required projects according to the guidelines laid down by the authorities. However, specific permissions will be based on the project itself.",
  },
  {
    title: "Project Experience and Client Feedback",
    image: IMG.whyExperience,
    alt: "Interior design project experience in Dubai",
    imgTitle: "Dubai Interior Design Project Experience",
    text: "We think that potential clients should have the ability to assess an interior design company based on real projects, good communication skills and client feedback. Our portfolio and client reviews will give you the chance to see how we design and the kind of projects we assist with.",
  },
];

/* Portfolio teasers – category labels only (no location claims) */
const portfolio = [
  {
    title: "Boulevard Point Penthouse",
    category: "Penthouse Interior Design",
    image: IMG.portfolioBoulevard,
    alt: "Boulevard Point Penthouse Luxury Interior Design Dubai",
    imgTitle: "Dubai Boulevard Point Penthouse Portfolio",
    link: "/boulevard-point-penthouse",
  },
  {
    title: "Taj Residence Apartment",
    category: "Apartment Interior Design",
    image: IMG.portfolioRajResidence,
    alt: "Residential apartment interior design project near Downtown Dubai",
    imgTitle: "Downtown Dubai Apartment Interior Portfolio",
    link: "/taj-residence-3-bedroom-dubai",
  },
  {
    title: "2 Bedroom Apartment Interior",
    category: "Apartment Interior Design",
    image: IMG.portfolioBedroomApt,
    alt: "Apartment interior design project in Dubai",
    imgTitle: "Dubai 2 Bedroom  Apartment Interior Design Portfolio",
    link: "/contemporary-2-bedroom-apartment",
  },
  {
    title: "Acacia 3 Bedrooms Apartment",
    category: "Apartment Interior Design",
    image: IMG.portfolioAcaciaApartment,
    alt: "Acacia 3 Bedrooms Apartment project near Downtown Dubai",
    imgTitle: "Acacia 3 Bedrooms Apartment project near Downtown Dubai",
    link:"/acacia-3-bedroom-apartment",
  },
];

/* NOTE: keep identical to the FAQ schema in layout.js */
const faqs = [
  {
    q: "How much does interior design cost in Downtown Dubai?",
    a: "Every interior design project cost is different because of variations in property size, design, number of rooms, material selections and other related choices. Design-only fees are different from full project costs, including design and build.",
  },
  {
    q: "How long does apartment interior design take?",
    a: "An average apartment interior design in Downtown may take around 2–4 weeks, while 3 to 4 bedroom apartments and penthouses may take 4–8 weeks or sometimes longer.",
  },
  {
    q: "What is included in an interior design package?",
    a: "An interior design package can include consultation, space planning, mood boards, concept development, 3D visualisation, material selection, furniture planning and design documentation. Custom joinery drawings and additional services depend on the agreed package and project requirements.",
  },
  {
    q: "Can you design an apartment with a Burj Khalifa or Dubai Fountain view?",
    a: "Yes. View-facing apartments can be designed around their window positions, natural light and main sightlines. Furniture placement, window treatments, lighting and colour selection should complement the view while maintaining comfortable and functional living areas.",
  },
  {
    q: "Do you provide 3D interior visualisation before execution?",
    a: "3D interior visualisation can be included in the agreed design scope. It helps property owners understand the proposed layout, furniture, materials, colours and lighting concepts before proceeding with the next project stage.",
  },
  {
    q: "Do you design short-term rental and holiday-home apartments?",
    a: "Casa Kraft Interiors can discuss interior design requirements for investment and rental properties, subject to the agreed scope. These projects may require practical furniture arrangements, durable materials, efficient storage and an attractive presentation suited to the intended occupants.",
  },
  {
    q: "Do you provide office interior design in Downtown Dubai?",
    a: "Yes. Casa Kraft Interiors provides office interior design services across Dubai. Depending on the project, the design can include reception areas, workstations, meeting rooms, private offices, lighting, furniture planning and material selection.",
  },
  {
    q: "What is the difference between interior design and interior fit-out?",
    a: "Interior design focuses on planning the space, developing concepts, selecting materials, specifying furniture and creating design documentation. Interior fit-out involves the physical implementation of the approved design, which may include construction, electrical and plumbing work, ceilings, flooring, joinery and installation. Some projects require both services.",
  },
  {
    q: "Do I need building approval for interior work in Downtown Dubai?",
    a: "Approval requirements depend on the type of work and the property's building management rules. Design consultation is different from physical alterations or fit-out activities, which may require building management, developer and authority approvals. The relevant requirements should be confirmed before work begins.",
  },
  {
    q: "Do you offer a free interior design consultation?",
    a: "Contact Casa Kraft Interiors to arrange an initial consultation and discuss your project requirements. Our team can understand your property, preferred style, budget and the services you may need.",
  },
];

/* ------------------------------------------------------------------ */
/*  SHARED UI (static – no animations)                                  */
/* ------------------------------------------------------------------ */
const sectionBase = "px-4 sm:px-8 lg:px-16 py-12 sm:py-16";
const card = "rounded-sm border border-[#2E2E2E] bg-[#181818] overflow-hidden shadow-lg transition-colors duration-300";
const h2Class = "text-white text-xl sm:text-2xl md:text-3xl font-play font-normal leading-tight tracking-wide";
const h3Class = "text-white font-play font-medium leading-snug";
const bodyText = "text-[#CFCFCF] font-play text-xs sm:text-sm leading-relaxed";

const btnPrimary =
  "inline-block bg-[#743e38] hover:bg-[#4e2825] text-white font-play px-8 py-3 rounded-sm text-center text-xs uppercase tracking-widest font-semibold shadow-lg transition duration-300";
const btnGhost =
  "inline-block border-2 border-white bg-transparent text-white hover:bg-white hover:text-black font-play px-8 py-3 rounded-sm text-center text-xs uppercase tracking-widest font-semibold transition duration-300";

function Eyebrow({ children }) {
  return (
    <span className="inline-flex items-center gap-3 text-[#743e38] font-play text-[11px] font-medium tracking-[0.25em] uppercase">
      <span className="h-px w-8 bg-[#743e38]" />
      {children}
    </span>
  );
}

/* Compact heading: title on the left, intro on the right (saves vertical space) */
function SplitHeading({ eyebrow, title, intro }) {
  return (
    <div className="grid lg:grid-cols-12 gap-4 lg:gap-10 items-end mb-8 sm:mb-10">
      <div className={intro ? "lg:col-span-5" : "lg:col-span-12"}>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 className={`mt-3 ${h2Class}`}>{title}</h2>
      </div>
      {intro && (
        <p className={`lg:col-span-7 ${bodyText} lg:border-l lg:border-[#2E2E2E] lg:pl-8`}>
          {intro}
        </p>
      )}
    </div>
  );
}

/* Static image block. Parent sets the size via className (aspect / height). */
function Photo({
  src,
  alt,
  className = "",
  sizes = "(min-width:1024px) 50vw, 100vw",
  badge,
  rounded = "rounded-sm",
  position = "relative",
  priority = false,
  title,
}) {
  return (
    <div className={`${position} overflow-hidden ${rounded} bg-[#181818] ${className}`}>
      <Image src={src} alt={alt} title={title} fill sizes={sizes} priority={priority} className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
      {badge && (
        <span className="absolute left-3 bottom-3 rounded-sm bg-[#743e38] px-3 py-1 text-[10px] sm:text-[11px] tracking-widest uppercase text-white font-play shadow-lg">
          {badge}
        </span>
      )}
    </div>
  );
}

function Tags({ items }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li
          key={t}
          className="rounded-sm border border-[#2E2E2E] bg-[#111111] px-3 py-1 text-xs text-[#CFCFCF] font-play"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

function CtaButtons({ className = "", primary = "Book a Free Consultation", ghost = "WhatsApp Our Team" }) {
  return (
    <div className={`flex flex-col sm:flex-row gap-3 ${className}`}>
      <Link href="/contact-us" className={btnPrimary}>
        {primary}
      </Link>
      <a href="https://wa.me/971586023677" target="_blank" rel="noopener noreferrer" className={btnGhost}>
        {ghost}
      </a>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  1. KEY FACTS + INTRO                                                */
/*  Key facts sit directly under the H1 (overlapping the hero) so the   */
/*  entity facts are high on the page and easy for Google / AI          */
/*  Overviews to extract as a bulleted list.                            */
/* ------------------------------------------------------------------ */
function OverviewSection() {
  return (
    <section className="relative bg-[#111111] px-4 sm:px-8 lg:px-16 pb-12 sm:pb-16 font-play">
      <div className="container mx-auto">
        {/* Key Facts */}
        <div className="relative z-30 -mt-20 sm:-mt-32 rounded-sm border border-[#2E2E2E] bg-[#181818]/95 backdrop-blur-lg p-6 sm:p-8 shadow-2xl">
          <Eyebrow>At a glance</Eyebrow>
          <h2 className={`mt-3 mb-6 ${h2Class}`}>
            Key Facts – Interior Design Company in Downtown Dubai
          </h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3 font-play text-xs sm:text-sm leading-relaxed border-t border-[#2E2E2E] pt-5">
            {keyFacts.map(([label, value]) => (
              <li key={label} className="flex items-start gap-2 text-[#CFCFCF]">
                <span aria-hidden="true" className="shrink-0 text-[#743e38]">✓</span>
                <span>
                  <strong className="text-white font-medium">{label}:</strong> {value}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Intro */}
        <div className="mt-12 sm:mt-16 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 relative">
            <Photo
              src={IMG.intro}
              alt="Luxury penthouse interior design in Downtown Dubai"
              title="Luxury Penthouse Interior Design Downtown Dubai"
              className="aspect-[4/3] lg:aspect-square"
              sizes="(min-width:1024px) 40vw, 100vw"
              badge="Downtown Dubai"
            />
            <Photo
              src={IMG.introSmall}
              alt="Contemporary apartment interior detail in Downtown Dubai"
              title="Downtown Dubai Apartment Interior Detail"
              position="absolute"
              className="hidden md:block -bottom-6 -right-6 w-40 aspect-square border-4 border-[#111111]"
              sizes="160px"
            />
          </div>

          <div className="lg:col-span-7">
            <h2 className={`mb-5 ${h2Class}`}>
              Interior Design for Apartments, Penthouses and Offices in Downtown
            </h2>
            <div className="space-y-4">
              <p className={bodyText}>
                The properties in Downtown have different architectural layouts, window views,
                material selections and design styles as compared to other areas of Dubai. Casa
                Kraft designs interiors by understanding the property, views, space and lifestyle
                of this area.
              </p>
              <p className={bodyText}>
                Casa Kraft Interiors is a Dubai Municipality (DM) and Dubai Civil Defence (DCD)
                approved{" "}
                <Link
                  href="/interior-design-dubai"
                  className="text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
                >
                  interior design and fit-out company
                </Link>
                . We have an experienced team of
                interior designers, joinery workers and separate project teams that help to keep
                the project smooth through every stage.
              </p>
              <p className={bodyText}>
                Whether you own a studio apartment near Dubai Opera, a family residence overlooking
                the Downtown skyline or a spacious penthouse, we develop interior concepts around
                your property&apos;s layout, preferences and budget.
              </p>
              <p className="text-[#F3F1EC] font-play text-xs sm:text-sm font-medium leading-relaxed">
                Planning an interior design project in Downtown Dubai? Speak with Casa Kraft
                Interiors about your requirements and arrange an initial consultation.
              </p>
            </div>
            <CtaButtons className="mt-7" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  2. SERVICES – compact card grid (2 wide + 3 narrow)                 */
/* ------------------------------------------------------------------ */
function ServicesSection() {
  return (
    <section className={`${sectionBase} bg-[#111111] border-t border-[#2E2E2E]`}>
      <div className="container mx-auto">
        <SplitHeading
          eyebrow="What we do"
          title="Our Interior Design Services in Downtown Dubai"
          intro="Casa Kraft Interiors provides its interior design services for all residential and commercial spaces. We completely understand the difference between commercial and residential interiors and their trends. We consider the functionality of each space alongside its appearance, helping clients make informed decisions about layouts, materials, furniture and design details."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-5">
          {services.map((s, i) => {
            const wide = i < 2;
            const span = wide ? "lg:col-span-3" : i === 4 ? "md:col-span-2 lg:col-span-2" : "lg:col-span-2";
            return (
              <article key={s.title} className={`${card} flex flex-col hover:border-[#743e38] ${span}`}>
                <Photo
                  src={s.image}
                  alt={s.alt}
                  title={s.imgTitle}
                  rounded="rounded-none"
                  className={wide ? "aspect-[16/8]" : "aspect-[16/9]"}
                  sizes={wide ? "(min-width:1024px) 50vw, (min-width:768px) 50vw, 100vw" : "(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"}
                  badge={`0${i + 1}`}
                />
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <h3 className={`${h3Class} text-lg mb-3`}>{s.title}</h3>
                  <div className="space-y-3">
                    {s.body.map((p, k) => (
                      <p key={k} className={bodyText}>
                        {p}
                      </p>
                    ))}
                  </div>
                  {s.tags && (
                    <div className="mt-4">
                      <p className="text-[#CFCFCF]/70 font-play text-[10px] sm:text-xs font-semibold uppercase tracking-widest mb-2">
                        {s.tagsIntro}
                      </p>
                      <Tags items={s.tags} />
                    </div>
                  )}
                  {s.links && (
                    <ul className="mt-auto pt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-[#2E2E2E]">
                      {s.links.map((l) => (
                        <li key={l.href} className="pt-4">
                          <Link
                            href={l.href}
                            className="inline-flex items-center gap-2 font-play text-xs sm:text-sm text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
                          >
                            {l.label}
                            <span aria-hidden="true">→</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  3. COMMUNITIES + VIEWS + MATERIALS                                  */
/* ------------------------------------------------------------------ */
function CommunitiesSection() {
  return (
    <section className={`${sectionBase} bg-[#111111] border-t border-[#2E2E2E]`}>
      <div className="container mx-auto">
        <SplitHeading
          eyebrow="Where we design"
          title="Interior Design for Downtown Dubai Communities"
          intro="Downtown is a mix of residential and commercial buildings with different architectural characteristics, apartment configurations and surrounding views."
        />

        <div className="grid md:grid-cols-3 gap-5">
          {communities.map((c) => (
            <article key={c.title} className={`${card} hover:border-[#743e38]`}>
              <Photo
                src={c.image}
                alt={c.alt}
                title={c.imgTitle}
                rounded="rounded-none"
                className="aspect-[16/10]"
                sizes="(min-width:768px) 33vw, 100vw"
              />
              <div className="p-5">
                <h3 className={`${h3Class} text-base sm:text-lg mb-2`}>{c.title}</h3>
                <p className={bodyText}>{c.text}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-5 mt-5">
          {/* Views */}
          <article className={`${card} grid sm:grid-cols-5`}>
            <Photo
              src={IMG.views}
              alt="Downtown Dubai apartment interior with Burj Khalifa and park views"
              title="Downtown Dubai Apartment with Burj Khalifa Views"
              rounded="rounded-none"
              className="aspect-[16/10] sm:aspect-auto sm:col-span-2 sm:min-h-[260px]"
              sizes="(min-width:1024px) 20vw, (min-width:640px) 40vw, 100vw"
              badge="Views"
            />
            <div className="p-5 sm:p-6 sm:col-span-3">
              <h3 className={`${h3Class} text-base sm:text-lg mb-3`}>
                Designing Around Burj Khalifa, Dubai Fountain and Park Views
              </h3>
              <p className={bodyText}>
                Properties around Burj Khalifa, Dubai Fountain and Park Views offer an important
                design opportunity. However, the view should influence the furniture layout rather
                than simply become a feature mentioned in the design brief. While planning
                apartments in these areas, we focus on window orientation, daylight views,
                artificial lighting requirements, and colour and material appearance under natural
                light.
              </p>
            </div>
          </article>

          {/* Materials */}
          <article className={`${card} grid sm:grid-cols-5`}>
            <Photo
              src={IMG.materials}
              alt="Materials and finishes for Downtown Dubai apartment interiors"
              title="Luxury Apartment Materials and Finishes"
              rounded="rounded-none"
              className="aspect-[16/10] sm:aspect-auto sm:col-span-2 sm:min-h-[260px]"
              sizes="(min-width:1024px) 20vw, (min-width:640px) 40vw, 100vw"
              badge="Materials"
            />
            <div className="p-5 sm:p-6 sm:col-span-3">
              <h3 className={`${h3Class} text-base sm:text-lg mb-3`}>
                Layouts and Materials for Downtown Apartments
              </h3>
              <p className={`${bodyText} mb-4`}>
                Material selection is a very crucial part. It should reflect the design direction
                of the space, maintenance and intended use. Porcelain, natural stone, engineered
                wood, textured wall finishes, decorative metal details and bespoke cabinetry –
                every aspect contributes to the overall look of the space.
              </p>
              <Tags items={materials} />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  4. PROCESS – 7 compact step cards + consultation tile               */
/* ------------------------------------------------------------------ */
function ProcessSection() {
  return (
    <section className={`${sectionBase} bg-[#111111] border-t border-[#2E2E2E]`}>
      <div className="container mx-auto">
        <SplitHeading
          eyebrow="7 stages"
          title="Our Interior Design Process in Downtown Dubai"
          intro="Casa Kraft Interiors follows a structured design process to help property owners understand each stage, from the initial consultation to design development and final coordination."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <ol className="contents">
            {processSteps.map((s, i) => (
              <li
                key={s.title}
                className={`${card} group relative flex flex-col hover:border-[#743e38]`}
              >
                {/* Hover image – decorative (same images appear elsewhere on the page) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                >
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                    className="object-cover scale-105 transition-transform duration-700 group-hover:scale-100"
                  />
                  <div className="absolute inset-0 bg-black/75" />
                </div>
                <div className="relative z-10 p-5">
                  <h3 className={`${h3Class} text-sm sm:text-base mb-2`}>
                    Step {i + 1}: {s.title}
                  </h3>
                  <p className="text-[#CFCFCF] font-play text-xs sm:text-sm leading-relaxed">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* Consultation tile completes the 4-column grid */}
          <div className="relative rounded-sm overflow-hidden border border-[#2E2E2E] bg-[#2E2E2E] shadow-lg">
            <Image
              src={IMG.consultation}
              alt="Interior design consultation for Downtown Dubai properties"
              title="Interior Design Consultation Downtown Dubai"
              fill
              sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/60" />
            <div className="relative z-10 h-full flex flex-col justify-end p-6">
              <p className="font-play text-4xl sm:text-5xl font-bold text-white leading-none">07</p>
              <p className="font-play text-neutral-200 mt-2 mb-5 text-xs uppercase tracking-widest leading-relaxed">
                7 stages, from initial consultation to final handover.
              </p>
              <Link href="/contact-us" className={btnPrimary}>
                Book a Free Consultation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  5. APPROVALS                                                        */
/* ------------------------------------------------------------------ */
function ApprovalsSection() {
  return (
    <section className={`${sectionBase} bg-[#111111] border-t border-[#2E2E2E]`}>
      <div className="container mx-auto grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
        <div className="lg:col-span-5">
          <Photo
            src={IMG.approvals}
            alt="Interior fit-out project in Downtown Dubai"
            title="Downtown Dubai Interior Fit-Out"
            className="aspect-[16/10]"
            sizes="(min-width:1024px) 40vw, 100vw"
            badge="DM & DCD approved"
          />
        </div>
        <div className="lg:col-span-7">
          <Eyebrow>Approvals</Eyebrow>
          <h2 className={`mt-3 mb-5 ${h2Class}`}>Building and Developer Approvals</h2>
          <div className="space-y-4">
            <p className={bodyText}>
              Interior design development and physical fit-out processes are not the same.
              Design-only services mostly do not require approvals like construction, renovations
              or installation work.
            </p>
            <p className={bodyText}>
              Where physical work is proposed in Downtown Dubai, we need to obtain several
              approvals from the relevant building management, developer procedures and authority
              approvals according to the scope of work. Casa Kraft manages all these things
              without dragging their clients into trouble.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  6. COST – intro, table and budget factors side by side              */
/* ------------------------------------------------------------------ */
function CostSection() {
  return (
    <section className={`${sectionBase} bg-[#111111] border-t border-[#2E2E2E]`}>
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <Eyebrow>Pricing</Eyebrow>
            <h2 className={`mt-3 mb-5 ${h2Class}`}>Interior Design Cost in Downtown Dubai</h2>
            <div className="space-y-4">
              <p className={bodyText}>
                The cost of interior design in Downtown Dubai depends on the property size, number
                of rooms, design complexity and services included in the project.
              </p>
              <p className={bodyText}>
                A studio apartment requiring furniture planning and a coordinated colour scheme has
                different design requirements from a large penthouse involving bespoke joinery,
                detailed 3D visualisation and multiple material specifications.
              </p>
              <p className="text-[#F3F1EC] font-play text-xs sm:text-sm font-medium leading-relaxed">
                For this reason, interior design fees should be assessed against the actual scope
                rather than a single price applied to every property.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <Photo
              src={IMG.cost}
              alt="Interior design cost for Downtown Dubai apartments"
              title="Interior Design Cost Downtown Dubai"
              className="aspect-[16/10]"
              sizes="(min-width:1024px) 40vw, 100vw"
              badge="Scope-based pricing"
            />
          </div>
        </div>

        <div className="mt-10 sm:mt-12 grid lg:grid-cols-12 gap-8">
          {/* Table */}
          <div className="lg:col-span-5">
            <h3 className={`${h3Class} text-lg sm:text-xl mb-4`}>
              Design Fees and Budget Considerations by Property Type
            </h3>
            <div className="overflow-x-auto rounded-sm border border-[#2E2E2E]">
              <table className="w-full min-w-[420px] text-left border-collapse font-play text-xs sm:text-sm text-[#CFCFCF]">
                <thead>
                  <tr className="bg-[#222222] text-white font-play border-b border-[#2E2E2E]">
                    <th scope="col" className="px-4 py-3 w-2/5 border-r border-[#2E2E2E] font-medium">Property type</th>
                    <th scope="col" className="px-4 py-3 font-medium">Main design considerations</th>
                  </tr>
                </thead>
                <tbody>
                  {costRows.map(([type, note], i) => (
                    <tr
                      key={type}
                      className={`${i % 2 === 0 ? "bg-[#181818]" : "bg-[#111111]"} border-t border-[#2E2E2E] hover:bg-[#222222]/50 transition-colors`}
                    >
                      <th scope="row" className="px-4 py-3 text-white font-medium align-top border-r border-[#2E2E2E]">
                        {type}
                      </th>
                      <td className="px-4 py-3 text-[#CFCFCF]">{note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Budget factors */}
          <div className="lg:col-span-7">
            <h3 className={`${h3Class} text-lg sm:text-xl mb-4`}>
              What Affects Your Interior Design Budget?
            </h3>
            <ul className="grid sm:grid-cols-2 gap-3">
              {budgetFactors.map(([title, text], i) => (
                <li
                  key={title}
                  className="flex gap-4 rounded-sm border border-[#2E2E2E] bg-[#181818] p-4 hover:border-[#743e38] transition-colors duration-300"
                >
                  <span className="font-play text-2xl font-bold text-[#743e38] leading-none">0{i + 1}</span>
                  <div>
                    <h4 className="text-white font-play font-semibold text-sm mb-1">{title}</h4>
                    <p className="text-[#CFCFCF] font-play text-xs sm:text-sm leading-relaxed">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="text-[#CFCFCF] font-play text-xs sm:text-sm italic mt-4">
              A clear brief and agreed budget help prioritise the elements that will have the
              greatest impact on the final interior.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  7. WHY US – 2×2 horizontal cards                                    */
/* ------------------------------------------------------------------ */
function WhySection() {
  return (
    <section className={`${sectionBase} bg-[#111111] border-t border-[#2E2E2E]`}>
      <div className="container mx-auto">
        <SplitHeading
          eyebrow="Why Casa Kraft"
          title="Why Choose Casa Kraft Interiors for Downtown Dubai?"
          intro="Choosing an interior design company in Downtown Dubai requires more than just choosing one that can select luxury furniture and materials for you. You should pick a team that understands your needs and comes up with a visually appealing and practical design."
        />
        <div className="grid lg:grid-cols-2 gap-5">
          {whyUs.map((w) => (
            <article key={w.title} className={`${card} grid sm:grid-cols-5 hover:border-[#743e38]`}>
              <Photo
                src={w.image}
                alt={w.alt}
                title={w.imgTitle}
                rounded="rounded-none"
                className="aspect-[16/10] sm:aspect-auto sm:col-span-2 sm:min-h-[220px]"
                sizes="(min-width:1024px) 20vw, (min-width:640px) 40vw, 100vw"
              />
              <div className="p-5 sm:p-6 sm:col-span-3">
                <h3 className={`${h3Class} text-base sm:text-lg mb-2`}>{w.title}</h3>
                <p className={bodyText}>{w.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  8. PORTFOLIO                                                        */
/* ------------------------------------------------------------------ */
function PortfolioSection() {
  return (
    <section className={`${sectionBase} bg-[#111111] border-t border-[#2E2E2E]`}>
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8 sm:mb-10">
          <div>
            <Eyebrow>Portfolio</Eyebrow>
            <h2 className={`mt-3 ${h2Class}`}>Explore Our Interior Design Projects</h2>
          </div>
          <Link href="/gallery" className={btnGhost}>
            View All Projects
          </Link>
        </div>

        {/*
          TODO (content): INSERT GENUINE CASA KRAFT PROJECT CASE STUDIES HERE
          For each project, include:
          - Actual property location
          - Apartment, penthouse or commercial property type
          - Property size, where available
          - Client's design requirements
          - Design solution and materials
          - Original project photographs
          - Actual project scope and completion details

          TODO (content): INSERT VERIFIED GOOGLE CUSTOMER REVIEWS HERE
          (only real, verifiable reviews – do not publish placeholder or invented testimonials)
        */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {portfolio.map((p) => (
            <Link key={p.title} href={p.link} className="block">
              <div className="group relative h-56 sm:h-64 overflow-hidden rounded-sm border border-[#2E2E2E] hover:border-[#743e38] transition-colors duration-300 shadow-lg">
                <Image
                  src={p.image}
                  alt={p.alt}
                  title={p.imgTitle}
                  fill
                  sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-5 text-white">
                  <h3 className="text-base sm:text-lg font-play font-medium mb-1 group-hover:text-[#F3F1EC]">{p.title}</h3>
                  <p className="text-[10px] sm:text-xs uppercase tracking-widest text-[#CFCFCF] font-play">{p.category}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  9. FAQ – native <details>, no JS, answers present in HTML           */
/* ------------------------------------------------------------------ */
function FaqSection() {
  return (
    <section className={`${sectionBase} bg-[#111111] border-t border-[#2E2E2E]`}>
      <div className="container mx-auto grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-4 lg:sticky lg:top-28">
          <Eyebrow>FAQs</Eyebrow>
          <h2 className={`mt-3 mb-6 ${h2Class}`}>
            Frequently Asked Questions About Interior Design in Downtown Dubai
          </h2>
          <Photo
            src={IMG.faq}
            alt="Interior design FAQs for Downtown Dubai properties"
            title="Downtown Dubai Interior Design FAQs"
            className="hidden lg:block aspect-[4/3]"
            sizes="33vw"
            badge="Your questions"
          />
        </div>

        <div className="lg:col-span-8 space-y-3">
          {faqs.map((f, i) => (
            <details
              key={f.q}
              open={i === 0}
              className="group rounded-sm border border-[#2E2E2E] bg-[#111111] hover:border-[#743e38] open:border-[#743e38] open:bg-[#181818] transition-colors duration-300"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                <h3 className="text-white font-play font-medium text-xs sm:text-sm leading-snug group-hover:text-[#F3F1EC]">
                  {f.q}
                </h3>
                <span aria-hidden="true" className="shrink-0 text-xl leading-none text-[#743e38] transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-[#CFCFCF] font-play text-xs sm:text-sm leading-relaxed">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  10. CONTACT                                                         */
/* ------------------------------------------------------------------ */
function ContactSection() {
  return (
    <section className="relative overflow-hidden border-t border-[#2E2E2E] font-play">
      <Image
        src={IMG.cta}
        alt="Book your interior design consultation in Downtown Dubai"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[#111111]/85" />
      <div className="relative z-10 px-4 sm:px-8 lg:px-16 py-14 sm:py-20">
        <div className="container mx-auto grid lg:grid-cols-5 gap-10 items-center">
          <div className="lg:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#743e38] font-medium mb-2">
              Get In Touch
            </p>
            <h2 className="text-white text-2xl sm:text-[34px] md:text-[40px] font-play font-normal leading-[1.2] tracking-[-0.02em] mb-5">
              Book Your Interior Design Consultation in Downtown Dubai
            </h2>
            <p className="text-white font-play text-base sm:text-lg mb-4">
              Planning to redesign your apartment, penthouse or office in Downtown Dubai?
            </p>
            <p className="text-[#CFCFCF] font-play text-xs sm:text-sm leading-relaxed mb-4">
              Casa Kraft Interiors can help you develop an interior design concept around your
              property&apos;s layout, lifestyle requirements and budget. From initial space
              planning and 3D visualisation to custom joinery and furniture coordination, our team
              can discuss the services suited to your project.
            </p>
            <p className="text-[#CFCFCF] font-play text-xs sm:text-sm leading-relaxed mb-7">
              Get in touch to arrange an initial consultation and take the first step towards a
              more functional and thoughtfully designed space.
            </p>
            <CtaButtons
              primary="Book Your Free Interior Design Consultation"
              ghost="Discuss Your Downtown Dubai Project"
            />
          </div>

          <address className="lg:col-span-2 not-italic rounded-sm border border-[#2E2E2E] bg-[#181818]/95 backdrop-blur-lg shadow-2xl p-6 sm:p-7 font-play text-xs sm:text-sm text-[#CFCFCF] space-y-4">
            <p className="font-play text-white text-lg font-medium border-b border-[#2E2E2E] pb-3">Casa Kraft Interiors</p>
            <p>
              <span className="block text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-[#CFCFCF]/60 mb-0.5">Showroom</span>
              The Curve Building, Showroom G11, Sheikh Zayed Service Road, Al Quoz 3, Dubai, UAE.
            </p>
            <p>
              <span className="block text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-[#CFCFCF]/60 mb-0.5">Mobile / WhatsApp</span>
              <a href="tel:+971586023677" className="text-[#F3F1EC] hover:text-[#743e38] transition-colors duration-300">+971 58 602 3677</a>
            </p>
            <p>
              <span className="block text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-[#CFCFCF]/60 mb-0.5">Landline</span>
              <a href="tel:+97144208855" className="text-[#F3F1EC] hover:text-[#743e38] transition-colors duration-300">+971 4 420 8855</a>
            </p>
            <p>
              <span className="block text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-[#CFCFCF]/60 mb-0.5">Website</span>
              <a href="https://casakraftinteriors.ae/" className="text-[#F3F1EC] hover:text-[#743e38] transition-colors duration-300">
                https://casakraftinteriors.ae/
              </a>
            </p>
          </address>
        </div>

        <p className="container mx-auto mt-10 text-center text-[#CFCFCF] text-xs sm:text-sm font-play">
          Looking for design and execution services? Explore our separate{" "}
          <a
            href="/renovation-dubai/"
            className="text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300"
          >
            Interior Renovation Services in Dubai
          </a>{" "}
          to understand the additional solutions available.
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  PAGE BODY                                                           */
/* ------------------------------------------------------------------ */
const PProjects = () => {
  return (
    <>
      <OverviewSection />
      <ServicesSection />
      <CommunitiesSection />
      <ProcessSection />
      <ApprovalsSection />
      <CostSection />
      <WhySection />
      <PortfolioSection />
      <FaqSection />
      <ContactSection />
    </>
  );
};

export default PProjects;