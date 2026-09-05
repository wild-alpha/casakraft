// =====================================================================
//  app/apartment-interior-design-atlantis-the-royal-residences/layout.js
//
//  SELF-CONTAINED VERSION — no root layout edit required.
//  Paste over the layout.js already inside the route folder.
//
//  RENAME THE FOLDER to match the slug above first. Every URL in this
//  file uses the new slug; /atlantis-the-royal-apartment-interior-design
//  is gone, and the pillar's services grid already links to the new one.
//
//  Nested layout — returns a fragment. No <html>, <head> or <body>.
//  Your previous version rendered a full document inside the root
//  layout's document, which is what caused the hydration mismatch.
//
//  The Organization node lives here rather than in app/layout.js. That
//  works, but every page carrying it must use IDENTICAL values. When
//  you are ready, move the first two graph entries to app/layout.js and
//  delete them from here — then there is only one copy to maintain.
//
//  REMOVED and why:
//    Review                       No reviewRating, self-serving on your
//                                 own Organization, so Google renders
//                                 nothing. Unverifiable review markup
//                                 is a spam policy violation.
//    HowTo                        Google retired HowTo rich results in
//                                 2023. It also describes a task the
//                                 READER performs, not your sales
//                                 process. Your visible process steps
//                                 already do this job.
//    keywords                     Ignored by Google since 2009.
// =====================================================================

const SITE = 'https://casakraftinteriors.ae';
const PAGE_URL = `${SITE}/apartment-interior-design-atlantis-the-royal-residences`;

export const metadata = {
  title:
    'Apartment Interior Design, Atlantis The Royal Residences | Casa Kraft',
  description:
    'Bespoke apartment interior design in Atlantis The Royal Residences by Casa Kraft, with custom joinery, 3D planning, premium finishes.Call Now.',

  authors: [{ name: 'Casa Kraft Interior Design & Renovation' }],
  publisher: 'Casa Kraft Interiors',

  metadataBase: new URL(SITE),

  alternates: {
    canonical: '/apartment-interior-design-atlantis-the-royal-residences',
  },

  openGraph: {
    title:
      'Apartment Interior Design, Atlantis The Royal Residences | Casa Kraft',
    description:
      'Bespoke apartment interior design in Atlantis The Royal Residences by Casa Kraft, with custom joinery, 3D planning and premium finishes.',
    url: PAGE_URL,
    siteName: 'Casa Kraft Interiors',
    images: [
      {
        // VERIFY this file exists in /public/images before shipping.
        url: `${SITE}/images/atlantis-the-royal-residences-apartment-interior-design-og.jpg`,
        width: 1200,
        height: 630,
        alt: 'Luxury apartment interior design in Atlantis The Royal Residences, Dubai',
      },
    ],
    type: 'website',
    locale: 'en_AE',
  },

  twitter: {
    card: 'summary_large_image',
    title:
      'Apartment Interior Design, Atlantis The Royal Residences | Casa Kraft',
    description:
      'Bespoke apartment interior design in Atlantis The Royal Residences by Casa Kraft, with custom joinery, 3D planning and premium finishes.',
    images: [
      `${SITE}/images/atlantis-the-royal-residences-apartment-interior-design-og.jpg`,
    ],
  },
};

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    // -----------------------------------------------------------------
    //  1. THE BUSINESS
    //  Must be BYTE-IDENTICAL on every page that declares it.
    //  Duplication is fine; Google merges nodes sharing an @id. What
    //  broke things before was this page declaring a DIFFERENT phone,
    //  email and logo than your other pages did.
    // -----------------------------------------------------------------
    {
      '@type': 'HomeAndConstructionBusiness',
      '@id': `${SITE}/#organization`,
      name: 'Casa Kraft Interior Design & Renovation',
      alternateName: 'Casa Kraft Interiors',
      url: `${SITE}/`,

      logo: {
        '@type': 'ImageObject',
        '@id': `${SITE}/#logo`,
        url: `${SITE}/images/logo.svg`,
      },
      image: { '@id': `${SITE}/#logo` },

      // Both numbers are live. "telephone" carries the PRIMARY one and
      // should match whichever number your Google Business Profile
      // lists — if GBP shows the landline, swap these two.
      telephone: '+971586023677',
      email: 'info@casakraftinteriors.ae',
      priceRange: '$$$',

      address: {
        '@type': 'PostalAddress',
        streetAddress:
          'The Curve Building, Showroom G11, Sheikh Zayed Service Road',
        addressLocality: 'Al Quoz',
        addressRegion: 'Dubai',
        addressCountry: 'AE',
      },

      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+971586023677',
          contactType: 'Customer Service',
          areaServed: 'AE',
          availableLanguage: ['English', 'Arabic'],
        },
        {
          '@type': 'ContactPoint',
          telephone: '+97144208855',
          contactType: 'Sales',
          areaServed: 'AE',
          availableLanguage: ['English', 'Arabic'],
        },
      ],

      areaServed: { '@type': 'City', name: 'Dubai' },

      // Verify each resolves. One was previously written "hhttps://".
      sameAs: [
        'https://www.instagram.com/casakraftinteriors.ae/',
        'https://www.linkedin.com/company/110286081/',
        'https://www.pinterest.com/casakraftinteriors/',
        'https://www.facebook.com/p/Casa-Kraft-61575617962028/',
      ],
    },

    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      url: `${SITE}/`,
      name: 'Casa Kraft Interior Design & Renovation',
      publisher: { '@id': `${SITE}/#organization` },
      inLanguage: 'en-AE',
    },

    // -----------------------------------------------------------------
    //  2. THIS PAGE
    // -----------------------------------------------------------------
    {
      '@type': 'WebPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'Apartment Interior Design, Atlantis The Royal Residences',
      description:
        'Bespoke apartment interior design in Atlantis The Royal Residences by Casa Kraft, with custom joinery, 3D planning, premium finishes and a free consultation.',
      inLanguage: 'en-AE',
      isPartOf: { '@id': `${SITE}/#website` },
      about: { '@id': `${SITE}/#organization` },
      mainEntity: { '@id': `${PAGE_URL}#service` },
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
      // dateModified was hardcoded to 2026-09-03 and will go stale.
      // Either update it on every edit or drop the property.
    },

    // Three levels: this page is a child of the ATR pillar.
    // Nothing here touches the Palm Jumeirah cluster.
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Atlantis The Royal Residences',
          item: `${SITE}/interior-design-company-royal-atlantis`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Apartment Interior Design',
          // Last item takes no "item". Your old version included one.
        },
      ],
    },

    {
      '@type': 'Service',
      // Was scoped to the domain root (#atlantis-royal-apartment-service).
      // Page-specific services belong on the page's own @id.
      '@id': `${PAGE_URL}#service`,
      url: PAGE_URL,
      name: 'Apartment Interior Design in Atlantis The Royal Residences',
      serviceType: 'Interior design and renovation',
      description:
        "Full project scope covers 3D design, material and furniture selection, custom joinery (wardrobes, kitchens, TV units), soft furnishings, lighting design and installation, plus Casa Kraft managing the building-approval submission process on the client's behalf.",
      provider: { '@id': `${SITE}/#organization` },
      areaServed: {
        '@type': 'Place',
        name: 'Atlantis The Royal Residences, Dubai',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Apartment interior design services, Atlantis The Royal Residences',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Living and Dining Interior Design',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Kitchen Interior Design',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Bedroom and Bathroom Interior Design',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: 'Lighting Design' },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Curtains and Soft Furnishings',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Custom Joinery and Bespoke Furniture',
            },
          },
        ],
      },
    },

    // Matches the faqs array in DProjects.jsx.
    // ONLY Q1 changed: "Atlantis The Royal" -> "Atlantis The Royal
    // Residences". Make the same single edit in DProjects.jsx so the
    // visible text and the markup stay identical.
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Which interior design company can design apartments at Atlantis The Royal Residences?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Casa Kraft has executed over 200 interior designs and renovations for Dubai properties, where our internal team takes care of all aspects – design, bespoke joinery, and approval within a single contract.',
          },
        },
        {
          '@type': 'Question',
          name: "What's included in interior design for an apartment at this address?",
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A full project covers 3D design, material and furniture selection, custom joinery wardrobes, kitchens, TV units, soft furnishings, lighting design and installation, coordinated by a single in-house team rather than separate contractors. Scope can also cover a single room, such as a kitchen or primary bedroom, rather than the entire unit.',
          },
        },
        {
          '@type': 'Question',
          name: "How is custom interior design different from the developer's finish?",
          acceptedAnswer: {
            '@type': 'Answer',
            text: "The developer finish is the same specification applied across every unit in the building: fixed layout, standard materials, no personalization. Casa Kraft's custom design reworks layout, materials, and furniture around your brief specifically, backed by our own in-house joinery rather than the building's standard fit-out.",
          },
        },
        {
          '@type': 'Question',
          name: 'Can Casa Kraft renovate an apartment after handover, including a unit in a rental programme?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, most of our work at this address is post-handover renovation and re-design rather than first fit-out. For units placed in a managed rental programme, Casa Kraft can specify more durable, performance-grade materials and furniture built for higher turnover, without sacrificing the finish.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does Casa Kraft handle building-management approvals for interior changes?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Yes. Casa Kraft's in-house team prepares and submits the NOC application to building management before work begins, covering wet-area changes, joinery affecting risers, and any scope that needs sign-off managed as part of the project, not billed separately.",
          },
        },
        {
          '@type': 'Question',
          name: 'What affects the cost of apartment interior design at this address?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Cost depends on unit size, scope, material tier, and how much custom joinery and furniture are involved; see the Budget & Cost Factors section above. Casa Kraft scopes and quotes each project individually; book a free consultation and site visit for an itemized figure.',
          },
        },
        {
          '@type': 'Question',
          name: 'How long does a full interior design and fit-out project take?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Timeline depends on scope; a single-room refresh moves faster than a full multi-bedroom custom interior with imported materials and bespoke joinery. Casa Kraft confirms a project-specific schedule at the quotation stage, once design and material selections are finalized.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does Casa Kraft offer a free consultation?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. The initial consultation and site visit are free and include a discussion of your brief, budget range, and timeline, followed by a 3D concept before you commit to anything. Call or WhatsApp +971 58 602 3677 to book.',
          },
        },
      ],
    },
  ],
};

export default function AtlantisApartmentLayout({ children }) {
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
//  NOTE ON THE NAKHEEL WORDING
//
//  I removed "Nakheel" from the approvals FAQ above and left it as
//  "building management", because Nakheel is the master developer of
//  Palm Jumeirah while Atlantis The Royal Residences was developed by
//  Kerzner International.
//
//  VERIFY the real approval route for this specific building. If
//  Nakheel genuinely sits in the chain as master developer, put the
//  name back in — it is the strongest differentiator on the page and
//  the exact kind of detail a competitor cannot copy. If it does not,
//  the claim is wrong on a page selling that competence, and any owner
//  in that tower will spot it immediately.
//
//  Five places in DProjects.jsx and ApId.jsx carry the same claim.
//  Whatever you decide, make all of them agree with this file.
// =====================================================================