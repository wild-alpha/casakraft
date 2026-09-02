import Image from "next/image";

const schemaData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://casakraftinteriors.ae/villa-renovation-company-dubai/#blogposting",
      "url": "https://casakraftinteriors.ae/villa-renovation-company-dubai/",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://casakraftinteriors.ae/villa-renovation-company-dubai/",
      },
      "headline": "Villa Renovation Company in Dubai | Casa Kraft Interiors",
      "description":
        "Casa Kraft is a villa renovation company in Dubai providing civil works, MEP, custom joinery, project management and applicable approval coordination under one contract.",
      "image": {
        "@type": "ImageObject",
        "@id": "https://casakraftinteriors.ae/villa-renovation-company-dubai/#primaryimage",
        // TODO: confirm this is the actual production hero image URL before publishing
        "url": "https://casakraftinteriors.ae/images/villa-renovation-company-in-dubai.png",
      },
      "author": {
        "@type": "Organization",
        "@id": "https://casakraftinteriors.ae/#organization",
        "name": "Casa Kraft Interiors",
        "url": "https://casakraftinteriors.ae/",
      },
      "publisher": {
        "@type": "Organization",
        "@id": "https://casakraftinteriors.ae/#organization",
        "name": "Casa Kraft Interiors",
        "url": "https://casakraftinteriors.ae/",
        "logo": {
          "@type": "ImageObject",
          "@id": "https://casakraftinteriors.ae/#logo",
          // TODO: replace with the confirmed logo URL
          "url": "YOUR-ACTUAL-LOGO-URL",
        },
      },
      // TODO: confirm actual original publish date before publishing
      "datePublished": "2026-02-17",
      "dateModified": "2026-09-01",
      "articleSection": "Villa Renovation",
      "keywords": [
        "villa renovation company in Dubai",
        "villa renovation Dubai",
        "villa refurbishment Dubai",
        "villa renovation services",
        "villa renovation contractor Dubai",
        "villa interior design Dubai",
        "villa remodeling Dubai",
        "custom joinery Dubai",
      ],
      "about": { "@type": "Thing", "name": "Villa Renovation in Dubai" },
      "mentions": [
        { "@type": "Thing", "name": "Villa Renovation" },
        { "@type": "Thing", "name": "Interior Design" },
        { "@type": "Thing", "name": "Custom Joinery" },
        { "@type": "Thing", "name": "MEP" },
      ],
      "isPartOf": {
        "@type": "WebSite",
        "@id": "https://casakraftinteriors.ae/#website",
        "name": "Casa Kraft Interiors",
        "url": "https://casakraftinteriors.ae/",
      },
    },
    {
      "@type": "Organization",
      "@id": "https://casakraftinteriors.ae/#organization",
      "name": "Casa Kraft Interiors",
      "url": "https://casakraftinteriors.ae/",
      "logo": {
        "@type": "ImageObject",
        "@id": "https://casakraftinteriors.ae/#logo",
        "url": "YOUR-ACTUAL-LOGO-URL",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://casakraftinteriors.ae/#website",
      "name": "Casa Kraft Interiors",
      "url": "https://casakraftinteriors.ae/",
      "publisher": { "@id": "https://casakraftinteriors.ae/#organization" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://casakraftinteriors.ae/villa-renovation-company-dubai/#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://casakraftinteriors.ae/" },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Villa Renovation Company in Dubai",
          "item": "https://casakraftinteriors.ae/villa-renovation-company-dubai/",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://casakraftinteriors.ae/villa-renovation-company-dubai/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What does Casa Kraft's villa renovation service include?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Casa Kraft can coordinate design, civil and structural work, MEP, kitchen and bathroom renovation, flooring, ceilings, custom joinery, furniture, lighting and installation, depending on the agreed project scope.",
          },
        },
        {
          "@type": "Question",
          "name": "Why hire Casa Kraft instead of a separate designer and contractor?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Casa Kraft coordinates design, renovation, joinery and installation through one project team, giving the client one point of contact instead of managing separate companies.",
          },
        },
        {
          "@type": "Question",
          "name": "Does Casa Kraft handle villa renovation approvals in Dubai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Casa Kraft manages applicable Dubai Municipality, Civil Defence and Nakheel submissions as part of the project where required.",
          },
        },
        {
          "@type": "Question",
          "name": "Does Casa Kraft provide both villa design and renovation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Casa Kraft combines interior design and renovation under one coordinated project, allowing design decisions to be checked against the villa's existing structure and MEP requirements.",
          },
        },
        {
          "@type": "Question",
          "name": "Can Casa Kraft renovate an occupied villa?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Where the project allows it, Casa Kraft can phase renovation work room by room to help keep parts of the villa usable during construction.",
          },
        },
        {
          "@type": "Question",
          "name": "Does Casa Kraft provide custom joinery for villa renovations?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Casa Kraft can design and produce custom wardrobes, kitchens, TV units and other built-in furniture as part of the renovation scope.",
          },
        },
        {
          "@type": "Question",
          "name": "Does Casa Kraft provide an itemized renovation quotation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Following assessment of the villa and project requirements, Casa Kraft prepares a project-specific quotation based on the agreed scope.",
          },
        },
        {
          "@type": "Question",
          "name": "How do I start a villa renovation with Casa Kraft?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The process begins with a free consultation and site assessment where the team discusses the property's condition, renovation goals, budget and scope before preparing the proposal.",
          },
        },
      ],
    },
  ],
};

const VHeroSection = () => {
  const suggestions = [
    {
      title: "Revitalize Your Space – Expert Villa Painting Services",
      age: "April 10, 2026",
      image: "/images/Villa Painting Services in Dubai.png",
      link: "/revitalize-your-space-expert-home-and-villa-painting-services-in-dubai",
    },
    {
      title: "Kitchen Interior Design Ideas in Dubai",
      age: "April 1, 2026",
      image: "/images/luxury-kitchen-interior-design-in-dubai.png",
      link: "/kitchen-interior-design-in-dubai",
    },
    {
      title: "Bedroom Interior Design Trends In Dubai",
      age: "March 17, 2026",
      image: "/images/The Future of Bedroom Interior Design in Dubai.png",
      link: "/bedroom-interior-design-trends",
    },
    {
      title: "Your Ultimate Guide to Villa and Home Renovation in Dubai",
      age: "April 22, 2026",
      image: "/images/Villa and Home Renovation in Dubai.png",
      link: "/your-ultimate-guide-to-villa-and-home-renovation-in-dubai",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 text-white mt-20">
      <div className="grid grid-cols-1 md:grid-cols-[3fr_1fr] gap-8">
        {/* Blog Content */}
        <div>
          <div className="text-sm mb-4 text-[#a86b61]">
            <p>Sep 1, 2026 • No Comments</p>
          </div>

          <h1 className="text-[#a86b61] text-3xl font-conthrax leading-tight py-10">
            Villa Renovation Company in Dubai
          </h1>

          <div className="text-sm leading-relaxed font-play">
            <p>
              Casa Kraft Interiors is a{" "}
              <b className="text-[#a86b61]">
                <a href="https://casakraftinteriors.ae/villa-renovation-company-dubai/">
                  villa renovation company in Dubai
                </a>
              </b>{" "}
              providing design, construction, custom joinery and project management under one contract. Our team
              works with villa owners from the initial site assessment through approvals, renovations,
              installations, and the final handover. Rather than coordinating with a separate interior designer,
              contractor, and joinery supplier, clients work with a single Casa Kraft team throughout the project.
            </p>
          </div>

          {/* Key Facts box */}
          <div className="border border-[#a86b61]/40 rounded-md p-5 my-6 bg-[#a86b61]/5">
            <h2 className="text-[#a86b61] text-lg font-conthrax leading-tight mb-3">Key Facts</h2>
            <ul className="list-disc pl-5 space-y-1 font-play text-sm">
              <li>8+ years delivering luxury interior design, villa renovation, and fit-out projects across Dubai</li>
              <li>200+ completed residential projects</li>
              <li>One contract and one project team covering design, renovation, MEP, joinery, installation, and handover</li>
              <li>In-house custom joinery for kitchens, wardrobes, TV units, and built-in furniture</li>
              <li>Approval coordination for applicable Dubai Municipality, Civil Defence, and Nakheel requirements</li>
              <li>Dedicated project management from initial site assessment through construction, snagging, and final handover</li>
            </ul>
          </div>

          <div className="space-y-6">
            <Image
              src="/images/villa-renovation-company-in-dubai.png"
              alt="Villa renovation company in Dubai — Casa Kraft Interiors renovated villa interior"
              width={800}
              height={600}
              className="rounded-md w-full object-cover"
            />
          </div>

          {/* Why Villa Owners Choose Casa Kraft */}
          <div className="text-sm leading-relaxed font-play">
            <h2 className="text-[#a86b61] text-2xl font-conthrax leading-tight py-5">
              Why Villa Owners Choose Casa Kraft Interiors
            </h2>

            <h3 className="text-[#a86b61] text-lg font-conthrax leading-tight py-2">One Contract, One Team</h3>
            <p>
              Casa Kraft coordinates design, renovation, custom joinery, and installation under one contract, giving
              clients a single team to manage the entire project.
            </p>

            <h3 className="text-[#a86b61] text-lg font-conthrax leading-tight py-2">In-House Design &amp; Construction</h3>
            <p>
              Casa Kraft&apos;s design and construction teams work together from the beginning to ensure design
              decisions align with the villa&apos;s actual structure and renovation requirements.
            </p>

            <h3 className="text-[#a86b61] text-lg font-conthrax leading-tight py-2">Custom Joinery</h3>
            <p>Casa Kraft can design and produce bespoke wardrobes, kitchens, and built-in furniture through its own joinery capability.</p>

            <h3 className="text-[#a86b61] text-lg font-conthrax leading-tight py-2">Approval Coordination</h3>
            <p>
              Casa Kraft manages applicable authority and building-management submissions as part of the renovation
              project, helping clients avoid coordinating approvals themselves.
            </p>

            <h3 className="text-[#a86b61] text-lg font-conthrax leading-tight py-2">Dedicated Project Management</h3>
            <p>
              A dedicated project manager coordinates the renovation scope, teams, materials, and progress from the
              initial site assessment through final handover.
            </p>

            <h3 className="text-[#a86b61] text-lg font-conthrax leading-tight py-2">Turnkey Execution</h3>
            <p>
              Casa Kraft handles the renovation as a complete turnkey project, so clients do not need to coordinate
              separate designers, contractors, or joinery suppliers.
            </p>
          </div>

          <div className="space-y-6 my-6">
            <Image
              src="/images/complete-turnkey-villa-renovation-and-fitout-solutions.png"
              alt="Turnkey villa renovation and fit-out project completed by Casa Kraft Interiors in Dubai"
              width={800}
              height={600}
              className="rounded-md w-full object-cover"
            />
          </div>

          {/* What Does Casa Kraft Handle */}
          <div className="text-sm leading-relaxed font-play">
            <h2 className="text-[#a86b61] text-2xl font-conthrax leading-tight py-5">
              What Does Casa Kraft Handle as a Villa Renovation Company?
            </h2>
            <p>
              Casa Kraft handles the full scope of a villa remodeling as one project, not separate design,
              construction, and joinery contracts stitched together afterward:
            </p>
            <ul className="list-disc pl-5 space-y-1 font-play mt-3">
              <li>Structural and civil work</li>
              <li>MEP: electrical, plumbing, and HVAC</li>
              <li>Kitchen and bathroom renovation</li>
              <li>Flooring and ceilings</li>
              <li>Custom joinery and furniture</li>
              <li>Lighting design and installation</li>
              <li>Landscaping, where the scope includes outdoor space</li>
              <li>Smart-home integration, where requested</li>
            </ul>
            <p className="mt-3">
              The Complete Villa Renovation Services section below breaks each of these down in full.
            </p>
          </div>

          <div className="space-y-6 my-6">
            <Image
              src="/images/close-up-of-premium-villa-renovation-materials-selection-in-dubai.png"
              alt="Premium materials selected for a villa renovation project in Dubai"
              width={800}
              height={600}
              className="rounded-md w-full object-cover"
            />
          </div>

          {/* Villa Renovation Capabilities */}
          <div className="text-sm leading-relaxed font-play">
            <h2 className="text-[#a86b61] text-2xl font-conthrax leading-tight py-5">
              Villa Renovation Capabilities at Casa Kraft
            </h2>
            <p>
              Casa Kraft Interior Design &amp; Renovation has 8+ years of experience and 200+ completed residential
              projects across Dubai, working on villas ranging from established single-family homes to large, older
              properties needing a full structural update, whether the project is called villa refurbishment in
              Dubai or villa renovation in Dubai. Our company handles both <b className="text-[#a86b61]" 
              ><a href="https://casakraftinteriors.ae/villa-interior-design-dubai">villa interior design</a></b> and renovation
              in-house, rather than treating them as separate engagements with separate providers.
            </p>
            <ul className="list-disc pl-5 space-y-2 font-play mt-3">
              <li>
                <b className="text-[#a86b61]">Civil &amp; Structural Works</b> — Wall reconfiguration, layout
                changes, and structural modifications, submitted for approval before work begins.
              </li>
              <li>
                <b className="text-[#a86b61]">MEP</b> — Rewiring, replumbing, and HVAC work coordinated with civil
                and joinery timelines.
              </li>
              <li>
                <b className="text-[#a86b61]">Kitchen Renovation</b> — Layout changes, cabinetry, worktops, and
                appliance integration. For more information, visit our{" "}
             <b className="text-[#a86b61]"><a href="https://casakraftinteriors.ae/kitchen-renovation">Kitchen Renovation Dubai</a> </b>   page.
              </li>
              <li>
                <b className="text-[#a86b61]">Bathroom Renovation</b> — Waterproofing, tiling, fixtures, and vanity
                joinery. Learn more about our{" "}
                <b className="text-[#a86b61]"> <a href="https://casakraftinteriors.ae/bathroom-renovation">Bathroom Renovation Dubai</a></b>{" "}
                services.
              </li>
              <li>
                <b className="text-[#a86b61]">Flooring</b> — Natural stone, engineered timber, SPC, vinyl, parquet,
                laminate, and other flooring solutions. Explore our{" "}
                <b className="text-[#a86b61]"> <a href="https://casakraftinteriors.ae/flooring-dubai">Flooring Dubai</a></b> services.
              </li>
              <li>
                <b className="text-[#a86b61]">Ceiling &amp; Lighting</b> — False ceilings, cove lighting, and layered
                fixture plans.
              </li>
              <li>
                <b className="text-[#a86b61]">Custom Joinery</b> — Casa Kraft provides custom joinery in Dubai for
                wardrobes, kitchens, and built-in furniture designed and built in-house.
              </li>
              <li>
                <b className="text-[#a86b61]">Doors &amp; Windows</b> — Internal and external door and window
                replacement and solutions. For more information, visit our{" "}
              <b className="text-[#a86b61]"> <a href="https://casakraftinteriors.ae/windows-and-doors">Windows &amp; Doors</a></b>   page.
              </li>
              <li>
                <b className="text-[#a86b61]">Landscaping</b> — Garden, terrace, and outdoor space renovation in
                tandem with the interior. Explore our{" "}
              <b className="text-[#a86b61]"><a href="https://casakraftinteriors.ae/landscape-dubai">Landscape Design Dubai</a></b>   services.
              </li>
              <li>
                <b className="text-[#a86b61]">Smart-Home Integration</b> — Lighting, climate, and security systems
                integrated during construction.
              </li>
            </ul>
          </div>

          <div className="space-y-6 my-6">
            <Image
              src="/images/technology-integration-in-modern-villa-renovation-dubai.png"
              alt="Smart-home technology integrated during a modern villa renovation in Dubai"
              width={800}
              height={600}
              className="rounded-md w-full object-cover"
            />
           
          </div>

          {/* Renovation Process */}
          <div className="text-sm leading-relaxed font-play">
            <h2 className="text-[#a86b61] text-2xl font-conthrax leading-tight py-5">Our Renovation Process</h2>
            <ol className="list-decimal pl-5 space-y-1 font-play">
              <li>
                <b className="text-[#a86b61]">Site Assessment</b> — Initial walkthrough to understand scope,
                condition, and brief
              </li>
              <li>
                <b className="text-[#a86b61]">Existing-Condition Survey</b> — Detailed survey of structure, MEP, and
                finishes before any design work starts
              </li>
              <li>
                <b className="text-[#a86b61]">Design &amp; Planning</b> — Layout, material, and finish decisions
                based on the survey findings
              </li>
              <li>
                <b className="text-[#a86b61]">Approvals</b> — Dubai Municipality, Civil Defence, and Nakheel (where
                applicable) submissions, managed in-house
              </li>
              <li>
                <b className="text-[#a86b61]">Procurement</b> — Materials and fixtures sourced and confirmed against
                the approved design
              </li>
              <li>
                <b className="text-[#a86b61]">Construction</b> — Civil and MEP work executed on site
              </li>
              <li>
                <b className="text-[#a86b61]">Joinery</b> — Custom cabinetry and furniture built and installed by
                Casa Kraft&apos;s own team
              </li>
              <li>
                <b className="text-[#a86b61]">Finishing</b> — Flooring, painting, fixtures, and final detailing
              </li>
              <li>
                <b className="text-[#a86b61]">Snagging &amp; Handover</b> — A final walkthrough and snag list
                resolved before keys are returned to the client
              </li>
            </ol>
          </div>

          <div className="space-y-6 my-6">
            <Image
              src="/images/before-and-after-villa-renovation-split-screen.png"
              alt="Before and after comparison of a villa renovation project in Dubai"
              width={800}
              height={600}
              className="rounded-md w-full object-cover"
            />
          </div>

          {/* Challenges */}
          <div className="text-sm leading-relaxed font-play">
            <h2 className="text-[#a86b61] text-2xl font-conthrax leading-tight py-5">
              Villa Renovation Challenges Casa Kraft Manages
            </h2>
            <ul className="list-disc pl-5 space-y-2 font-play">
              <li>
                <b className="text-[#a86b61]">Existing-condition surprises</b>: Casa Kraft surveys the villa&apos;s
                structure, MEP systems, and existing finishes before finalizing the renovation scope to identify
                potential issues early.
              </li>
              <li>
                <b className="text-[#a86b61]">Occupied villas</b>: Casa Kraft can phase renovation work room by room
                to help clients continue using parts of the villa while work is underway.
              </li>
              <li>
                <b className="text-[#a86b61]">Approvals</b>: Casa Kraft coordinates the required Dubai Municipality,
                Civil Defence, and Nakheel submissions where applicable before renovation work begins.
              </li>
              <li>
                <b className="text-[#a86b61]">Coordination between trades</b>: Casa Kraft coordinates the design,
                civil, MEP, and joinery teams under one project scope to keep the renovation work aligned from
                planning through installation.
              </li>
            </ul>
          </div>

          <div className="space-y-6 my-6">
            <Image
              src="/images/renovated-luxury-villa-in-premium-dubai-community.png"
              alt="Renovated luxury villa in a premium Dubai community by Casa Kraft Interiors"
              width={800}
              height={600}
              className="rounded-md w-full object-cover"
            />
          </div>

          {/* FAQ */}
          <div className="text-sm leading-relaxed font-play">
            <h2 className="text-[#a86b61] text-2xl font-conthrax leading-tight py-5">Frequently Asked Questions</h2>

            <h3 className="text-[#a86b61] text-sm font-conthrax leading-tight py-5">
              What does Casa Kraft&apos;s villa renovation service include?
            </h3>
            <p>
              Casa Kraft can coordinate design, civil and structural work, MEP, kitchen and bathroom renovation,
              flooring, ceilings, custom joinery, furniture, lighting and installation, depending on the agreed
              project scope.
            </p>

            <h3 className="text-[#a86b61] text-sm font-conthrax leading-tight py-5">
              Why hire Casa Kraft instead of separate designer and contractor?
            </h3>
            <p>
              Casa Kraft coordinates design, renovation, joinery and installation through one project team, giving
              the client one point of contact instead of managing separate companies.
            </p>

            <h3 className="text-[#a86b61] text-sm font-conthrax leading-tight py-5">
              Does Casa Kraft handle villa renovation approvals in Dubai?
            </h3>
            <p>
              Yes. Casa Kraft manages applicable Dubai Municipality, Civil Defence and Nakheel submissions as part of
              the project where required.
            </p>

            <h3 className="text-[#a86b61] text-sm font-conthrax leading-tight py-5">
              Does Casa Kraft provide both villa design and renovation?
            </h3>
            <p>
              Yes. Casa Kraft combines interior design and renovation under one coordinated project, allowing design
              decisions to be checked against the villa&apos;s existing structure and MEP requirements.
            </p>

            <h3 className="text-[#a86b61] text-sm font-conthrax leading-tight py-5">
              Can Casa Kraft renovate an occupied villa?
            </h3>
            <p>
              Where the project allows it, Casa Kraft can phase renovation work room by room to help keep parts of
              the villa usable during construction.
            </p>

            <h3 className="text-[#a86b61] text-sm font-conthrax leading-tight py-5">
              Does Casa Kraft provide custom joinery for villa renovations?
            </h3>
            <p>
              Yes. Casa Kraft can design and produce custom wardrobes, kitchens, TV units and other built-in
              furniture as part of the renovation scope.
            </p>

            <h3 className="text-[#a86b61] text-sm font-conthrax leading-tight py-5">
              Does Casa Kraft provide an itemized renovation quotation?
            </h3>
            <p>
              Yes. Following assessment of the villa and project requirements, Casa Kraft prepares a
              project-specific quotation based on the agreed scope.
            </p>

            <h3 className="text-[#a86b61] text-sm font-conthrax leading-tight py-5">
              How do I start a villa renovation with Casa Kraft?
            </h3>
            <p>
              The process begins with a free consultation and site assessment where the team discusses the
              property&apos;s condition, renovation goals, budget and scope before preparing the proposal.
            </p>
          </div>

          <div className="space-y-6 my-6">
            <Image
              src="/images/professional-interior-design-team-presenting-3D.png"
              alt="Casa Kraft project management team presenting a villa renovation plan"
              width={800}
              height={600}
              className="rounded-md w-full object-cover"
            />
          </div>

          {/* CTA */}
          <div className="text-sm leading-relaxed font-play">
            <h2 className="text-[#a86b61] text-2xl font-conthrax leading-tight py-5">
              Ready to Renovate Your Villa in Dubai?
            </h2>
            <p>
              Let Casa Kraft manage your villa renovation from design and approvals through construction, custom
              joinery, and final handover. Book your free site assessment to discuss your villa, renovation scope,
              budget, and timeline with our team. Call or WhatsApp{" "}
              <a href="tel:+971586023677" className="text-[#a86b61] font-bold">
                +971 58 602 3677
              </a>
              .
            </p>
          </div>

          <div className="space-y-6 my-6">
            <Image
              src="/images/professional-interior-design-team-presenting-3D-villa-model.png"
              alt="3D villa renovation model presented by the Casa Kraft Interiors team"
              width={800}
              height={600}
              className="rounded-md w-full object-cover"
            />
          </div>

          {/* Sidebar (Mobile View) */}
          <div className="mt-12 md:hidden">
            <Sidebar suggestions={suggestions} />
          </div>
        </div>

        {/* Sidebar (Desktop View) */}
        <div className="hidden md:block">
          <Sidebar suggestions={suggestions} />
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
    </div>
  );
};

// Sidebar component
const Sidebar = ({ suggestions }) => (
  <div>
    <h3 className="text-xl font-conthrax mb-4 mt-16 text-[#a86b61]">You might also like</h3>
    <ul className="space-y-4">
      {suggestions.map((post, index) => (
        <li key={index} className="flex space-x-4">
          <a href={post.link} className="flex space-x-4 cursor-pointer">
            <div className="w-20 h-16 rounded-md overflow-hidden flex-shrink-0">
              <Image
                src={post.image}
                alt={post.title}
                width={80}
                height={64}
                className="w-full h-full object-cover"
              />
            </div>
          </a>

          <div>
            <p className="text-sm font-play">{post.title}</p>
            <p className="text-xs text-[#a86b61]">{post.age}</p>
          </div>
        </li>
      ))}
    </ul>
  </div>
);

export default VHeroSection;