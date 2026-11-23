import "./globals.css";
import Script from "next/script";

const GA_MEASUREMENT_ID = "G-WXLLXZ9HRM";

export const metadata = {
  title: "Interior Design Company in Dubai | Casa Kraft Interiors",
  description:
    "Design, fit-out and approvals under one contract. Villa, apartment and office interiors across Dubai — DCD & DM approved, 4.9★ on Google. Free consultation.",
  metadataBase: new URL("https://casakraftinteriors.ae"),
  alternates: { canonical: "https://casakraftinteriors.ae" },
  openGraph: {
    title: "Interior Design Company in Dubai | Casa Kraft Interiors",
    description:
      "Design, fit-out and approvals under one contract. Villa, apartment and office interiors across Dubai — DCD & DM approved, 4.9★ on Google. Free consultation.",
    url: "https://casakraftinteriors.ae",
    siteName: "Casa Kraft Interiors",
    images: [
      {
        url: "https://casakraftinteriors.ae/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Casa Kraft Interiors - Interior Design Company in Dubai",
      },
    ],
    locale: "en_AE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Interior Design Company in Dubai | Casa Kraft Interiors",
    description:
      "Design, fit-out and approvals under one contract. Villa, apartment and office interiors across Dubai — DCD & DM approved, 4.9★ on Google. Free consultation.",
    images: [
      {
        url: "https://casakraftinteriors.ae/images/og-image.jpg",
        alt: "Casa Kraft Interiors - Interior Design Company in Dubai",
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* ─── Google Analytics — deferred to idle time so it never competes with LCP (§7.2) ─── */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="lazyOnload"
        />
        <Script id="ga4-init" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}', {
              page_path: window.location.pathname,
            });
          `}
        </Script>

        {/* ─── Global Robots Meta ─── */}
        <meta
          name="robots"
          content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
        />

        {/*
          ─── Schema: Organization/LocalBusiness + WebSite (Global, §5) ───
          Organization and LocalBusiness merged into one node — they were
          duplicate entities with no relationship before. SiteNavigationElement
          ItemList removed entirely — Google doesn't consume it, it was pure payload.

          NOTE: the WebPage node from §5 of the audit is intentionally NOT here.
          This layout renders on every route. A hardcoded WebPage node with the
          homepage's url/@id would make every single page on the site claim to
          BE the homepage. WebPage has to be emitted per-page (its own url,
          @id, name, dateModified) — add it in app/page.js for the homepage,
          and the equivalent for every other route.
        */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": ["LocalBusiness", "HomeAndConstructionBusiness", "GeneralContractor"],
                  "@id": "https://casakraftinteriors.ae/#organization",
                  name: "Casa Kraft Interiors",
                  // No trailing slash — matches the canonical/og:url Next.js actually renders
                  url: "https://casakraftinteriors.ae",
                  logo: {
                    "@type": "ImageObject",
                    // TODO [NEED]: confirm this square PNG exists — logo.svg (600×60) is banner-shaped and SVG isn't valid for this field
                    url: "https://casakraftinteriors.ae/images/logo-512.png",
                    width: 512,
                    height: 512,
                  },
                  // TODO [NEED]: confirm this real photo exists at this path
                  image: "https://casakraftinteriors.ae/images/showroom-exterior-al-quoz-dubai.jpg",
                  description:
                    "Interior design and renovation company in Dubai delivering design, fit-out, MEP and government approvals under a single contract for villas, apartments, offices and commercial spaces.",
                  // foundingDate — TODO [NEED]: add once confirmed, e.g. "2016-01-01".
                  // Omitted rather than shipping a placeholder string, since an invalid
                  // date value would fail Rich Results validation.
                  telephone: "+971586023677",
                  email: "info@casakraftinteriors.ae",
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: "The Curve Building, Showroom G11, Sheikh Zayed Service Road, Al Quoz 3",
                    addressLocality: "Dubai",
                    addressRegion: "Dubai",
                    addressCountry: "AE",
                  },
                  geo: {
                    "@type": "GeoCoordinates",
                    latitude: 25.1629431,
                    longitude: 55.2349839,
                  },
                  hasMap: "https://www.google.com/maps/place/?q=place_id:ChIJ_y_kaUNpXz4RKnN1zoSKCH0",
                  openingHoursSpecification: [
                    {
                      "@type": "OpeningHoursSpecification",
                      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                      opens: "10:00",
                      closes: "19:00",
                    },
                  ],
                  // Matches the per-sq-ft pricing stated in the homepage FAQ
                  priceRange: "AED 150 - AED 800 per sq ft",
                  currenciesAccepted: "AED",
                  areaServed: [
                    { "@type": "City", name: "Dubai" },
                    { "@type": "Place", name: "Palm Jumeirah" },
                    { "@type": "Place", name: "Downtown Dubai" },
                    { "@type": "Place", name: "Dubai Marina" },
                    { "@type": "Place", name: "Business Bay" },
                    { "@type": "Place", name: "Bluewaters Island" },
                  ],
                  knowsAbout: [
                    "Interior design",
                    "Interior fit-out",
                    "Villa renovation",
                    "Dubai Municipality approvals",
                    "Dubai Civil Defence approvals",
                    "MEP coordination",
                    "Bespoke joinery",
                  ],
                  sameAs: [
                    "https://www.instagram.com/casakraftinteriors.ae/",
                    "https://www.linkedin.com/company/110286081/",
                    "https://www.pinterest.com/casakraftinteriors/",
                    // TODO [NEED]: add real Facebook page URL once confirmed — do not use facebook.com root
                  ],
                  hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: "Interior Design & Renovation Services",
                    itemListElement: [
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Villa Interior Design", url: "https://casakraftinteriors.ae/villa-interior-design-dubai" } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Apartment Interior Design", url: "https://casakraftinteriors.ae/apartment-interior-design-dubai" } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Office Interior Design", url: "https://casakraftinteriors.ae/office-interior-design-dubai" } },
                      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Custom Furniture & Joinery", url: "https://casakraftinteriors.ae/custom-furniture-joinery-dubai" } },
                    ],
                  },
                },
                {
                  "@type": "WebSite",
                  "@id": "https://casakraftinteriors.ae/#website",
                  url: "https://casakraftinteriors.ae",
                  name: "Casa Kraft Interiors",
                  publisher: { "@id": "https://casakraftinteriors.ae/#organization" },
                  inLanguage: "en",
                },
              ],
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}