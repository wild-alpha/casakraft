import '../globals.css';

export const metadata = {
  title: "Bespoke Office Interior Design in Palm Jumeirah - Casa Kraft",
  description:
    " Get Expert Office interior design services in Palm Jumeirah. Casa Kraft creates modern & functional workspaces. Book an appointment with us! ",
  keywords: [
    "office interior design Palm Jumeirah",
    "office fit out Palm Jumeirah",
    "commercial interior design Dubai",
    "office renovation Palm Jumeirah",
    "Casa Kraft Interior design and renovation",
  ],
  authors: [{ name: "Casa Kraft Interior design and renovation" }],
  publisher: "Casa Kraft Interiors",
  metadataBase: new URL("https://casakraftinteriors.ae"),
  alternates: {
    canonical: "/office-interior-design-palm-jumeirah",
  },

  // ✅ OG Tags — page-specific
  openGraph: {
    title: "Bespoke Office Interior Design in Palm Jumeirah - Casa Kraft",
    description:
      "Get Expert Office interior design services in Palm Jumeirah. Casa Kraft creates modern & functional workspaces. Book an appointment with us!",
    url: "https://casakraftinteriors.ae/office-interior-design-palm-jumeirah",
    siteName: "Casa Kraft Interiors",
    images: [
      {
        url: "https://casakraftinteriors.ae/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Bespoke Office Interior Design in Palm Jumeirah - Casa Kraft",
      },
    ],
    type: "website",
    locale: "en_AE",
  },

  // ✅ Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Bespoke Office Interior Design in Palm Jumeirah - Casa Kraft",
    description:
      "Get Expert Office interior design services in Palm Jumeirah. Casa Kraft creates modern & functional workspaces. Book an appointment with us!",
    images: ["https://casakraftinteriors.ae/images/og-image.jpg"],
  },
};

export default function RootLayout({ children }) {
  const schemaData = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": "https://casakraftinteriors.ae/#organization",
      "name": "Casa Kraft Interior Design & Renovation",
      "url": "https://casakraftinteriors.ae/",
      "logo": "https://casakraftinteriors.ae/images/logo.svg",
      "image": "https://casakraftinteriors.ae/images/og-image.jpg",
      "telephone": "+971586023677",
      "email": "info@casakraft.ae",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "The Curve Building, Showroom G11, Sheikh Zayed Service Road",
        "addressLocality": "Dubai",
        "addressCountry": "AE"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Palm Jumeirah, Dubai"
      },
      "sameAs": [
        "https://www.instagram.com/casakraftinteriors.ae/",
        "https://www.linkedin.com/company/110286081/",
        "https://www.pinterest.com/casakraftinteriors/"
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": "https://casakraftinteriors.ae/#localbusiness",
      "name": "Casa Kraft Interior Design & Renovation",
      "image": "https://casakraftinteriors.ae/images/og-image.jpg",
      "url": "https://casakraftinteriors.ae/",
      "telephone": "+971586023677",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "The Curve Building, Showroom G11, Sheikh Zayed Service Road",
        "addressLocality": "Dubai",
        "addressCountry": "AE"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 25.162947933088116,
        "longitude": 55.232408974836254
      },
      "areaServed": [
        {
          "@type": "Place",
          "name": "Palm Jumeirah, Dubai"
        },
        {
          "@type": "Place",
          "name": "Golden Mile, Palm Jumeirah"
        },
        {
          "@type": "Place",
          "name": "The Pointe & Nakheel Mall, Palm Jumeirah"
        },
        {
          "@type": "Place",
          "name": "Palm West Beach, Palm Jumeirah"
        },
        {
          "@type": "Place",
          "name": "The Crescent, Palm Jumeirah"
        },
        {
          "@type": "Place",
          "name": "Shoreline Apartments, Palm Jumeirah"
        },
        {
          "@type": "Place",
          "name": "The Palm Tower, Palm Jumeirah"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": "https://casakraftinteriors.ae/office-interior-design-palm-jumeirah#breadcrumb",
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
          "name": "Interior Design",
          "item": "https://casakraftinteriors.ae/interior-design-dubai"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Office Interior Design Palm Jumeirah",
          "item": "https://casakraftinteriors.ae/office-interior-design-palm-jumeirah"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": "https://casakraftinteriors.ae/office-interior-design-palm-jumeirah#service",
      "name": "Office Interior Design in Palm Jumeirah",
      "serviceType": "Office Interior Design and Fit-Out",
      "url": "https://casakraftinteriors.ae/office-interior-design-palm-jumeirah",
      "description": "Office interior design, renovation and fit-out services in Palm Jumeirah, Dubai, including Golden Mile offices, serviced business-centre suites, sales offices, corporate offices and boutique workspaces.",
      "provider": {
        "@id": "https://casakraftinteriors.ae/#organization"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Palm Jumeirah, Dubai"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Office Interior Design Services in Palm Jumeirah",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Office Reception Design"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Meeting Room & Boardroom Design"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Workstation & Open-Plan Design"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Executive Office Design"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Custom Office Joinery"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Office Lighting & Partition Design"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Corporate Office Design"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Boutique Office Design"
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "@id": "https://casakraftinteriors.ae/office-interior-design-palm-jumeirah#howto",
      "name": "Office Fit-Out Process in Palm Jumeirah",
      "description": "Casa Kraft's eight-stage process for office interior design and fit-out projects in Palm Jumeirah, Dubai.",
      "step": [
        {
          "@type": "HowToStep",
          "position": 1,
          "name": "Initial Consultation & Brief",
          "text": "Understanding the business's headcount, brand and how the space needs to function day to day."
        },
        {
          "@type": "HowToStep",
          "position": 2,
          "name": "Site Visit & Measurement",
          "text": "Confirming the actual Golden Mile unit or business-centre suite against the floor plan."
        },
        {
          "@type": "HowToStep",
          "position": 3,
          "name": "Concept & 3D Design",
          "text": "Space planning and 3D rendering so the client can review reception, meeting rooms and workstation layouts before anything is ordered."
        },
        {
          "@type": "HowToStep",
          "position": 4,
          "name": "Material & Finish Selection",
          "text": "Joinery materials, flooring, lighting and branded finishes are confirmed alongside the space plan."
        },
        {
          "@type": "HowToStep",
          "position": 5,
          "name": "Quotation & Contract",
          "text": "A tailored quotation follows the site visit and covers the agreed design and fit-out scope."
        },
        {
          "@type": "HowToStep",
          "position": 6,
          "name": "Authority Approvals & NOC",
          "text": "Nakheel office fit-out approval where applicable, alongside Dubai Civil Defence and DEWA sign-off where required, managed by Casa Kraft."
        },
        {
          "@type": "HowToStep",
          "position": 7,
          "name": "Execution: Partitions, Joinery, MEP & Finishes",
          "text": "Partitions, custom joinery, lighting, MEP works and finishes are delivered by the project team."
        },
        {
          "@type": "HowToStep",
          "position": 8,
          "name": "Final Handover & Snagging",
          "text": "The completed office is inspected and snagging is addressed before handover."
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": "https://casakraftinteriors.ae/office-interior-design-palm-jumeirah#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Who is the best office interior design company in Palm Jumeirah?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Casa Kraft Interiors has 8+ years of experience and 50+ commercial fit-outs, with in-house design, joinery and approvals, including Nakheel where applicable, under one roof."
          }
        },
        {
          "@type": "Question",
          "name": "How much does office interior design cost in Palm Jumeirah?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Cost depends on scope, finish level, joinery and MEP requirements. General Dubai market ranges mentioned on this page run from approximately AED 200–450 per sq ft for light refurbishment to AED 1,500+ per sq ft for premium turnkey fit-out. These are planning references rather than Casa Kraft's rate card."
          }
        },
        {
          "@type": "Question",
          "name": "What's included in an office fit-out in Palm Jumeirah?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Office fit-out services can include space planning, partitions, custom joinery, lighting design, technology and cabling infrastructure, finish selection, MEP works and applicable authority approvals."
          }
        },
        {
          "@type": "Question",
          "name": "What is the timeframe to complete office interior design projects in Dubai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A Golden Mile-sized office fit-out typically runs roughly 6 to 10 weeks from design approval to handover. Larger or more complex office renovations involving MEP or structural work may take longer depending on scope and approvals."
          }
        },
        {
          "@type": "Question",
          "name": "Do you offer interior design services after working hours?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Evening and weekend work can be incorporated into the project schedule, particularly where businesses need to minimize disruption during normal working hours."
          }
        },
        {
          "@type": "Question",
          "name": "Can you design the office without closing down operations?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually, yes. Office fit-out work can be phased section by section or scheduled after hours and on weekends to allow the business to continue operating. A full gut renovation may require a temporary closure."
          }
        },
        {
          "@type": "Question",
          "name": "Can I redesign a rented office in Palm Jumeirah without landlord approval?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Cosmetic changes such as furniture, branding and soft finishes may not require the same approvals as construction work. Partitions, MEP changes and structural modifications typically require landlord approval and, where applicable, Nakheel approval."
          }
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": "https://casakraftinteriors.ae/office-interior-design-palm-jumeirah",
      "url": "https://casakraftinteriors.ae/office-interior-design-palm-jumeirah",
      "name": "Office Interior Design in Palm Jumeirah",
      "description": "Office interior design, renovation and fit-out services in Palm Jumeirah, Dubai.",
      "isPartOf": {
        "@type": "WebSite",
        "@id": "https://casakraftinteriors.ae/#website"
      },
      "about": {
        "@id": "https://casakraftinteriors.ae/office-interior-design-palm-jumeirah#service"
      },
      "mainEntity": {
        "@id": "https://casakraftinteriors.ae/office-interior-design-palm-jumeirah#service"
      },
      "breadcrumb": {
        "@id": "https://casakraftinteriors.ae/office-interior-design-palm-jumeirah#breadcrumb"
      }
    }
  ];

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schemaData),
          }}
        />
        {children}
      </body>
    </html>
  );
}