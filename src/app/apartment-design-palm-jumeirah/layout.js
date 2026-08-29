import '../globals.css';

export const metadata = {
  title: "Apartment Design Palm Jumeirah | Casa Kraft Interiors",
  description:
    "Looking for apartment design in Palm Jumeirah? Casa Kraft offers luxury design, joinery, and fit-out under one roof. Free consultation",
  keywords: [
    "apartment interior design Palm Jumeirah",
    "apartment design Palm Jumeirah",
    "luxury apartment design Dubai",
    "bespoke joinery Palm Jumeirah",
    "Casa Kraft Interior design and renovation",
  ],
  authors: [{ name: "Casa Kraft Interior design and renovation" }],
  publisher: "Casa Kraft Interiors",
  metadataBase: new URL("https://casakraftinteriors.ae"),
  alternates: {
    canonical: "/apartment-design-palm-jumeirah",
  },

  // ✅ OG Tags — page-specific
  openGraph: {
    title: "Apartment Design Palm Jumeirah | Casa Kraft Interiors",
    description:
      "Looking for apartment design in Palm Jumeirah? Casa Kraft offers luxury design, joinery, and fit-out under one roof. Free consultation",
    url: "https://casakraftinteriors.ae/apartment-design-palm-jumeirah",
    siteName: "Casa Kraft Interiors",
    images: [
      {
        url: "https://casakraftinteriors.ae/images/apartment-design-palm-jumeirah-og.jpg",
        width: 1200,
        height: 630,
        alt: "Apartment Design Palm Jumeirah - Casa Kraft",
      },
    ],
    type: "website",
    locale: "en_AE",
  },

  // ✅ Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Apartment Design Palm Jumeirah | Casa Kraft Interiors",
    description:
      "Looking for apartment design in Palm Jumeirah? Casa Kraft offers luxury design, joinery, and fit-out under one roof. Free consultation",
    images: ["https://casakraftinteriors.ae/images/apartment-design-palm-jumeirah-og.jpg"],
  },
};

const apartmentDesignSchema = {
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
          "name": "Palm Jumeirah, Dubai"
        },
        {
          "@type": "Place",
          "name": "Damac Hills, Dubai"
        },
        {
          "@type": "Place",
          "name": "Bluewaters Dubai"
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
          "name": "Dubai Creek Harbour"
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
      "name": "Casa Kraft Interiors",
      "publisher": {
        "@id": "https://casakraftinteriors.ae/#organization"
      }
    },
    {
      "@type": "WebPage",
      "@id": "https://casakraftinteriors.ae/apartment-design-palm-jumeirah#webpage",
      "url": "https://casakraftinteriors.ae/apartment-design-palm-jumeirah",
      "name": "Apartment Design Palm Jumeirah | Casa Kraft Interiors",
      "description": "Luxury apartment interior design in Palm Jumeirah by Casa Kraft. Bespoke joinery, furniture, lighting and turnkey fit-out managed by one team.",
      "inLanguage": "en-AE",
      "isPartOf": {
        "@id": "https://casakraftinteriors.ae/#website"
      },
      "about": {
        "@id": "https://casakraftinteriors.ae/apartment-design-palm-jumeirah#service"
      },
      "breadcrumb": {
        "@id": "https://casakraftinteriors.ae/apartment-design-palm-jumeirah#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://casakraftinteriors.ae/apartment-design-palm-jumeirah#service"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://casakraftinteriors.ae/apartment-design-palm-jumeirah#breadcrumb",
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
          "name": "Interior Design Palm Jumeirah",
          "item": "https://casakraftinteriors.ae/interior-design-palm-jumeirah"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Apartment Design Palm Jumeirah",
          "item": "https://casakraftinteriors.ae/apartment-design-palm-jumeirah"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://casakraftinteriors.ae/apartment-design-palm-jumeirah#service",
      "serviceType": "Apartment Interior Design",
      "name": "Apartment Interior Design in Palm Jumeirah",
      "description": "Luxury apartment interior design in Palm Jumeirah, including space planning, custom joinery, furniture, materials, lighting and fit-out coordination.",
      "provider": {
        "@id": "https://casakraftinteriors.ae/#organization"
      },
      "areaServed": {
        "@type": "Place",
        "name": "Palm Jumeirah, Dubai"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Apartment Interior Design Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Living Room Interior Design"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Bedroom Interior Design"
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
              "name": "Custom Joinery and Bespoke Furniture"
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
          }
        ]
      },
      "url": "https://casakraftinteriors.ae/apartment-design-palm-jumeirah"
    },
    {
      "@type": "FAQPage",
      "@id": "https://casakraftinteriors.ae/apartment-design-palm-jumeirah#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How much does apartment interior design cost in Palm Jumeirah?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Apartment interior design cost depends on the property's size, design style, material choices, joinery requirements and the amount of fit-out work involved. Casa Kraft provides a tailored quote after an initial site inspection rather than using a fixed price list."
          }
        },
        {
          "@type": "Question",
          "name": "Who is the best apartment interior design company in Palm Jumeirah?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Casa Kraft Interiors has 8+ years of residential design experience and more than 200 completed residential projects. The company provides interior design, custom joinery, furniture, fit-out coordination and approval support under one team."
          }
        },
        {
          "@type": "Question",
          "name": "How long does apartment interior design take in Palm Jumeirah?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Project timelines depend on the apartment size, scope, design requirements, material selection and amount of fit-out work involved. Casa Kraft confirms the expected timeline after assessing the project requirements."
          }
        },
        {
          "@type": "Question",
          "name": "What is included in apartment interior design in Palm Jumeirah?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Apartment interior design can include space planning, 3D design, custom joinery, materials and furniture selection, lighting, soft furnishings and fit-out execution. Approval and NOC coordination can also be included where required."
          }
        },
        {
          "@type": "Question",
          "name": "Do I need building management approval or a NOC to renovate my apartment in Palm Jumeirah?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Approval requirements depend on the building and the scope of work. Cosmetic changes may require fewer approvals, while work involving plumbing, electrical systems, partitions or other building elements may require building management approval or an NOC. Casa Kraft can coordinate the required submissions as part of the project."
          }
        },
        {
          "@type": "Question",
          "name": "Can you design a rented apartment, or only owned units?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Casa Kraft can design both rented and owner-occupied apartments, subject to the landlord and building management requirements. Any work requiring approval can be identified before execution begins."
          }
        },
        {
          "@type": "Question",
          "name": "Can you design small apartments in Palm Jumeirah?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Casa Kraft can optimize smaller apartments through careful space planning, multifunctional furniture and custom storage designed around the available space."
          }
        },
        {
          "@type": "Question",
          "name": "Do you offer smart home integration as part of apartment design?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Smart home features such as lighting scenes, climate control, motorized blinds and other integrated systems can be considered during the design stage so that wiring and installation requirements are planned before fit-out."
          }
        },
        {
          "@type": "Question",
          "name": "Do you provide custom furniture for apartments in Palm Jumeirah?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Casa Kraft's in-house joinery workshop produces custom wardrobes, kitchen units, TV units and storage designed to suit the dimensions and requirements of each apartment."
          }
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
            __html: JSON.stringify(apartmentDesignSchema),
          }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}