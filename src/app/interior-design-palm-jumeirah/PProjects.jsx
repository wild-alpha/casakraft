import Image from "next/image";
import Link from "next/link";

/* IMAGES: current files, swap paths here */
const IMG = {
  intro: "/images/palm-jumeirah-interior-detail-travertine-walnut.png",
  penthouseCard: "/images/palm-jumeirah-penthouse-interior-design.png",
  apartment: "/images/palm-jumeirah-apartment-interior-design.png",
  office: "/images/palm-jumeirah-office-interior-design.png",
  joinery: "/images/palm-jumeirah-bespoke-joinery-custom-furniture.png",
  restaurant: "/images/palm-jumeirah-restaurant-interior-design.png",
  villaCard: "/images/palm-jumeirah-villa-interior-design-dubai.webp",
  villa: "/images/palm-jumeirah-villa-renovation-interior.png",
  towers: "/images/palm-jumeirah-apartment-interior-sea-view.png",
  fitout: "/images/palm-jumeirah-turnkey-interior-fitout.png",
  factory: "/images/palm-jumeirah-custom-kitchen-joinery.png",
  coastal: "/images/palm-jumeirah-coastal-interior-materials.png",
  outdoor: "/images/palm-jumeirah-outdoor-living-terrace-design.png",
  cost: "/images/palm-jumeirah-interior-design-cost-material-selection.png",
  why: "/images/palm-jumeirah-interior-fitout-quality-craftsmanship.png",
  process: "/images/palm-jumeirah-interior-design-consultation.png",
  faq: "/images/palm-jumeirah-home-interior-faq.png",
  cta: "/images/palm-jumeirah-home-design-consultation-cta.png",
};

/* ALT TEXT: from the image optimization file */
const ALT = {
  intro: "Travertine and smoked walnut interior detailing in a Palm Jumeirah residence",
  penthouseCard: "Palm Jumeirah penthouse living room with panoramic sea-facing glazing",
  apartment: "Open-plan Palm Jumeirah apartment living and dining interior",
  office: "Contemporary private office interior with warm walnut finishes in Palm Jumeirah",
  joinery: "Bespoke smoked walnut kitchen joinery with an ivory stone island in Palm Jumeirah",
  restaurant: "Contemporary Palm Jumeirah restaurant interior with curved banquette seating",
  villaCard: "Contemporary villa living room with garden access in Palm Jumeirah",
  villa: "Renovated Palm Jumeirah villa interior with connected living and dining spaces",
  towers: "Palm Jumeirah apartment living room overlooking the Arabian Gulf",
  fitout: "Completed turnkey interior fit-out in a Palm Jumeirah apartment",
  factory: "Custom kitchen cabinetry and travertine island in a Palm Jumeirah home",
  coastal: "Coastal-resilient interior material samples for Palm Jumeirah homes",
  outdoor: "Palm Jumeirah villa terrace with shaded outdoor seating and pool",
  cost: "Interior design material samples and floor plan for a Palm Jumeirah home",
  why: "Precision walnut joinery and stone finishing in a Palm Jumeirah interior",
  process: "Interior design consultation reviewing floor plans and material samples for a Palm Jumeirah home",
  faq: "Calm contemporary Palm Jumeirah apartment interior with warm natural finishes",
  cta: "Welcoming Palm Jumeirah villa living room opening onto a private terrace",
};

/* Keep FAQs and process steps identical to the copy in layout.js */
const processSteps = [
  { title: "Consultation", text: "A call or a showroom meeting where we talk through your brief, how you live, your budget and your timing." },
  { title: "Site survey", text: "We measure the property, check the existing MEP and note the building or community rules that apply." },
  { title: "Design", text: "You get layouts, a materials board and 3D visuals, and we revise them until they're right." },
  { title: "Quotation", text: "An itemised BOQ that lists the design, civil works, MEP, joinery and approvals as separate lines. There are no lump-sum surprises." },
  { title: "Approvals", text: "We prepare the drawings and handle the Nakheel NOC, the Trakhees permit, DCD and building management." },
  { title: "Execution", text: "Civil and MEP works run on site while your joinery is made in our factory. You get weekly progress reports." },
  { title: "Handover", text: "We snag the property, deep clean it and walk you through it, then hand over the as-built drawings and warranty documents." },
];

const faqs = [
  { q: "How much does interior design cost in Palm Jumeirah?", a: "It depends on the property size, how much work is involved, the materials and the amount of joinery. A cosmetic apartment refresh is at the lower end. A full Signature Villa renovation with new MEP and custom joinery is at the top. We give you a fixed, itemised quotation after the site survey." },
  { q: "How long does a villa renovation in Palm Jumeirah take?", a: "Approvals usually come first and can take several weeks. After that, a cosmetic villa refresh is a matter of weeks on site. A full renovation with layout changes, new MEP and joinery usually takes a few months. You get a written programme with your quotation." },
  { q: "Do I need a Nakheel NOC to renovate on Palm Jumeirah?", a: "Yes, for anything beyond basic cosmetic work. Changes to the layout, MEP, structure, facade or outdoor areas need a Nakheel modification NOC. After that, the Nakheel-stamped drawings go to Trakhees for the building permit. We prepare and submit both for you." },
  { q: "Who issues building permits on Palm Jumeirah, Trakhees or Dubai Municipality?", a: "On Palm Jumeirah, Trakhees issues building permits, not Dubai Municipality. Dubai Civil Defence also reviews the work if fire or life-safety systems are affected." },
  { q: "Do you offer turnkey renovation in Palm Jumeirah?", a: "Yes. We handle the design, approvals, civil works, MEP, joinery, installation and handover under one contract. You deal with one project manager throughout." },
  { q: "Can I hire you for interior design only?", a: "Yes. We can provide layouts, 3D visuals, material specifications and a furniture plan for your own contractor to build from. Most clients choose turnkey so the design is built exactly as drawn." },
  { q: "Do you work in Shoreline, Golden Mile and other Palm towers?", a: "Yes. We regularly work under building management rules on the trunk, including fixed working hours, lift bookings, noise limits and protection of common areas. We get the building approvals before work starts." },
  { q: "Which materials work best in a beachfront home?", a: "Use marine-grade 316 stainless steel or PVD-coated metal fittings, and moisture-resistant boards for joinery. Choose porcelain or sealed stone floors and UV-stable, solution-dyed fabrics. Standard materials corrode, swell or fade quickly in the Palm's salt air and humidity." },
  { q: "Can you manage the project while I'm abroad?", a: "Yes. Many Palm Jumeirah owners live overseas. You get design reviews over video call, digital approvals for the drawings and samples, and weekly photo and video progress reports from your project manager." },
  { q: "Can you supply furniture as well?", a: "Yes. We make custom furniture in our own factory and can also source loose furniture, lighting and accessories. Your home is handed over fully furnished and ready to live in or rent." },
];

/* CONTENT */
const keyFacts = [
  ["Experience", "8+ years designing and building interiors in Dubai"],
  ["Track record", "200+ residential projects and 50+ commercial fit-outs"],
  ["Licences", "Approved contractor with Dubai Municipality (DM) and Dubai Civil Defence (DCD)"],
  ["Approvals", "In-house team for Nakheel NOCs, Trakhees permits and DCD submissions"],
  ["Production", "Our own joinery factory makes kitchens, wardrobes, wall panels and furniture"],
  ["Teams", "In-house designers, civil works crews, decoration team and project managers"],
  ["Property types", "Villas, Garden Homes, townhouses, apartments and penthouses"],
  ["Showroom", "The Curve Building, Showroom G11, Sheikh Zayed Service Road, Al Quoz 3, Dubai"],
];

const services = [
  { title: "Villa Interior Design", text: "Layouts, extensions, finishes, lighting and furniture for Signature Villas, Garden Homes and Canal Cove townhouses.", image: IMG.villaCard, alt: ALT.villaCard, href: "/villa-interior-design-palm-jumeirah", link: "Villa Interior Design Palm Jumeirah" },
  { title: "Apartment Interior Design", text: "Layout changes, kitchens, bathrooms and storage for trunk and Crescent apartments.", image: IMG.apartment, alt: ALT.apartment, href: "/apartment-design-palm-jumeirah", link: "Apartment Design Palm Jumeirah" },
  { title: "Penthouse Interior Design", text: "Double-height living rooms, terraces and large open-plan spaces.", image: IMG.penthouseCard, alt: ALT.penthouseCard, href: "/penthouse-interior-design-palm-jumeirah", link: "Penthouse Interior Design Palm Jumeirah" },
  { title: "Office Interior Design", text: "Workspaces and offices on the Palm.", image: IMG.office, alt: ALT.office, href: "/office-interior-design-palm-jumeirah", link: "Office Interior Design Palm Jumeirah" },
  { title: "Restaurant Interior Design", text: "Restaurants, cafes and lounges, built to the authority fit-out rules.", image: IMG.restaurant, alt: ALT.restaurant, href: "/restaurant-interior-palm-jumeirah", link: "Restaurant Interior Palm Jumeirah" },
  { title: "Joinery and Custom Furniture", text: "Kitchens, wardrobes, wall panelling and loose furniture made in our own factory.", image: IMG.joinery, alt: ALT.joinery, href: "/custom-furniture-joinery-dubai", link: "See Bespoke Joinery" },
];

const villaTypes = [
  { title: "Signature Villas Interior Design", text: "Signature Villas are among the largest homes on the island. With private beaches and big plots, they suit luxury villa interior design in Palm Jumeirah on a full scale. Typical jobs include:", list: ["Double-height entrances and formal living rooms", "Show kitchens with a separate back kitchen", "Master suites with walk-in dressing rooms", "Indoor spaces that open straight onto the pool deck and beach"] },
  { title: "Garden Homes Villa Renovation", text: "Garden Homes were built in a few set styles, and many owners now want something more current. Our Garden Homes villa renovation work often removes dated arches and heavy cornicing. We replace them with clean ceilings, better lighting and joinery that fits each room properly." },
  { title: "Canal Cove Interior Design", text: "Canal Cove townhouses are more compact, so every square metre has to work. Our Canal Cove interior design plans include built-in storage under the stairs, open kitchens and bedrooms that also serve as studies." },
];

const rooms = [
  ["Living and dining", "Remove walls, add lighting design, use large-format porcelain or stone floors and frame the views"],
  ["Majlis", "Plan a formal guest area with its own entrance, acoustic wall panels and custom seating"],
  ["Kitchen", "Custom kitchen design in Palm Jumeirah villas: islands, pantry walls and a separate service kitchen"],
  ["Bedrooms", "Fit wardrobes, headboard walls and blackout and sheer curtain systems"],
  ["Bathrooms", "Strip back to the screed, renew the waterproofing, fit new sanitaryware and add walk-in showers"],
];

const buildings = [
  ["Shoreline Apartments", "Shoreline apartment interior design: open up the kitchen, replace dated bathrooms and add proper built-in storage"],
  ["Golden Mile", "Brighter living spaces, new flooring and modern joinery throughout"],
  ["Oceana", "Layouts that face the sea view, with hotel-style bedrooms and en-suites"],
  ["Tiara Residences", "Fresh finishes, smart lighting and furniture packages that are ready to rent"],
  ["Serenia Living", "Personalised upgrades to newer units: feature walls, custom wardrobes and loose furniture"],
];

const fitoutScope = [
  ["Civil works", "demolition, new partitions, screeding, waterproofing and ceilings"],
  ["MEP coordination", "AC upgrades, rewiring, lighting circuits, plumbing and drainage"],
  ["Finishes", "flooring, wall cladding, stone, tiling and paint"],
  ["Joinery", "kitchens, wardrobes and doors made in our own factory"],
  ["Installation and handover", "snagging, a deep clean, as-built documents and a walkthrough"],
];

const coastal = [
  ["Salt air corroding handles, hinges and fixings", "Marine-grade materials: 316 stainless steel, PVD-coated brassware and marine-grade powder-coated aluminium"],
  ["Humidity swelling cabinets and doors", "Humidity-resistant materials: moisture-resistant boards, marine plywood near wet areas and sealed edges on all joinery"],
  ["Sun fading floors and fabrics", "UV-protective glazing film, solution-dyed fabrics, and porcelain or sealed stone instead of soft timber near windows"],
  ["Glare and heat through large glazing", "Motorised blinds, layered sheers and blackout curtains, plus lighting planned around daylight"],
  ["Sand and grit tracked indoors", "Hard-wearing floors at beach and pool entrances, plus a proper boot or shower area"],
  ["Damp, stale air in closed-up homes", "AC with dehumidification, plus ventilated wardrobes and cabinets"],
];

const outdoor = ["Shade structures and pergolas", "Outdoor kitchens and BBQ stations", "Weatherproof lounge furniture and lighting", "Planting that copes with the salt and the heat"];

const costDrivers = [
  ["Size and property type", "A Canal Cove townhouse and a Signature Villa can differ by several times in floor area"],
  ["Depth of work", "Cosmetic finishes cost far less than moving walls, new MEP or structural changes"],
  ["Materials", "Imported stone, marine-grade metals and solid timber add to the cost but last longer"],
  ["Joinery content", "Kitchens, wardrobes and wall panelling are often the largest single line in the budget"],
  ["Approvals", "Villa works need a Nakheel NOC and a Trakhees permit, and some need DCD as well"],
];

const whyUs = [
  ["Licensed for the work", "Casa Kraft Interiors is a DM and DCD approved contractor in Dubai, so the approvals are submitted in our name."],
  ["Approvals handled in-house", "We have a dedicated team that manages Nakheel, Trakhees, DCD and other building submissions."],
  ["Our own joinery factory", "Joinery is made in-house, so we control the quality and finish of every cabinet and wardrobe."],
  ["In-house trades", "Our design, civil works and decoration teams all work under one contract, so you don't need multiple contractors."],
  ["One project manager", "A single contact who sends weekly updates with photos, which is useful if you live abroad."],
  ["Experience", "8+ years, 200+ residential projects and 50+ commercial fit-outs in Dubai."],
];

const questions = [
  "Who submits the Nakheel NOC and the Trakhees permit, and in whose name?",
  "Is the joinery made in-house or sent to an outside workshop?",
  "Can I see a finished project on the Palm, not only renders?",
  "Which metals and boards do you specify for salt air and humidity?",
  "Who is my single point of contact once work starts on site?",
];

const portfolio = [
  { title: "Boulevard Point Penthouse", category: "Penthouse Interior Design", image: "/images/boulevard-5.png", href: "/boulevard-point-penthouse" },
  { title: "Taj Residence Apartment", category: "Apartment Interior Design", image: "/images/trd-2.png", href: "/taj-residence-3-bedroom-dubai" },
  { title: "2 Bedroom Apartment Interior", category: "Apartment Interior Design", image: "/images/ca-7.png", href: "/contemporary-2-bedroom-apartment" },
  { title: "Acacia 3 Bedroom Apartment", category: "Apartment Interior Design", image: "/images/acacia-6.png", href: "/acacia-3-bedroom-apartment" },
];

/* SHARED UI (static, no animations) */
const h2 = "text-white text-xl sm:text-2xl md:text-3xl font-play leading-tight";
const h3 = "text-white font-play font-medium text-base sm:text-lg leading-snug";
const body = "text-[#CFCFCF] font-play text-sm leading-relaxed";
const card = "rounded-sm border border-[#2E2E2E] bg-[#181818] overflow-hidden";
const link = "text-[#F3F1EC] underline underline-offset-4 hover:text-[#b98877]";
const btn = "inline-block bg-[#743e38] hover:bg-[#4e2825] text-white font-play px-6 py-3 rounded-sm text-center text-xs uppercase tracking-widest font-semibold";
const btnGhost = "inline-block border border-white text-white hover:bg-white hover:text-black font-play px-6 py-3 rounded-sm text-center text-xs uppercase tracking-widest font-semibold";

function Section({ children, alt = false, id }) {
  return (
    <section id={id} className={`px-4 sm:px-8 lg:px-16 py-10 sm:py-12 border-t border-[#2E2E2E] ${alt ? "bg-[#161616]" : "bg-[#111111]"}`}>
      <div className="container mx-auto">{children}</div>
    </section>
  );
}

function Photo({ src, alt, className = "", sizes = "(min-width:1024px) 42vw, 100vw" }) {
  return (
    <div className={`relative overflow-hidden rounded-sm ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}

/* Text beside an image. The image stretches to the text height, so no empty gaps. */
function Split({ image, alt, reverse = false, children }) {
  return (
    <div className="grid lg:grid-cols-12 gap-6 lg:gap-10">
      <div className="lg:col-span-7 min-w-0">{children}</div>
      <Photo src={image} alt={alt} className={`aspect-[16/9] lg:aspect-auto lg:min-h-[260px] lg:col-span-5 ${reverse ? "lg:order-first" : ""}`} />
    </div>
  );
}

function Table({ head, rows }) {
  return (
    <div className="overflow-x-auto rounded-sm border border-[#2E2E2E]">
      <table className="w-full text-left border-collapse font-play text-xs sm:text-sm text-[#CFCFCF]">
        <thead>
          <tr className="bg-[#222222] text-white">
            {head.map((h) => (
              <th key={h} scope="col" className="px-3 sm:px-4 py-2.5 font-medium">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([a, b]) => (
            <tr key={a} className="border-t border-[#2E2E2E]">
              <th scope="row" className="px-3 sm:px-4 py-2.5 w-1/3 align-top text-white font-medium">{a}</th>
              <td className="px-3 sm:px-4 py-2.5">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Bullets({ items, className = "" }) {
  return (
    <ul className={`space-y-1.5 ${body} ${className}`}>
      {items.map((t) => (
        <li key={t} className="flex gap-2">
          <span aria-hidden="true" className="text-[#b98877]">▪</span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

/* 1. INTRO + KEY FACTS (directly after the H1 and opening paragraph) */
function Overview() {
  return (
    <Section>
      <div className="grid lg:grid-cols-12 gap-6 lg:gap-10">
        <div className="lg:col-span-6 flex flex-col gap-4">
          <p className={body}>
            Our in-house team handles the concept, 3D visuals, the Nakheel NOC, civil works, MEP
            coordination and installation. All joinery is prepared in our own joinery factory, so you
            don&apos;t need to contact any outside sub-contractor, and it helps optimise your budget.
          </p>
          <p className={body}>
            Casa Kraft Interior Design &amp; Fit-out has been working for more than 8 years. If
            you&apos;re looking for an <Link href="/" className={link}>interior design company in Dubai</Link> with
            experience of the island, book a consultation with us. We will visit your property, take
            measurements and plan budgets.
          </p>
          <Photo src={IMG.intro} alt={ALT.intro} className="flex-1 min-h-[200px]" />
        </div>
        <div className={`${card} lg:col-span-6 p-5 sm:p-6`}>
          <h2 className={`${h3} mb-4`}>Key Facts: Casa Kraft, Interior Design Company in Palm Jumeirah, Dubai</h2>
          <ul className="list-disc pl-5 marker:text-[#b98877] divide-y divide-[#2E2E2E]">
            {keyFacts.map(([label, value]) => (
              <li key={label} className={`${body} py-2.5`}>
                <strong className="text-[#caa193] font-medium">{label}:</strong> {value}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

/* 2. SERVICE CARDS: compact 3 x 2 grid */
function Services() {
  return (
    <Section alt>
      <h2 className={h2}>Interior Design Services in Palm Jumeirah</h2>
      <p className={`${body} mt-3 mb-6 max-w-5xl`}>
        We have a complete team of designers, contractors and joinery workers. One team takes on the
        whole job, so you won&apos;t need to manage a designer, a contractor and a joinery workshop
        separately. As interior designers in Palm Jumeirah, we can take on a single room, a full
        apartment or a complete villa rebuild. You can hire us for the design only or for the full
        turnkey delivery.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((s) => (
          <article key={s.title} className={`${card} flex flex-col hover:border-[#743e38]`}>
            <Photo src={s.image} alt={s.alt} className="h-36 !rounded-none" sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" />
            <div className="p-4 flex-1 flex flex-col">
              <h3 className={h3}>{s.title}</h3>
              <p className={`${body} mt-1.5 mb-3`}>{s.text}</p>
              <Link href={s.href} className={`mt-auto font-play text-xs ${link}`}>{s.link} →</Link>
            </div>
          </article>
        ))}
      </div>
      <p className={`${body} mt-4`}>
        Every service comes with 3D visuals before any work starts. You&apos;ll see the space and
        approve it before we order anything.
      </p>
    </Section>
  );
}

/* 3. VILLAS */
function Villas() {
  return (
    <Section>
      <Split image={IMG.villa} alt={ALT.villa}>
        <h2 className={`${h2} mb-3`}>Villa Interior Design &amp; Renovation in Palm Jumeirah</h2>
        <p className={`${body} mb-4`}>
          Most of the villas on Palm Jumeirah were constructed in the 2000s, and many still have their
          original kitchens, bathrooms and more. We usually start our villa interior design process
          with floor planning, then try to bring in more of the sea views and add storage. Every villa
          renovation project on Palm Jumeirah needs approval from Nakheel before the work starts.
        </p>
        <h3 className={`${h3} mb-2`}>Room-by-room scope</h3>
        <Table head={["Space", "What we typically do"]} rows={rooms} />
      </Split>
      <div className="grid md:grid-cols-3 gap-4 mt-6">
        {villaTypes.map((v) => (
          <article key={v.title} className={`${card} p-5 border-t-2 border-t-[#743e38]`}>
            <h3 className={`${h3} mb-2`}>{v.title}</h3>
            <p className={body}>{v.text}</p>
            {v.list && <Bullets items={v.list} className="mt-2" />}
          </article>
        ))}
      </div>
    </Section>
  );
}

/* 4. APARTMENTS + PENTHOUSES */
function Apartments() {
  return (
    <Section alt>
      <h2 className={`${h2} mb-4`}>Apartment &amp; Penthouse Interior Design in Palm Jumeirah</h2>
      <Split image={IMG.towers} alt={ALT.towers} reverse>
        <div className="space-y-3 mb-4">
          <p className={body}>
            Apartment interior design in Palm Jumeirah is different from villa work. You&apos;re working
            inside a tower with its own rules. Each building sets working hours, lift bookings, noise
            limits and its own approval forms. We take care of all of that, so your neighbours stay on
            side and the job doesn&apos;t stall at the security desk.
          </p>
          <p className={body}>
            Most owners call us for one of three reasons. They&apos;re moving in and want the place to
            feel like theirs. They&apos;re preparing a unit for a premium holiday home or long-term
            rental. Or the original 2000s finishes have simply worn out. Our apartment renovation in
            Palm Jumeirah covers all three, whether that&apos;s a quick cosmetic upgrade or a full
            strip-out.
          </p>
        </div>
        <h3 className={`${h3} mb-2`}>Buildings we know well</h3>
        <Table head={["Building", "What owners usually ask for"]} rows={buildings} />
      </Split>
      <div className={`${card} mt-6 p-5`}>
        <h3 className={`${h3} mb-2`}>
          <Link href="/penthouse-interior-design-palm-jumeirah" className="hover:text-[#b98877]">Penthouse Interior Design in Palm Jumeirah</Link>
        </h3>
        <p className={body}>
          Waterfront penthouses have more space to design: double-height ceilings, 270-degree views and
          wide terraces offer more design opportunities. In our penthouse interior design in Palm
          Jumeirah, we focus on lighting, stairs and feature walls that hold their own in a tall room.
          Our joinery work makes large open spaces feel lived-in rather than empty. We also treat the
          terrace as a room in its own right, with shade, an outdoor kitchen and furniture built for the
          weather.
        </p>
      </div>
    </Section>
  );
}

/* 5. FIT-OUT + JOINERY */
function Fitout() {
  return (
    <Section>
      <Split image={IMG.fitout} alt={ALT.fitout}>
        <h2 className={`${h2} mb-3`}>Interior Fit-Out and Turnkey Renovation</h2>
        <p className={`${body} mb-4`}>
          A turnkey renovation in Palm Jumeirah means you deal with one company from design through to
          handover. We take care of the paperwork, the trades and the snag list. You get a finished home
          back.
        </p>
        <h3 className={`${h3} mb-2`}>Approvals: Nakheel NOC and Trakhees permit</h3>
        <p className={`${body} mb-4`}>
          Approvals in Palm Jumeirah follow a set sequence. First, Nakheel reviews the drawings and
          issues a modification NOC. Next, Nakheel approves and stamps the drawings, which then go to
          Trakhees for a building permit. DCD also signs off whenever fire or life-safety systems are
          affected. We handle the whole process ourselves, including drawings. We also arrange the
          Nakheel-approved hoarding a villa site needs.
        </p>
        <h3 className={`${h3} mb-2`}>What our interior fit-out in Palm Jumeirah covers</h3>
        <ul className={`${body} list-disc pl-5 marker:text-[#b98877] space-y-1.5`}>
          {fitoutScope.map(([a, b]) => (
            <li key={a}><strong className="text-white font-medium">{a}:</strong> {b}</li>
          ))}
        </ul>
      </Split>
      <div id="bespoke-joinery" className={`${card} mt-6 grid md:grid-cols-12 scroll-mt-28`}>
        <Photo src={IMG.factory} alt={ALT.factory} className="aspect-[16/9] md:aspect-auto md:min-h-[200px] md:col-span-4 !rounded-none" />
        <div className="p-5 sm:p-6 md:col-span-8">
          <h2 className={`${h2} mb-3`}>Bespoke Joinery, Custom Kitchens and Furniture</h2>
          <p className={body}>
            Our bespoke joinery in Palm Jumeirah homes is made in our own factory and fitted by the same
            team. You&apos;ll see the material samples before production starts. That covers custom
            kitchen design in Palm Jumeirah villas and apartments, walk-in wardrobes, vanities, media
            walls and custom furniture in Palm Jumeirah. Everything is sized to the millimetre for your
            space, not adapted from a catalogue.
          </p>
        </div>
      </div>
    </Section>
  );
}

/* 6. COASTAL + OUTDOOR */
function Coastal() {
  return (
    <Section alt>
      <h2 className={`${h2} mb-3`}>Designing Interiors for Palm Jumeirah&apos;s Coastal Environment</h2>
      <p className={`${body} mb-5 max-w-5xl`}>
        A home on the Palm deals with conditions most Dubai homes never face. Salt-air exposure corrodes
        standard metal fittings within a couple of years. High humidity warps cheap board and lets mould
        into joinery. Strong sun fades fabrics and bleaches timber. Beachfront villa interior design has
        to account for all of this from the start, or you end up paying to fix it later.
      </p>
      <Split image={IMG.coastal} alt={ALT.coastal}>
        <h3 className={`${h3} mb-2`}>How we specify for the sea</h3>
        <Table head={["Problem", "What we specify instead"]} rows={coastal} />
      </Split>
      <div className="mt-6">
        <Split image={IMG.outdoor} alt={ALT.outdoor} reverse>
          <h2 className={`${h2} mb-3`}>Outdoor Living Design in Palm Jumeirah</h2>
          <p className={`${body} mb-3`}>
            On the Palm, terraces, pool decks and beach frontage get used as much as the living room.
            Our outdoor living design in Palm Jumeirah covers:
          </p>
          <Bullets items={outdoor} />
          <p className={`${body} mt-3`}>
            We finish everything in the same marine-grade materials as the interior, so the outdoor
            spaces last as long as the indoor ones.
          </p>
        </Split>
      </div>
    </Section>
  );
}

/* 7. PORTFOLIO: replace with real Palm Jumeirah projects when available */
function Portfolio() {
  return (
    <Section>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-5">
        <h2 className={h2}>Explore Our Interior Design Projects</h2>
        <Link href="/gallery" className={btnGhost}>View All Projects</Link>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {portfolio.map((p) => (
          <Link key={p.title} href={p.href} className="relative block h-48 sm:h-56 overflow-hidden rounded-sm border border-[#2E2E2E] hover:border-[#743e38]">
            <Image src={p.image} alt={`${p.title} - ${p.category} by Casa Kraft`} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent" />
            <div className="absolute bottom-0 p-4 font-play">
              <h3 className="text-white text-sm sm:text-base font-medium">{p.title}</h3>
              <p className="text-[#CFCFCF] text-[10px] sm:text-xs uppercase tracking-widest">{p.category}</p>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}

/* 8. COST */
function Cost() {
  return (
    <Section alt>
      <Split image={IMG.cost} alt={ALT.cost}>
        <h2 className={`${h2} mb-3`}>Interior Design Cost in Palm Jumeirah</h2>
        <p className={`${body} mb-4`}>
          Every home on the Palm is different, so we price each project after a site survey. Five things
          decide where your budget lands:
        </p>
        <Table head={["Cost driver", "Why it matters"]} rows={costDrivers} />
        <p className={`${body} mt-4`}>
          On villa renovation cost in Palm Jumeirah, the biggest swing factor is MEP. Older villas often
          need new AC and rewiring, and it&apos;s better to find that at the survey than halfway through
          the job.
        </p>
      </Split>
    </Section>
  );
}

/* 9. WHY US */
function Why() {
  return (
    <Section>
      <h2 className={`${h2} mb-3`}>Why Choose Casa Kraft Interiors in Palm Jumeirah?</h2>
      <p className={`${body} mb-5 max-w-5xl`}>
        Many interior design companies in Palm Jumeirah can show you good renders, but the difference
        shows later, when drawings meet the approvals office and the site. Here&apos;s why you should
        choose Casa Kraft Interiors.
      </p>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {whyUs.map(([title, text]) => (
          <li key={title} className={`${card} p-4 border-l-2 border-l-[#743e38]`}>
            <h3 className="text-white font-play font-medium text-sm mb-1">{title}</h3>
            <p className={body}>{text}</p>
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <Split image={IMG.why} alt={ALT.why} reverse>
          <h3 className={`${h3} mb-2`}>Comparing companies? Ask these five questions</h3>
          <p className={`${body} mb-3`}>
            If you&apos;re looking for the best interior design company in Palm Jumeirah for your home,
            ask every shortlisted firm the same questions:
          </p>
          <ol className={`${body} list-decimal pl-5 space-y-1.5`}>
            {questions.map((q) => <li key={q}>{q}</li>)}
          </ol>
          <p className="mt-3 text-white font-play text-sm">We&apos;re happy to answer all five at the first meeting.</p>
        </Split>
      </div>
    </Section>
  );
}

/* 10. PROCESS */
function Process() {
  return (
    <Section alt>
      <h2 className={`${h2} mb-3`}>Our Interior Design and Renovation Process</h2>
      <p className={`${body} mb-5 max-w-5xl`}>
        We follow the same seven steps on every Palm Jumeirah project, from a single apartment to a
        whole villa. You&apos;ll know what&apos;s happening and what you need to sign off at each stage.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ol className="contents">
          {processSteps.map((s, i) => (
            <li key={s.title} className={`${card} p-4`}>
              <p className="font-play text-2xl font-bold text-[#b98877]">0{i + 1}</p>
              <h3 className="text-white font-play font-medium text-sm my-1">{s.title}</h3>
              <p className={body}>{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="relative min-h-[180px] rounded-sm overflow-hidden flex items-end p-4">
          <Image src={IMG.process} alt={ALT.process} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-black/55" />
          <Link href="/contact-us" className={`relative w-full ${btn}`}>Book a Consultation</Link>
        </div>
      </div>
    </Section>
  );
}

/* 11. FAQ: native <details>, answers are in the HTML */
function Faq() {
  return (
    <Section>
      <div className="grid lg:grid-cols-12 gap-6 lg:gap-10">
        <div className="lg:col-span-4 flex flex-col">
          <h2 className={`${h2} mb-4`}>Frequently Asked Questions</h2>
          <Photo src={IMG.faq} alt={ALT.faq} className="hidden lg:block flex-1 min-h-[240px]" sizes="33vw" />
        </div>
        <div className="lg:col-span-8 space-y-2">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0} className="group rounded-sm border border-[#2E2E2E] bg-[#181818] open:border-[#743e38]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 [&::-webkit-details-marker]:hidden">
                <h3 className="text-white font-play font-medium text-sm">{f.q}</h3>
                <span aria-hidden="true" className="text-[#b98877] text-lg group-open:hidden">+</span>
                <span aria-hidden="true" className="text-[#b98877] text-lg hidden group-open:inline">−</span>
              </summary>
              <p className={`${body} px-4 pb-4`}>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* 12. CLOSING CTA */
function Contact() {
  return (
    <section className="relative border-t border-[#2E2E2E] font-play">
      <Image src={IMG.cta} alt={ALT.cta} fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-[#111111]/85" />
      <div className="relative px-4 sm:px-8 lg:px-16 py-12">
        <div className="container mx-auto grid lg:grid-cols-5 gap-8 items-center">
          <div className="lg:col-span-3">
            <h2 className={`${h2} mb-3`}>Planning a Home on Palm Jumeirah? Let&apos;s Talk.</h2>
            <p className={`${body} mb-5`}>
              Whether it&apos;s a Shoreline apartment that needs a refresh or a frond villa that needs a
              full rebuild, the first step is the same. Send us your floor plan and a few photos, or book
              a site visit. We&apos;ll come back with honest advice on the scope, the approvals and the
              budget.
            </p>
            <Link href="/contact-us" className={btn}>Book a Consultation</Link>
          </div>
          <address className={`${card} lg:col-span-2 not-italic p-5 text-sm text-[#CFCFCF] space-y-2`}>
            <p className="text-white font-medium">Casa Kraft Interiors</p>
            <p>Call: <a href="tel:+97144208855" className={link}>+971 4 420 8855</a></p>
            <p>WhatsApp: <a href="https://wa.me/971586023677" target="_blank" rel="noopener noreferrer" className={link}>+971 58 602 3677</a></p>
            <p>Email: <a href="mailto:info@casakraftinteriors.ae" className={link}>info@casakraftinteriors.ae</a></p>
            <p>Showroom: The Curve Building, Showroom G11, Sheikh Zayed Service Road, Al Quoz 3, Dubai</p>
          </address>
        </div>
      </div>
    </section>
  );
}

const PProjects = () => (
  <>
    <Overview />
    <Services />
    <Villas />
    <Apartments />
    <Fitout />
    <Coastal />
    <Portfolio />
    <Cost />
    <Why />
    <Process />
    <Faq />
    <Contact />
  </>
);

export default PProjects;