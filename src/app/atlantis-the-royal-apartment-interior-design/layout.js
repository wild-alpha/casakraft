import '../globals.css';

export const metadata = {
  title: "Apartment Interior Design at Atlantis The Royal | Casa Kraft Interiors",
  description:
    "Bespoke Apartment interior design at Atlantis The Royal by Casa Kraft, with custom joinery, 3D planning, premium finishes, and a free consultation.",
  keywords: [
    "apartment interior design Atlantis The Royal",
    "Atlantis The Royal apartment design",
    "Atlantis The Royal apartment living room design",
    "Atlantis The Royal custom joinery and furniture",
    "luxury apartment interior design Dubai",
    "Casa Kraft Interior design and renovation",
  ],
  authors: [{ name: "Casa Kraft Interior design and renovation" }],
  publisher: "Casa Kraft Interiors",
  metadataBase: new URL("https://casakraftinteriors.ae"),
  alternates: {
    canonical: "/atlantis-the-royal-apartment-interior-design",
  },

  // ✅ OG Tags — page-specific
  openGraph: {
    title: "Apartment Interior Design at Atlantis The Royal | Casa Kraft",
    description:
      "Bespoke Apartment interior design at Atlantis The Royal by Casa Kraft, with custom joinery, 3D planning, premium finishes, and a free consultation.",
    url: "https://casakraftinteriors.ae/atlantis-the-royal-apartment-interior-design",
    siteName: "Casa Kraft Interiors",
    images: [
      {
        url: "https://casakraftinteriors.ae/images/atlantis-the-royal-apartment-interior-design-og.jpg",
        width: 1200,
        height: 630,
        alt: "Luxury apartment interior design at Atlantis The Royal Dubai",
      },
    ],
    type: "website",
    locale: "en_AE",
  },

  // ✅ Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Apartment Interior Design at Atlantis The Royal | Casa Kraft",
    description:
      "Bespoke Apartment interior design at Atlantis The Royal by Casa Kraft, with custom joinery, 3D planning, premium finishes, and a free consultation.",
    images: ["https://casakraftinteriors.ae/images/atlantis-the-royal-apartment-interior-design-og.jpg"],
  },
};

const atlantisRoyalApartmentSchema = {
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
          "name": "Damac Hills, Dubai"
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
        },
        {
          "@type": "Place",
          "name": "Dubai Creek Harbour"
        }
      ],
      "review": [
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "Reem Al Mazrouei"
          },
          "reviewBody": "Casa Kraft handled our entire apartment redesign, including custom joinery and all building approvals. The 3D design matched the final result almost exactly."
        },
        {
          "@type": "Review",
          "author": {
            "@type": "Person",
            "name": "Dana Al Kaabi"
          },
          "reviewBody": "From the first site visit to final styling, one team handled everything, including the building approvals we were dreading. Worth the investment."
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
      "@id": "https://casakraftinteriors.ae/atlantis-the-royal-apartment-interior-design#webpage",
      "url": "https://casakraftinteriors.ae/atlantis-the-royal-apartment-interior-design",
      "name": "Apartment Interior Design at Atlantis The Royal | Casa Kraft",
      "description": "Bespoke Apartment interior design at Atlantis The Royal by Casa Kraft, with custom joinery, 3D planning, premium finishes, and a free consultation.",
      "inLanguage": "en-AE",
      "dateModified": "2026-09-03",
      "isPartOf": {
        "@id": "https://casakraftinteriors.ae/#website"
      },
      "about": {
        "@id": "https://casakraftinteriors.ae/#atlantis-royal-apartment-service"
      },
      "breadcrumb": {
        "@id": "https://casakraftinteriors.ae/atlantis-the-royal-apartment-interior-design#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://casakraftinteriors.ae/#atlantis-royal-apartment-service"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://casakraftinteriors.ae/atlantis-the-royal-apartment-interior-design#breadcrumb",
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
          "name": "Atlantis The Royal Apartment Interior Design",
          "item": "https://casakraftinteriors.ae/atlantis-the-royal-apartment-interior-design"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://casakraftinteriors.ae/#atlantis-royal-apartment-service",
      "name": "Apartment Interior Design at Atlantis The Royal",
      "serviceType": "Interior Design and Renovation",
      "description": "Full project scope covers 3D design, material and furniture selection, custom joinery (wardrobes, kitchens, TV units), soft furnishings, lighting design, and installation, plus Casa Kraft managing the Nakheel and building-approval submission process on the client's behalf.",
      "provider": {
        "@id": "https://casakraftinteriors.ae/#organization"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Atlantis The Royal, Palm Jumeirah, Dubai"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Atlantis The Royal Apartment Interior Design Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Living and Dining Interior Design"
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
              "name": "Lighting Design"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Curtains and Soft Furnishings"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Custom Joinery and Bespoke Furniture"
            }
          }
        ]
      },
      "url": "https://casakraftinteriors.ae/atlantis-the-royal-apartment-interior-design"
    },
    {
      "@type": "FAQPage",
      "@id": "https://casakraftinteriors.ae/atlantis-the-royal-apartment-interior-design#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Which interior design company can design apartments at Atlantis The Royal?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Casa Kraft has executed over 200 interior designs and renovations for Dubai properties, where our internal team takes care of all aspects – design, bespoke joinery, and approval within a single contract."
          }
        },
        {
          "@type": "Question",
          "name": "What's included in interior design for an apartment at this address?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A full project covers 3D design, material and furniture selection, custom joinery wardrobes, kitchens, TV units, soft furnishings, lighting design and installation, coordinated by a single in-house team rather than separate contractors. Scope can also cover a single room, such as a kitchen or primary bedroom, rather than the entire unit."
          }
        },
        {
          "@type": "Question",
          "name": "How is custom interior design different from the developer's finish?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The developer finish is the same specification applied across every unit in the building: fixed layout, standard materials, no personalization. Casa Kraft's custom design reworks layout, materials, and furniture around your brief specifically, backed by our own in-house joinery rather than the building's standard fit-out."
          }
        },
        {
          "@type": "Question",
          "name": "Can Casa Kraft renovate an apartment after handover, including a unit in a rental programme?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, most of our work at this address is post-handover renovation and re-design rather than first fit-out. For units placed in a managed rental programme, Casa Kraft can specify more durable, performance-grade materials and furniture built for higher turnover, without sacrificing the finish."
          }
        },
        {
          "@type": "Question",
          "name": "Does Casa Kraft handle Nakheel and building-management approvals for interior changes?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Casa Kraft's in-house team prepares and submits the NOC application to Nakheel and building management before work begins, covering wet-area changes, joinery affecting risers, and any scope that needs sign-off managed as part of the project, not billed separately."
          }
        },
        {
          "@type": "Question",
          "name": "What affects the cost of apartment interior design at this address?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Cost depends on unit size, scope, material tier, and how much custom joinery and furniture are involved. Casa Kraft scopes and quotes each project individually; book a free consultation and site visit for an itemized figure."
          }
        },
        {
          "@type": "Question",
          "name": "How long does a full interior design and fit-out project take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Timeline depends on scope; a single-room refresh moves faster than a full multi-bedroom custom interior with imported materials and bespoke joinery. Casa Kraft confirms a project-specific schedule at the quotation stage, once design and material selections are finalized."
          }
        },
        {
          "@type": "Question",
          "name": "Does Casa Kraft offer a free consultation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The initial consultation and site visit are free and include a discussion of your brief, budget range, and timeline, followed by a 3D concept before you commit to anything. Call or WhatsApp +971 58 602 3677 to book."
          }
        }
      ]
    },
    {
      "@type": "HowTo",
      "@id": "https://casakraftinteriors.ae/atlantis-the-royal-apartment-interior-design#process",
      "name": "Casa Kraft's Process: From Consultation to Handover",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Initial Consultation",
          "text": "Discuss brief, budget range, and timeline. Free."
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Site Visit & Measurement",
          "text": "Full survey of the unit, including the existing developer finish and building constraints."
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Concept & 3D Design",
          "text": "Mood boards plus a walkthrough-ready 3D model of the proposed design."
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Material & Furniture Selection",
          "text": "Finalize stone, joinery finishes, fabrics, and furniture from the approved concept."
        },
        {
          "@type": "HowToStep",
          "position": 5,
          "name": "Detailed Quotation",
          "text": "Itemized cost breakdown by room and scope."
        },
        {
          "@type": "HowToStep",
          "position": 6,
          "name": "Nakheel & Building Approvals",
          "text": "Casa Kraft submits and manages the NOC process on your behalf."
        },
        {
          "@type": "HowToStep",
          "position": 7,
          "name": "Execution",
          "text": "In-house joinery production runs in parallel with on-site works to hold the schedule."
        },
        {
          "@type": "HowToStep",
          "position": 8,
          "name": "Final Styling & Handover",
          "text": "Furniture placement, styling, and a final walkthrough before keys are back to you."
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
            __html: JSON.stringify(atlantisRoyalApartmentSchema),
          }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}