import '../globals.css';

const PAGE_URL = "https://casakraftinteriors.ae/interior-design-downtown-dubai";
const SITE_URL = "https://casakraftinteriors.ae/";

export const metadata = {
  title: "Interior Design Company in Downtown Dubai | Casa Kraft",

  description:
    "Looking for an interior design company in Downtown Dubai? Explore apartment, penthouse and office design. Book a consultation.",

  keywords: [
    "interior design company in Downtown Dubai",
    "interior design company Downtown",
    "apartment interior design Downtown Dubai",
    "penthouse interior design Downtown Dubai",
    "office interior design Downtown Dubai",
    "interior design cost in Downtown Dubai",
    "3D interior visualisation Dubai",
    "custom joinery Dubai",
  ],

  metadataBase: new URL("https://casakraftinteriors.ae"),

  openGraph: {
    title: "Interior Design Company in Downtown Dubai | Casa Kraft",
    description:
      "Looking for an interior design company in Downtown Dubai? Explore apartment, penthouse and office design. Book a consultation.",
    url: PAGE_URL,
    siteName: "Casa Kraft Interior Design & Fitout",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Interior design company in Downtown Dubai - Casa Kraft",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Interior Design Company in Downtown Dubai | Casa Kraft",
    description:
      "Looking for an interior design company in Downtown Dubai? Explore apartment, penthouse and office design. Book a consultation.",
    images: ["/og-image.jpg"],
  },

  alternates: {
    canonical: "/interior-design-downtown-dubai",
  },

  icons: {
    icon: "/favicon.ico",
  },
};

// Next.js 14+: viewport must be its own export (not inside metadata)
export const viewport = {
  width: "device-width",
  initialScale: 1,
};

// NOTE: keep the FAQ text below identical to the visible FAQs in PProjects.jsx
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

export default function RootLayout({ children }) {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
        "@id": `${SITE_URL}#organization`,
        name: "Casa Kraft Interior Design & Fitout",
        url: SITE_URL,
        image: "https://casakraftinteriors.ae/og-image.jpg",
        logo: {
          "@type": "ImageObject",
          url: "https://casakraftinteriors.ae/logo-s-Black.png",
        },
        telephone: "+971 58 602 3677",
        priceRange: "$$$",
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "The Curve Building, Showroom G11, Sheikh Zayed Service Road, Al Quoz 3",
          addressLocality: "Dubai",
          addressRegion: "Dubai",
          addressCountry: "AE",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+971 58 602 3677",
          contactType: "Customer Service",
          areaServed: "AE",
          availableLanguage: ["English", "Arabic"],
        },
        areaServed: [
          { "@type": "Place", name: "Downtown Dubai" },
          { "@type": "Place", name: "Burj Khalifa" },
          { "@type": "Place", name: "The Address Boulevard" },
          { "@type": "Place", name: "Opera District" },
          { "@type": "Place", name: "Old Town" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Interior Design Services in Downtown Dubai",
          itemListElement: [
            "Apartment and Penthouse Interior Design",
            "Office Interior Design",
            "Custom Furniture and Joinery",
            "Restaurant and Cafe Interior Design",
            "Retail Interior Design",
          ].map((name) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name },
          })),
        },
        sameAs: [
          "https://www.instagram.com/casakraftinteriors.ae",
          "https://www.facebook.com/p/Casa-Kraft-61575617962028/",
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "Interior Design Company in Downtown Dubai | Casa Kraft",
        description:
          "Looking for an interior design company in Downtown Dubai? Explore apartment, penthouse and office design. Book a consultation.",
        isPartOf: { "@id": `${SITE_URL}#organization` },
        about: { "@id": `${SITE_URL}#organization` },
        breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Interior Design Company in Downtown Dubai",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      {/* Rendered in the server HTML so crawlers see it without running JS */}
      <script
        id="downtown-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />

      {children}
    </>
  );
}