import '../globals.css';

export const metadata = {
  title: "Penthouse Interior Design at Atlantis The Royal | Casa Kraft",
  description:
    "Transform your Atlantis The Royal penthouse with Casa Kraft. Luxury interiors, custom joinery, 3D design, and turnkey fit-out. Book a consultation.",
  keywords: [
    "penthouse interior design Atlantis The Royal",
    "luxury penthouse interior design Dubai",
    "duplex penthouse interior design Dubai",
    "Sky Court penthouse Atlantis The Royal",
    "Garden Suite duplex interior design Dubai",
    "Casa Kraft Interior design and renovation",
  ],
  authors: [{ name: "Casa Kraft Interior design and renovation" }],
  publisher: "Casa Kraft Interiors",
  metadataBase: new URL("https://casakraftinteriors.ae"),
  alternates: {
    canonical: "/penthouse-interior-design-atlantis-the-royal",
  },

  // ✅ OG Tags — page-specific
  openGraph: {
    title: "Penthouse Interior Design at Atlantis The Royal | Casa Kraft",
    description:
      "Transform your Atlantis The Royal penthouse with Casa Kraft. Luxury interiors, custom joinery, 3D design, and turnkey fit-out. Book a consultation.",
    url: "https://casakraftinteriors.ae/penthouse-interior-design-atlantis-the-royal",
    siteName: "Casa Kraft Interiors",
    images: [
      {
        url: "https://casakraftinteriors.ae/images/penthouse-interior-design-atlantis-the-royal-og.jpg",
        width: 1200,
        height: 630,
        alt: "Luxury penthouse interior design at Atlantis The Royal Dubai",
      },
    ],
    type: "website",
    locale: "en_AE",
  },

  // ✅ Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Penthouse Interior Design at Atlantis The Royal | Casa Kraft",
    description:
      "Transform your Atlantis The Royal penthouse with Casa Kraft. Luxury interiors, custom joinery, 3D design, and turnkey fit-out. Book a consultation.",
    images: ["https://casakraftinteriors.ae/images/penthouse-interior-design-atlantis-the-royal-og.jpg"],
  },
};

const penthouseAtlantisRoyalSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HomeAndConstructionBusiness",
      "@id": "https://casakraftinteriors.ae/#organization",
      "name": "Casa Kraft Interior Design & Renovation",
      "alternateName": "Casa Kraft Interiors",
      "url": "https://casakraftinteriors.ae/",
      "logo": "https://casakraftinteriors.ae/images/logo.svg",
      "image": "https://casakraftinteriors.ae/images/logo.svg",
      "telephone": "+971586023677",
      "email": "info@casakraft.ae",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "The Curve Building, Showroom G11, Sheikh Zayed Service Road",
        "addressLocality": "Al Quoz 3",
        "addressRegion": "Dubai",
        "addressCountry": "AE"
      },
      "areaServed": [
        {
          "@type": "Place",
          "name": "Atlantis The Royal, Palm Jumeirah, Dubai"
        },
        {
          "@type": "Place",
          "name": "Palm Jumeirah, Dubai"
        },
        {
          "@type": "Place",
          "name": "Dubai Marina"
        },
        {
          "@type": "Place",
          "name": "Business Bay, Dubai"
        },
        {
          "@type": "Place",
          "name": "Downtown Dubai"
        },
        {
          "@type": "Place",
          "name": "Bluewaters Dubai"
        }
      ],
      "review": [
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "Saeed Al Falasi"
          },
          "reviewBody": "Casa Kraft handled our entire penthouse redesign across both floors, including the staircase and terrace. The result feels like one home, not two stitched together."
        },
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "Ahmed Al Nuaimi"
          },
          "reviewBody": "The team understood our vision from the beginning and paid attention to every detail. Our penthouse now feels elegant, comfortable, and completely personal."
        }
      ],
      "sameAs": [
        "https://www.instagram.com/casakraftinteriors.ae/",
        "https://www.linkedin.com/company/110286081/",
        "https://www.pinterest.com/casakraftinteriors/"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://casakraftinteriors.ae/#website",
      "url": "https://casakraftinteriors.ae/",
      "name": "Casa Kraft Interior Design & Renovation",
      "publisher": {
        "@id": "https://casakraftinteriors.ae/#organization"
      }
    },
    {
      "@type": "WebPage",
      "@id": "https://casakraftinteriors.ae/penthouse-interior-design-atlantis-the-royal#webpage",
      "url": "https://casakraftinteriors.ae/penthouse-interior-design-atlantis-the-royal",
      "name": "Penthouse Interior Design at Atlantis The Royal | Casa Kraft",
      "description": "Transform your Atlantis The Royal penthouse with Casa Kraft. Luxury interiors, custom joinery, 3D design, and turnkey fit-out. Book a consultation.",
      "inLanguage": "en-AE",
      "dateModified": "2026-09-04",
      "isPartOf": {
        "@id": "https://casakraftinteriors.ae/#website"
      },
      "about": {
        "@id": "https://casakraftinteriors.ae/#penthouse-atlantis-royal-service"
      },
      "breadcrumb": {
        "@id": "https://casakraftinteriors.ae/penthouse-interior-design-atlantis-the-royal#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://casakraftinteriors.ae/#penthouse-atlantis-royal-service"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://casakraftinteriors.ae/penthouse-interior-design-atlantis-the-royal#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://casakraftinteriors.ae/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Penthouse Interior Design at Atlantis The Royal",
          "item": "https://casakraftinteriors.ae/penthouse-interior-design-atlantis-the-royal"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://casakraftinteriors.ae/#penthouse-atlantis-royal-service",
      "name": "Penthouse Interior Design at Atlantis The Royal",
      "serviceType": "Interior Design and Fit-Out",
      "description": "Interior design and fit-out for single-level, duplex, and triplex penthouses, including Sky Court and Garden Suite layouts. Scope covers space planning, 3D design, custom joinery, staircases, terraces and pool decks, lighting, smart-home integration, and Nakheel/building-approval submission handled on the client's behalf.",
      "provider": {
        "@id": "https://casakraftinteriors.ae/#organization"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Atlantis The Royal, Palm Jumeirah, Dubai"
      },
      "url": "https://casakraftinteriors.ae/penthouse-interior-design-atlantis-the-royal",
      "offers": [
        {
          "@type": "Offer",
          "name": "Design-only",
          "priceCurrency": "AED",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "priceCurrency": "AED",
            "minPrice": 75,
            "maxPrice": 400,
            "unitText": "per sq ft"
          }
        },
        {
          "@type": "Offer",
          "name": "Turnkey / full fit-out",
          "priceCurrency": "AED",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "priceCurrency": "AED",
            "minPrice": 600,
            "unitText": "per sq ft"
          }
        },
        {
          "@type": "Offer",
          "name": "Luxury / ultra-luxury tier",
          "priceCurrency": "AED",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "priceCurrency": "AED",
            "minPrice": 1000,
            "unitText": "per sq ft"
          }
        }
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Penthouse Interior Design Services at Atlantis The Royal",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Living and Entertainment Area Design"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Kitchen Interior Design"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Bedroom and Bathroom Interior Design"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Terrace and Pool Deck Design"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Staircase and Multi-Level Circulation Design"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Custom Joinery and Bespoke Furniture"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Smart Home and Automation Integration"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Luxury Lighting Design"
            }
          }
        ]
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://casakraftinteriors.ae/penthouse-interior-design-atlantis-the-royal#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How much does penthouse interior design cost at Atlantis The Royal?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Cost depends heavily on scope, floor count, terrace and pool-deck work, and how much custom joinery and furniture are involved. Casa Kraft doesn't publish a flat rate for penthouse interior design at this address; an itemized quote follows the site visit. Book a free consultation for a project-specific figure."
          }
        },
        {
          "@type": "Question",
          "name": "Who is the best interior design company for penthouses at Atlantis The Royal?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Casa Kraft has delivered 200+ residential interior design and renovation projects across Dubai, including work on Palm Jumeirah, with an in-house team covering design, custom joinery, and Nakheel approvals under one contract. The right fit depends on your penthouse's scope and floor count. Book a free consultation for a specific recommendation."
          }
        },
        {
          "@type": "Question",
          "name": "What's included in penthouse interior design at Atlantis The Royal Residences?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A full project covers 3D design across every floor, material and furniture selection, custom joinery including staircases on multi-level units, terrace and pool-deck design, lighting, and installation, coordinated by one in-house team. Scope can also cover a single floor or room rather than the entire residence."
          }
        },
        {
          "@type": "Question",
          "name": "How long does penthouse interior design take at Atlantis The Royal?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Timeline depends on scope; a single-level penthouse moves faster than a multi-floor duplex or triplex with imported materials and custom staircase joinery. Casa Kraft confirms a project-specific schedule at the quotation stage, once design and material selections are finalized."
          }
        },
        {
          "@type": "Question",
          "name": "What's the difference between designing a penthouse and a regular apartment at Atlantis The Royal?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A penthouse typically spans a larger footprint, sometimes across two or three floors, with a private terrace or pool-deck space that a standard apartment doesn't have. Design has to carry one consistent material and lighting language across every level, backed by Casa Kraft's in-house joinery rather than the building's standard fit-out."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need Nakheel approval to renovate a penthouse at Atlantis The Royal?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Casa Kraft's in-house team prepares and submits the NOC application to Nakheel and building management before work begins, covering wet-area changes, structural elements between floors, and any scope that needs sign-off managed as part of the project, not billed separately."
          }
        },
        {
          "@type": "Question",
          "name": "Can I renovate my penthouse at Atlantis The Royal after handover?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, most of Casa Kraft's work at this address is post-handover renovation and redesign rather than first fit-out. Whether it's refreshing one floor or redesigning the full multi-level unit, Casa Kraft scopes and quotes each project individually after a site visit."
          }
        },
        {
          "@type": "Question",
          "name": "Does Casa Kraft offer a free consultation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The initial consultation and site visit are free and cover your brief, budget range, and timeline for every floor of the unit, followed by a 3D concept before you commit to anything. Call or WhatsApp +971 58 602 3677 to book."
          }
        }
      ]
    },
    {
      "@type": "HowTo",
      "@id": "https://casakraftinteriors.ae/penthouse-interior-design-atlantis-the-royal#process",
      "name": "Casa Kraft's Penthouse Design Journey: Concept to Handover",
      "totalTime": "P20W",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Initial Consultation",
          "text": "Site visit, brief on lifestyle, budget discussion, and initial design direction. No obligation. Week 1."
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Design Concepting",
          "text": "Concept development including photorealistic 3D renders, mood boards for material finishes, furniture concepts, and an initial cost plan. Weeks 2-4."
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Design Development",
          "text": "Technical drawings completed, HOA and building-management submissions, contractor procurement, run concurrently. Weeks 4-8."
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Construction",
          "text": "On-site management, daily decisions, and execution. Weeks 8-18."
        },
        {
          "@type": "HowToStep",
          "position": 5,
          "name": "Styling & Finishing",
          "text": "Installation of furniture, artwork, textiles, and stylistic elements. Weeks 18-20."
        },
        {
          "@type": "HowToStep",
          "position": 6,
          "name": "Handover",
          "text": "Most penthouse projects at Atlantis The Royal complete between 18 and 20 weeks from design approval. Smaller renovation projects such as partial renovations or individual room upgrades typically take 10 to 14 weeks. Week 20."
        }
      ]
    }
  ]
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(penthouseAtlantisRoyalSchema),
          }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}