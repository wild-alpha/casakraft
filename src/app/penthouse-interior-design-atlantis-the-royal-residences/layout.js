// =====================================================================
//  app/penthouse-interior-design-atlantis-the-royal-residences/layout.js
//
//  RENAME THE FOLDER to match the slug above. The canonical, OG url and
//  every @id below use the new slug.
//
//  Nested layout — returns a fragment. No <html>, <head> or <body>.
//  Your version rendered a full document inside the root layout's
//  document, which is the hydration mismatch you saw on this page in
//  your very first message.
//
//  REMOVED and why:
//    Review          Two reviews with no reviewRating, self-serving on
//                    your own Organization, so Google renders nothing.
//                    Unverifiable review markup is a spam violation.
//    HowTo           Google retired HowTo rich results in 2023, and it
//                    describes a task the READER performs, not your
//                    process.
//    offers          Offer + UnitPriceSpecification on a Service
//                    produces no rich result, and the entries had no
//                    `price` field, which throws warnings in the Rich
//                    Results Test. Your VISIBLE cost table in ApId.jsx
//                    is the real asset here — keep that.
//    keywords        Ignored by Google since 2009.
//    globals.css     Stylesheets belong in the root layout.
//
//  The Organization block is now byte-identical to the apartment page.
//  Yours had email info@casakraft.ae (wrong domain), no contactPoint,
//  and addressLocality "Al Quoz 3".
// =====================================================================

const SITE = 'https://casakraftinteriors.ae';
const PAGE_URL = `${SITE}/penthouse-interior-design-atlantis-the-royal-residences`;

export const metadata = {
  title:
    'Penthouse Interior Design, Atlantis The Royal Residences | Casa Kraft',
  description:
    'Interior design and turnkey fit-out for single-level, duplex and triplex penthouses in Atlantis The Royal Residences. Custom joinery, 3D designs. Call Now',

  authors: [{ name: 'Casa Kraft Interior Design & Renovation' }],
  publisher: 'Casa Kraft Interiors',

  metadataBase: new URL(SITE),

  alternates: {
    canonical: '/penthouse-interior-design-atlantis-the-royal-residences',
  },

  openGraph: {
    title:
      'Penthouse Interior Design, Atlantis The Royal Residences | Casa Kraft',
    description:
      'Interior design and turnkey fit-out for single-level, duplex and triplex penthouses in Atlantis The Royal Residences.',
    url: PAGE_URL,
    siteName: 'Casa Kraft Interiors',
    images: [
      {
        // VERIFY this file exists in /public/images before shipping.
        url: `${SITE}/images/penthouse-interior-design-atlantis-the-royal-residences-og.jpg`,
        width: 1200,
        height: 630,
        alt: 'Luxury penthouse interior design in Atlantis The Royal Residences, Dubai',
      },
    ],
    type: 'website',
    locale: 'en_AE',
  },

  twitter: {
    card: 'summary_large_image',
    title:
      'Penthouse Interior Design, Atlantis The Royal Residences | Casa Kraft',
    description:
      'Interior design and turnkey fit-out for single-level, duplex and triplex penthouses in Atlantis The Royal Residences.',
    images: [
      `${SITE}/images/penthouse-interior-design-atlantis-the-royal-residences-og.jpg`,
    ],
  },
};

const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HomeAndConstructionBusiness",
        "@id": "https://casakraftinteriors.ae/#organization",
        "name": "Casa Kraft Interior Design & Renovation",
        "alternateName": "Casa Kraft Interiors",
        "url": "https://casakraftinteriors.ae/",
        "logo": {
          "@type": "ImageObject",
          "@id": "https://casakraftinteriors.ae/#logo",
          "url": "https://casakraftinteriors.ae/images/logo.svg"
        },
        "image": {
          "@id": "https://casakraftinteriors.ae/#logo"
        },
        "telephone": "+971586023677",
        "email": "info@casakraftinteriors.ae",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "The Curve Building, Showroom G11, Sheikh Zayed Service Road",
          "addressLocality": "Al Quoz",
          "addressRegion": "Dubai",
          "addressCountry": "AE"
        },
        "areaServed": {
          "@type": "City",
          "name": "Dubai"
        },
        "sameAs": [
          "https://www.instagram.com/casakraftinteriors.ae/",
          "https://www.linkedin.com/company/110286081/",
          "https://www.pinterest.com/casakraftinteriors/",
          "https://www.facebook.com/p/Casa-Kraft-61575617962028/"
        ],
        "priceRange": "$$$",
        "contactPoint": [
          {
            "@type": "ContactPoint",
            "telephone": "+971586023677",
            "contactType": "Customer Service",
            "areaServed": "AE",
            "availableLanguage": [
              "English",
              "Arabic"
            ]
          },
          {
            "@type": "ContactPoint",
            "telephone": "+97144208855",
            "contactType": "Sales",
            "areaServed": "AE",
            "availableLanguage": [
              "English",
              "Arabic"
            ]
          }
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
        "@id": "https://casakraftinteriors.ae/penthouse-interior-design-atlantis-the-royal-residences#webpage",
        "url": "https://casakraftinteriors.ae/penthouse-interior-design-atlantis-the-royal-residences",
        "name": "Penthouse Interior Design in Atlantis The Royal Residences | Casa Kraft",
        "description": "Transform your Atlantis The Royal Residences penthouse with Casa Kraft. Luxury interiors, custom joinery, 3D design, and turnkey fit-out. Book a consultation.",
        "inLanguage": "en-AE",
        "isPartOf": {
          "@id": "https://casakraftinteriors.ae/#website"
        },
        "about": {
          "@id": "https://casakraftinteriors.ae/#organization"
        },
        "breadcrumb": {
          "@id": "https://casakraftinteriors.ae/penthouse-interior-design-atlantis-the-royal-residences#breadcrumb"
        },
        "mainEntity": {
          "@id": "https://casakraftinteriors.ae/penthouse-interior-design-atlantis-the-royal-residences-residences#service"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://casakraftinteriors.ae/penthouse-interior-design-atlantis-the-royal-residences#breadcrumb",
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
            "name": "Atlantis The Royal Residences",
            "item": "https://casakraftinteriors.ae/interior-design-company-royal-atlantis"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Penthouse Interior Design"
          }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://casakraftinteriors.ae/penthouse-interior-design-atlantis-the-royal-residences-residences#service",
        "name": "Penthouse Interior Design in Atlantis The Royal Residences",
        "serviceType": "Interior Design and Fit-Out",
        "description": "Interior design and fit-out for single-level, duplex, and triplex penthouses, including Sky Court and Garden Suite layouts. Scope covers space planning, 3D design, custom joinery, staircases, terraces and pool decks, lighting, smart-home integration, and Nakheel/building-approval submission handled on the client's behalf.",
        "provider": {
          "@id": "https://casakraftinteriors.ae/#organization"
        },
        "areaServed": {
          "@type": "Place",
          "name": "Atlantis The Royal Residences, Dubai"
        },
        "url": "https://casakraftinteriors.ae/penthouse-interior-design-atlantis-the-royal-residences-residences",
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Penthouse Interior Design Services in Atlantis The Royal Residences",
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
        "@id": "https://casakraftinteriors.ae/penthouse-interior-design-atlantis-the-royal-residences#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How much does penthouse interior design cost in Atlantis The Royal Residences?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Cost depends heavily on scope, floor count, terrace and pool-deck work, and how much custom joinery and furniture are involved. Casa Kraft doesn't publish a flat rate for penthouse interior design at this address; an itemized quote follows the site visit. Book a free consultation for a project-specific figure."
            }
          },
          {
            "@type": "Question",
            "name": "Who is the best interior design company for penthouses in Atlantis The Royal Residences?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Casa Kraft has delivered 200+ residential interior design and renovation projects across Dubai, with an in-house team covering design, custom joinery, and Nakheel approvals under one contract. The right fit depends on your penthouse's scope and floor count. Book a free consultation for a specific recommendation."
            }
          },
          {
            "@type": "Question",
            "name": "What's included in penthouse interior design in Atlantis The Royal Residences?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A full project covers 3D design across every floor, material and furniture selection, custom joinery including staircases on multi-level units, terrace and pool-deck design, lighting, and installation, coordinated by one in-house team. Scope can also cover a single floor or room rather than the entire residence."
            }
          },
          {
            "@type": "Question",
            "name": "How long does penthouse interior design take in Atlantis The Royal Residences?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Timeline depends on scope; a single-level penthouse moves faster than a multi-floor duplex or triplex with imported materials and custom staircase joinery. Casa Kraft confirms a project-specific schedule at the quotation stage, once design and material selections are finalized."
            }
          },
          {
            "@type": "Question",
            "name": "What's the difference between designing a penthouse and a regular apartment in Atlantis The Royal Residences?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A penthouse typically spans a larger footprint, sometimes across two or three floors, with a private terrace or pool-deck space that a standard apartment doesn't have. Design has to carry one consistent material and lighting language across every level, backed by Casa Kraft's in-house joinery rather than the building's standard fit-out."
            }
          },
          {
            "@type": "Question",
            "name": "Do I need Nakheel approval to renovate a penthouse in Atlantis The Royal Residences?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Casa Kraft's in-house team prepares and submits the NOC application to Nakheel and building management before work begins, covering wet-area changes, structural elements between floors, and any scope that needs sign-off managed as part of the project, not billed separately."
            }
          },
          {
            "@type": "Question",
            "name": "Can I renovate my penthouse in Atlantis The Royal Residences after handover?",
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
      }
    ]
  };

export default function AtlantisPenthouseLayout({ children }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {children}
    </>
  );
}

// =====================================================================
//  NAKHEEL IS CORRECT — I kept it.
//  Your homepage lists the approval bodies you handle as Dubai
//  Municipality, Dubai Civil Defence, EMAAR, NAKHEEL, DAMAC and
//  Trakhees. So the claim stands on this page.
//
//  Restore it on the APARTMENT page too — I stripped it there only
//  because I could not verify it at the time.
// =====================================================================