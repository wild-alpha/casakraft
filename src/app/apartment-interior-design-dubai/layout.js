import '../globals.css';

export const metadata = {
  title: "Apartment Interior Design in Dubai | Casa Kraft Interiors",
  description:
    " Looking for apartment interior design in Dubai? Casa Kraft offers luxury design, joinery, and fit-out under one roof. Free consultation.",
  keywords: [
    "apartment interior design Dubai",
    "luxury apartment design Dubai",
    "apartment renovation Dubai",
    "apartment fit out Dubai",
    "modern apartment interior Dubai",
    "Casa Kraft Interior design and renovation",
  ],
  authors: [{ name: "Casa Kraft Interior design and renovation" }],
  publisher: "Casa Kraft",
  metadataBase: new URL("https://casakraftinteriors.ae"),
  alternates: {
    canonical: "/apartment-interior-design-dubai",
  },

  // ✅ OG Tags — page-specific
  openGraph: {
    title: "Apartment Interior Design In Dubai - Casa Kraft Interiors",
    description:
      "Looking for apartment interior design Dubai? Casa Kraft Interiors offers luxury design, renovation, fit-out in Dubai. Call Now.",
    url: "https://casakraftinteriors.ae/apartment-interior-design-dubai",
    siteName: "Casa Kraft Interiors",
    images: [
      {
        url: "https://casakraftinteriors.ae/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Apartment Interior Design Dubai – Casa Kraft Interiors",
      },
    ],
    type: "website",
    locale: "en_AE",
  },

  // ✅ Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Apartment Interior Design In Dubai - Casa Kraft Interiors",
    description:
      "Looking for apartment interior design Dubai? Casa Kraft Interiors offers luxury design, renovation, fit-out in Dubai. Call Now.",
    images: ["https://casakraftinteriors.ae/images/og-image.jpg"],
  },
};

export default function ApartmentLayout({ children }) {
  // Schema JSON Data
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://casakraft.ae/#organization",
    "name": "Casa Kraft Interior Design & Renovation",
    "url": "https://casakraft.ae/",
    "telephone": "+971586023677",
    "email": "info@casakraft.ae",
    "priceRange": "AED",
    "image": "https://casakraft.ae/images/logo.svg",
    "logo": {
      "@type": "ImageObject",
      "url": "https://casakraft.ae/images/logo.svg"
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "The Curve Building, Showroom G11, Sheikh Zayed Service Road",
      "addressLocality": "Dubai",
      "addressCountry": "AE"
    },
    "areaServed": [
      { "@type": "Place", "name": "Palm Jumeirah, Dubai" },
      { "@type": "Place", "name": "Dubai Marina" },
      { "@type": "Place", "name": "Damac Hills" },
      { "@type": "Place", "name": "Business Bay" },
      { "@type": "Place", "name": "Downtown Dubai" },
      { "@type": "Place", "name": "Bluewaters Dubai" },
      { "@type": "Place", "name": "Dubai Creek Harbour" }
    ],
    "review": {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Rajesh Patel"
      },
      "reviewBody": "Casa Kraft Interiors transformed our apartment into a stylish and comfortable home. The attention to detail and quality of the finishes truly exceeded our expectations.",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5",
        "bestRating": "5"
      }
    }
  };

  const webSiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://casakraft.ae/#website",
    "url": "https://casakraft.ae/",
    "name": "Casa Kraft Interior Design & Renovation",
    "publisher": {
      "@id": "https://casakraft.ae/#organization"
    }
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://casakraft.ae/apartment-interior-design-dubai/#webpage",
    "url": "https://casakraft.ae/apartment-interior-design-dubai",
    "name": "Apartment Interior Design in Dubai | Casa Kraft Interiors",
    "description": "Looking for apartment interior design in Dubai? Casa Kraft offers luxury design, joinery, and fit-out under one roof. Free consultation.",
    "isPartOf": {
      "@id": "https://casakraft.ae/#website"
    },
    "about": {
      "@id": "https://casakraft.ae/#organization"
    },
    "primaryImageOfPage": {
      "@type": "ImageObject",
      "url": "https://casakraft.ae/images/logo.svg"
    },
    "dateModified": "2026-07-01"
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://casakraft.ae/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Apartment Interior Design Dubai",
        "item": "https://casakraft.ae/apartment-interior-design-dubai"
      }
    ]
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://casakraft.ae/apartment-interior-design-dubai/#service",
    "name": "Apartment Interior Design in Dubai",
    "serviceType": "Apartment Interior Design and Fit-Out",
    "url": "https://casakraft.ae/apartment-interior-design-dubai",
    "provider": {
      "@id": "https://casakraft.ae/#organization"
    },
    "areaServed": [
      { "@type": "City", "name": "Dubai" },
      { "@type": "Country", "name": "United Arab Emirates" }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Apartment Interior Design Services",
      "itemListElement": [
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Living Room Interior Design" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Bedroom Interior Design" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Kitchen Interior Design" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Custom Joinery & Bespoke Furniture" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Lighting Design" } },
        { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Curtains & Soft Furnishings" } }
      ]
    }
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "Apartment Interior Design Process in Dubai",
    "step": [
      {
        "@type": "HowToStep",
        "name": "Discovery & Consultation",
        "text": "Understand budget, lifestyle and functional requirements so the concept is built around how the client actually lives."
      },
      {
        "@type": "HowToStep",
        "name": "Concept Development",
        "text": "Produce spatial plans, mood boards and full 3D rendering so the client can visualize the apartment before anything is ordered."
      },
      {
        "@type": "HowToStep",
        "name": "Quality Material Selection",
        "text": "Choose materials, finishes, furnishings, lighting and fabrics to match the agreed design style, confirmed alongside space planning."
      },
      {
        "@type": "HowToStep",
        "name": "Execution & Fit-Out",
        "text": "Project managers, craftsmen and fit-out specialists carry out the plan from civil work through joinery installation."
      },
      {
        "@type": "HowToStep",
        "name": "Final Handover",
        "text": "A full inspection catches anything that needs adjusting before the apartment is handed over complete."
      }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How much does apartment interior design cost in Dubai?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Cost depends on the apartment's size, style of design, material choices, and the amount of fit-out work involved. General Dubai market ranges run from roughly AED 25,000-80,000 for a studio or 1-bedroom up to AED 250,000+ for a full turnkey 3-bedroom fit-out, depending on finish level and how much joinery and layout work is involved. Book a walkthrough for an exact quote; the consultation is complimentary once you confirm your project."
        }
      },
      {
        "@type": "Question",
        "name": "Who is the best apartment interior design company in Dubai?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Casa Kraft Interiors has 8+ years of experience and 200+ residential projects, with in-house design, joinery, and approvals under one roof, making it a full-service alternative to coordinating separate designers and contractors."
        }
      },
      {
        "@type": "Question",
        "name": "How long does apartment interior design take in Dubai?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Most such projects and renovations run 4 to 8 weeks, depending on size, scope, and how much fit-out work is included alongside the design itself."
        }
      },
      {
        "@type": "Question",
        "name": "What is included in apartment interior design in Dubai?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Space planning, custom joinery, materials and furniture selection, and fit-out execution, with approvals handled in-house where structural or electrical work is involved."
        }
      },
      {
        "@type": "Question",
        "name": "Do I need building management approval or a NOC to renovate my apartment in Dubai?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Cosmetic changes to furniture, lighting, paint, and soft furnishings almost never need approval. Anything touching plumbing, electrical routing, or load-bearing walls typically requires a No Objection Certificate from building management first. This submission is handled as part of the turnkey process."
        }
      },
      {
        "@type": "Question",
        "name": "Can you design a rented apartment or only owned units?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, most apartment clients rent rather than own. Furniture, joinery, lighting, and styling changes generally don't need landlord sign-off; structural changes do. Anything needing landlord approval is flagged before work starts."
        }
      },
      {
        "@type": "Question",
        "name": "What's included in a turnkey apartment fit-out package?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Design packages cover design concept, material and furniture sourcing, custom joinery, on-site execution with a dedicated supervisor, and final styling, all under one contract and one point of contact from first walkthrough to handover."
        }
      },
      {
        "@type": "Question",
        "name": "Can you design small apartments in Dubai?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Designers optimize available space in small units through clever layout, multi-functional furniture, and space-saving storage systems."
        }
      },
      {
        "@type": "Question",
        "name": "Do you offer smart home integration as part of apartment design?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, lighting scenes, scheduled climate control, motorized blinds, and video intercom integration are specified at the concept stage so wiring is planned before joinery goes in, rather than retrofitted afterward."
        }
      },
      {
        "@type": "Question",
        "name": "Do you provide custom furniture for apartments in Dubai?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Using an in-house joinery workshop, custom wardrobes, kitchen units, TV units, and storage are designed and produced to fit each specific apartment."
        }
      }
    ]
  };

  return (
    <html lang="en">
      <head>
        {/* ✅ Local Business Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />

        {/* ✅ WebSite Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
        />

        {/* ✅ WebPage Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
        />

        {/* ✅ Breadcrumb Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />

        {/* ✅ Service Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />

        {/* ✅ HowTo Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
        />

        {/* ✅ FAQ Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}