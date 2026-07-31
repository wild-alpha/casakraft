import '../globals.css';

export const metadata = {
  title: "Luxury Penthouse Interior Design in Palm Jumeirah",
  description:
    "Get expert penthouse interior design services in Palm Jumeirah, with costs, trends, and our proven process. Book a free consultation with Casa Kraft interiors.",
  keywords: [
    "penthouse interior design Palm Jumeirah",
    "luxury penthouse design Palm Jumeirah Dubai",
    "penthouse renovation Palm Jumeirah",
    "penthouse fit out Palm Jumeirah Dubai",
    "modern penthouse interior Palm Jumeirah",
    "penthouse interior designers Palm Jumeirah",
    "bespoke penthouse design Dubai",
    "penthouse refurbishment Palm Jumeirah",
    "penthouse design company Palm Jumeirah",
    "best penthouse interior designers Dubai",
    "contemporary penthouse design Palm Jumeirah",
    "penthouse interior fit out Palm Jumeirah",
    "high-end penthouse interiors Palm Jumeirah",
    "Casa Kraft Interior design and renovation",
  ],
  authors: [{ name: "Casa Kraft Interior design and renovation" }],
  metadataBase: new URL("https://casakraftinteriors.ae"),
  alternates: {
    canonical: "/penthouse-interior-design-palm-jumeirah",
  },

  // ✅ OG Tags — page-specific
  openGraph: {
    title: "Penthouse Interior Design Palm Jumeirah | Casa Kraft Interiors",
    description:
      "Transform your Palm Jumeirah penthouse with Casa Kraft. Expert luxury interior design, space planning, custom joinery, and full fit-out solutions in Dubai.",
    url: "https://casakraftinteriors.ae/penthouse-interior-design-palm-jumeirah",
    siteName: "Casa Kraft Interiors",
    images: [
      {
        url: "https://casakraftinteriors.ae/images/penthouse-interior-in-dubai.jpg",
        width: 1200,
        height: 630,
        alt: "Penthouse Interior Design Palm Jumeirah – Casa Kraft Interiors",
      },
    ],
    type: "website",
    locale: "en_AE",
  },

  // ✅ Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Penthouse Interior Design Palm Jumeirah | Casa Kraft",
    description:
      "Transform your Palm Jumeirah penthouse with Casa Kraft. Expert luxury interior design, space planning, custom joinery, and full fit-out solutions in Dubai.",
    images: [
      "https://casakraftinteriors.ae/images/penthouse-interior-in-dubai.jpg",
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* ✅ LocalBusiness & Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "@id": "https://casakraftinteriors.ae/#organization",
              name: "Casa Kraft Interior Design & Renovation",
              url: "https://casakraftinteriors.ae/",
              telephone: "+971586023677",
              email: "info@casakraft.ae",
              priceRange: "AED",
              image: "https://casakraftinteriors.ae/images/logo.svg",
              logo: {
                "@type": "ImageObject",
                url: "https://casakraftinteriors.ae/images/logo.svg",
              },
              address: {
                "@type": "PostalAddress",
                streetAddress: "The Curve Building, Showroom G11, Sheikh Zayed Service Road",
                addressLocality: "Dubai",
                addressCountry: "AE",
              },
              areaServed: [
                { "@type": "Place", name: "Palm Jumeirah, Dubai" },
                { "@type": "Place", name: "Dubai Marina" },
                { "@type": "Place", name: "Damac Hills" },
                { "@type": "Place", name: "Business Bay" },
                { "@type": "Place", name: "Downtown Dubai" },
                { "@type": "Place", name: "Bluewaters Dubai" },
                { "@type": "Place", name: "Dubai Creek Harbour" },
              ],
              review: {
                "@type": "Review",
                author: {
                  "@type": "Person",
                  name: "Aisha Al Hammadi",
                },
                reviewBody:
                  "It was really amazing to work with Casa Kraft Interiors. They knew what we wanted and made our penthouse look like a luxury and comfortable house. The whole process went well, and we got results that exceeded our expectations.",
                reviewRating: {
                  "@type": "Rating",
                  ratingValue: "5",
                  bestRating: "5",
                },
              },
            }),
          }}
        />

        {/* ✅ WebSite Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": "https://casakraftinteriors.ae/#website",
              url: "https://casakraftinteriors.ae/",
              name: "Casa Kraft Interior Design & Renovation",
              publisher: {
                "@id": "https://casakraftinteriors.ae/#organization",
              },
            }),
          }}
        />

        {/* ✅ WebPage Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              "@id": "https://casakraftinteriors.ae/penthouse-interior-design-palm-jumeirah/#webpage",
              url: "https://casakraftinteriors.ae/penthouse-interior-design-palm-jumeirah",
              name: "Luxury Penthouse Interior Design in Palm Jumeirah | Casa Kraft",
              description:
                "Expert penthouse interior design in Palm Jumeirah — space planning, custom joinery, and turnkey fit-out from Casa Kraft. In-house approvals. Free consultation.",
              isPartOf: {
                "@id": "https://casakraftinteriors.ae/#website",
              },
              about: {
                "@id": "https://casakraftinteriors.ae/#organization",
              },
              primaryImageOfPage: {
                "@type": "ImageObject",
                url: "https://casakraftinteriors.ae/images/penthouse-interior-in-dubai.jpg",
              },
            }),
          }}
        />

        {/* ✅ Breadcrumb Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://casakraftinteriors.ae/",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Penthouse Interior Design Palm Jumeirah",
                  item: "https://casakraftinteriors.ae/penthouse-interior-design-palm-jumeirah",
                },
              ],
            }),
          }}
        />

        {/* ✅ Service Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              "@id": "https://casakraftinteriors.ae/penthouse-interior-design-palm-jumeirah/#service",
              name: "Penthouse Interior Design in Palm Jumeirah",
              serviceType: "Luxury Penthouse Interior Design and Fit-Out",
              url: "https://casakraftinteriors.ae/penthouse-interior-design-palm-jumeirah",
              provider: {
                "@id": "https://casakraftinteriors.ae/#organization",
              },
              areaServed: [
                { "@type": "Place", name: "Palm Jumeirah, Dubai" },
                { "@type": "City", name: "Dubai" },
              ],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Penthouse Interior Design Services",
                itemListElement: [
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Space Planning & Layout Design" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Custom Joinery & Bespoke Furniture" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Kitchen & Bathroom Design" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Living Space & Bedroom Design" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Terrace & Outdoor Living Design" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Smart Home & Automation Integration" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "3D Visualization & Concept Design" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Full Fit-Out, Renovation & Approvals" } },
                ],
              },
            }),
          }}
        />

        {/* ✅ HowTo Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HowTo",
              name: "Penthouse Interior Design Process in Palm Jumeirah",
              step: [
                {
                  "@type": "HowToStep",
                  name: "Initial Consultation & Brief",
                  text: "A first meeting at the showroom or on-site to map budget, how the space is actually used day to day, and any style direction the client already has in mind.",
                },
                {
                  "@type": "HowToStep",
                  name: "Site Visit & Measurement",
                  text: "The team surveys the unit in person, recording structural conditions, glazing and window details, ceiling heights, and terrace or balcony specifics.",
                },
                {
                  "@type": "HowToStep",
                  name: "Concept Development & Moodboarding",
                  text: "The material palette, colour direction, and overall style get settled through moodboards and material samples before any detailed drawing starts.",
                },
                {
                  "@type": "HowToStep",
                  name: "3D Design & Visualization",
                  text: "Full 3D renders and walkthroughs of every room let the client see the finished layout, finishes, and lighting before any material is ordered or joinery is cut.",
                },
                {
                  "@type": "HowToStep",
                  name: "Material & Finish Selection",
                  text: "Stone, joinery finishes, and fabric choices get confirmed against physical samples and locked in before pricing.",
                },
                {
                  "@type": "HowToStep",
                  name: "Detailed Quotation",
                  text: "An itemized quotation broken down by room and scope — joinery, flooring, MEP, finishes — instead of one lump-sum figure.",
                },
                {
                  "@type": "HowToStep",
                  name: "Approvals & NOC",
                  text: "Dubai Municipality, Dubai Civil Defence, and the relevant developer authority (Nakheel for a Palm Jumeirah unit) sign off before work begins, handled in-house.",
                },
                {
                  "@type": "HowToStep",
                  name: "Execution, Joinery & Fit-Out",
                  text: "On-site build work, bespoke joinery installation, and MEP coordination run in parallel under the same in-house team, with regular site updates.",
                },
                {
                  "@type": "HowToStep",
                  name: "Final Styling, Quality Check & Handover",
                  text: "Furniture and final styling go in, a full snag list is closed out, and a final walkthrough confirms the space matches what was agreed at the 3D stage.",
                },
              ],
            }),
          }}
        />

        {/* ✅ FAQPage Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "How much does penthouse interior design cost in Palm Jumeirah?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Costs generally range from AED 400 to 900+ per square foot depending on finish level, materials, and whether smart-home automation is included. Larger, fully bespoke units sit at the higher end of that range.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How long does a penthouse interior design project take?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "A full penthouse project typically runs 10 to 20 weeks from initial consultation to handover, depending on size, approval timelines, and the extent of custom joinery involved.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Do you provide 3D visualization before starting a penthouse project?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. Casa Kraft provides full 3D design visualization before any material orders or construction begins, so clients can review the layout and finishes in advance.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Is penthouse interior design more expensive than villa interior design in Palm Jumeirah?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "It can be, largely due to higher-spec finishes, more extensive bespoke joinery, and the technical complexity of double-height ceilings and large glazing. Villa renovation in Dubai currently runs AED 150–400 per sq ft as a comparison point.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Who is the best penthouse interior design company in Palm Jumeirah?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Casa Kraft Interior Design & Renovation has 8+ years of experience and 200+ residential projects, with in-house approvals handled across Dubai Municipality, Civil Defence, Trakhees, and DDA — a full-service alternative to managing design, joinery, and approvals through separate contractors.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Can one company handle penthouse design, joinery, and approvals together?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Yes. Casa Kraft manages the full journey — design, custom joinery, and regulatory approvals — under a single contract, removing the coordination gaps that come from hiring separate firms for each stage.",
                  },
                },
                {
                  "@type": "Question",
                  name: "How do I hire a penthouse interior designer in Dubai?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Start with a free consultation to share your brief, budget, and timeline. Casa Kraft follows up with a site visit and 3D concept before any commitment, so you can see the direction before signing off on execution.",
                  },
                },
              ],
            }),
          }}
        />

        {children}
      </body>
    </html>
  );
}