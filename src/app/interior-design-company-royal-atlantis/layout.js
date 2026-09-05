// =====================================================================
//  app/interior-design-company-royal-atlantis/layout.js
//
//  Standalone Atlantis The Royal Residences pillar.
//  Breadcrumb is flat: Home > Atlantis The Royal Residences.
//  No Palm Jumeirah anywhere — matches the two child pages, which both
//  declare this page as their parent.
//
//  URL stays as-is by your decision; the entity name is carried by the
//  title, H1, breadcrumb "name" and schema instead, which is where it
//  actually counts.
//
//  Nested layout — returns a fragment. No <html>, <head> or <body>.
//
//  The Organization block sits here rather than in app/layout.js, to
//  match how the apartment and penthouse pages are set up. It must stay
//  BYTE-IDENTICAL across all three. Change the phone or email on one and
//  you change it on all of them, or Google gets conflicting versions of
//  the business.
// =====================================================================

const SITE = 'https://casakraftinteriors.ae';
const PAGE_URL = `${SITE}/interior-design-company-royal-atlantis`;

export const metadata = {
  title: 'Interior Design Atlantis The Royal Residences | Casa Kraft',
  description:
    'Bespoke interior design, fit-out and renovation for apartments and penthouses in Atlantis The Royal Residences, Dubai. Call now.',

  authors: [{ name: 'Casa Kraft Interior Design & Renovation' }],
  publisher: 'Casa Kraft Interiors',

  metadataBase: new URL(SITE),

  alternates: {
    canonical: '/interior-design-company-royal-atlantis',
  },

  openGraph: {
    title: 'Interior Design Atlantis The Royal Residences | Casa Kraft',
    description:
      'Bespoke interior design, fit-out and renovation for apartments and penthouses in Atlantis The Royal Residences, Dubai.',
    url: PAGE_URL,
    siteName: 'Casa Kraft Interiors',
    locale: 'en_AE',
    type: 'website',
    images: [
      {
        // VERIFY this file exists in /public/images. Your other pages
        // reference .webp — check the extension matches the real file.
        url: `${SITE}/images/interior-design-atlantis-the-royal-residences.jpg`,
        width: 1200,
        height: 630,
        alt: 'Luxury interior design in Atlantis The Royal Residences, Dubai',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Interior Design Atlantis The Royal Residences | Casa Kraft',
    description:
      'Bespoke interior design, fit-out and renovation for apartments and penthouses in Atlantis The Royal Residences, Dubai.',
    images: [
      `${SITE}/images/interior-design-atlantis-the-royal-residences.jpg`,
    ],
  },
};

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    // -----------------------------------------------------------------
    //  1. THE BUSINESS — identical to the apartment and penthouse pages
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
      name: 'Interior Design Atlantis The Royal Residences',
      description:
        'Bespoke interior design, fit-out and renovation for apartments and penthouses in Atlantis The Royal Residences, Dubai.',
      inLanguage: 'en-AE',
      isPartOf: { '@id': `${SITE}/#website` },
      about: { '@id': `${SITE}/#organization` },
      mainEntity: { '@id': `${PAGE_URL}#service` },
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: `${SITE}/images/interior-design-atlantis-the-royal-residences.jpg`,
      },
    },

    // Two levels. This page is its own top-level location pillar, and
    // the apartment and penthouse pages both point up to it.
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
          // Last item takes no "item". Correct per Google's spec.
        },
      ],
    },

    // areaServed = where you WORK. address = where you ARE.
    // The original code put "Atlantis The Royal" in address. Never do that.
    {
      '@type': 'Service',
      '@id': `${PAGE_URL}#service`,
      url: PAGE_URL,
      name: 'Interior Design in Atlantis The Royal Residences',
      serviceType: 'Interior design, fit-out and renovation',
      provider: { '@id': `${SITE}/#organization` },
      areaServed: {
        '@type': 'Place',
        name: 'Atlantis The Royal Residences, Dubai',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Dubai',
          addressRegion: 'Dubai',
          addressCountry: 'AE',
        },
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Interior design services in Atlantis The Royal Residences',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Full Interior Design & Luxury Fit-Out',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Bespoke Joinery & Custom Furniture',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Luxury Living Room Interior Design',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Master Bedroom & Private Suite Design',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Luxury Kitchen & Bathroom Design',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Outdoor Terrace & Entertainment Area Design',
            },
          },
        ],
      },
    },

    // -----------------------------------------------------------------
    //  3. FAQ
    //
    //  >>> THESE MUST MATCH THE VISIBLE PAGE WORD FOR WORD. <<<
    //
    //  Your visible FAQs still say "villa" five times on a page about an
    //  apartment and penthouse tower, and give the showroom address as
    //  "Sheikh Zayed Road" instead of your real NAP. The wording below is
    //  the corrected version — copy these five questions and answers into
    //  the visible FAQ section verbatim.
    //
    //  Until you do, this markup does not describe the page and is
    //  non-compliant. If you would rather not touch the visible copy at
    //  all, delete this whole FAQPage node instead — no FAQ markup is
    //  better than FAQ markup that disagrees with the page.
    // -----------------------------------------------------------------
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How long does an interior design project take in Atlantis The Royal Residences?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Most projects run 8 to 20 weeks, depending on the size of the unit, the complexity of the design and the scope of work. Larger penthouses and highly customised schemes may need longer.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do you supply furniture and joinery?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. We supply bespoke joinery, custom furniture, wardrobes and TV cabinets from our own factory, alongside pieces from leading furniture brands.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which interior design styles do you work in?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We design in ultra-luxury, modern, contemporary, Arabic, transitional, classic and minimalist styles, matched to your preference and the architecture of your residence.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do you offer full renovation services?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Our renovation work covers flooring, ceilings, kitchens, bathrooms, bespoke joinery and lighting, delivered as a single turnkey package.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can I visit your showroom?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Our showroom is at The Curve Building, Showroom G11, Sheikh Zayed Service Road, Al Quoz, Dubai, where you can see material and finish samples in person.',
          },
        },
      ],
    },
  ],
};

export default function RoyalAtlantisLayout({ children }) {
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
//  WHAT CHANGED FROM THE VERSION YOU HAD
//
//  1. Palm Jumeirah removed from all five places: the meta description,
//     the OG description, the Twitter description, the WebPage
//     description, and the Service areaServed.
//
//  2. Breadcrumb cut from three levels to two. It previously declared
//     this page a child of /interior-design-palm-jumeirah, which
//     contradicts your two child pages — both name THIS page as their
//     parent. All three now agree.
//
//  3. Organization and WebSite nodes added, matching the apartment and
//     penthouse pages exactly. Without them the provider and isPartOf
//     references pointed at nodes that did not exist on this page.
//
//  4. Service given a url, and WebPage given mainEntity pointing at it.
//
//  STILL TO DO ON THIS PAGE (visible content, not this file):
//    - Meta title in your copy doc says "Atlantis The Royal Dubai"
//    - One H2 reads "Royal Atlantis Dubai" (reversed name)
//    - A testimonial says "Atlantis Royal house" — no houses in the tower
//    - FAQ showroom answer says "Sheikh Zayed Road", not your real NAP
//    - FAQs say "villa" five times
//    - The outdoor section describes the RESORT's grounds, not the
//      residences'
// =====================================================================