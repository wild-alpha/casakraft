import "../globals.css";

export const metadata = {
  title: "Villa Renovation Company in Dubai | Casa Kraft Interiors",

  description:
    "Casa Kraft Interiors is a villa renovation company in Dubai offering complete villa remodeling, fit-out, civil works, MEP, custom joinery and approvals.",

  keywords: [
    "villa renovation company Dubai",
    "villa renovation Dubai",
    "luxury villa renovation Dubai",
    "villa remodeling Dubai",
    "villa fit out Dubai",
  ],

  authors: [{ name: "Casa Kraft Interiors" }],

  metadataBase: new URL("https://casakraftinteriors.ae"),

  alternates: {
    canonical: "/villa-renovation-company-dubai",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Villa Renovation Company in Dubai | Casa Kraft Interiors",
    description:
      "Complete villa renovation, remodeling and fit-out services in Dubai by Casa Kraft Interiors.",
    url: "https://casakraftinteriors.ae/villa-renovation-company-dubai",
    siteName: "Casa Kraft Interiors",
    type: "website",
    locale: "en_AE",
  },

  twitter: {
    card: "summary_large_image",
    title: "Villa Renovation Company in Dubai | Casa Kraft Interiors",
    description:
      "Complete villa renovation, remodeling and fit-out services in Dubai by Casa Kraft Interiors.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* Service Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              "@id":
                "https://casakraftinteriors.ae/villa-renovation-company-dubai#service",
              name: "Villa Renovation Services in Dubai",
              description:
                "Complete villa renovation, remodeling and fit-out services in Dubai, including civil works, MEP, custom joinery and project approvals.",
              serviceType: "Villa Renovation",
              url: "https://casakraftinteriors.ae/villa-renovation-company-dubai",

              provider: {
                "@type": "Organization",
                name: "Casa Kraft Interiors",
                url: "https://casakraftinteriors.ae/",
              },

              areaServed: {
                "@type": "City",
                name: "Dubai",
                containedInPlace: {
                  "@type": "Country",
                  name: "United Arab Emirates",
                },
              },
            }),
          }}
        />

        {/* WebPage Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              "@id":
                "https://casakraftinteriors.ae/villa-renovation-company-dubai#webpage",
              name: "Villa Renovation Company in Dubai",
              url: "https://casakraftinteriors.ae/villa-renovation-company-dubai",
              description:
                "Villa renovation, remodeling and fit-out services in Dubai by Casa Kraft Interiors.",
              isPartOf: {
                "@type": "WebSite",
                name: "Casa Kraft Interiors",
                url: "https://casakraftinteriors.ae/",
              },
            }),
          }}
        />

        {/* Breadcrumb Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://casakraftinteriors.ae/",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Services",
                  item: "https://casakraftinteriors.ae/services",
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: "Villa Renovation Company Dubai",
                  item:
                    "https://casakraftinteriors.ae/villa-renovation-company-dubai",
                },
              ],
            }),
          }}
        />

        {children}
      </body>
    </html>
  );
}