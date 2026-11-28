import "../globals.css";
import { project, SITE_URL } from "./VHeroSection";

const pageUrl = `${SITE_URL}${project.slug}`;
const abs = (src) => `${SITE_URL}${encodeURI(src)}`;
const { details } = project;

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: project.metaTitle,
  description: project.metaDescription,
  keywords: project.keywords,
  authors: [{ name: "Casa Kraft Interiors" }],
  alternates: { canonical: project.slug },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: pageUrl,
    siteName: "Casa Kraft Interiors",
    locale: "en_AE",
    title: project.metaTitle,
    description: project.metaDescription,
    images: [
      {
        url: project.heroImage.src,
        width: project.heroImage.width,
        height: project.heroImage.height,
        alt: project.heroImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: project.metaTitle,
    description: project.metaDescription,
    images: [project.heroImage.src],
  },
};

/* One connected JSON-LD graph: WebPage → project (CreativeWork) → Organization */
const organization = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Casa Kraft Interiors",
  url: `${SITE_URL}/`,
  telephone: "+971586023677",
  address: {
    "@type": "PostalAddress",
    streetAddress: "The Curve Building, Showroom G11, Sheikh Zayed Service Road",
    addressLocality: "Al Quoz 3",
    addressRegion: "Dubai",
    addressCountry: "AE",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: project.metaTitle,
      description: project.metaDescription,
      inLanguage: "en",
      isPartOf: {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "Casa Kraft Interiors",
      },
      primaryImageOfPage: { "@id": `${pageUrl}#primaryimage` },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      about: { "@id": `${pageUrl}#project` },
    },
    {
      "@type": "ImageObject",
      "@id": `${pageUrl}#primaryimage`,
      url: abs(project.heroImage.src),
      width: project.heroImage.width,
      height: project.heroImage.height,
      caption: project.heroImage.alt,
    },
    {
      "@type": "CreativeWork",
      "@id": `${pageUrl}#project`,
      name: project.name,
      headline: project.h1,
      description: project.summary,
      url: pageUrl,
      genre: "Residential apartment interior design and fit-out",
      keywords: project.keywords.join(", "),
      image: project.gallery.map((img) => abs(img.src)),
      creator: organization,
      locationCreated: {
        "@type": "Place",
        name: `${project.building}, ${project.community}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: project.community,
          addressRegion: "Dubai",
          addressCountry: "AE",
        },
      },
      ...(details.completionYear && { dateCreated: details.completionYear }),
      ...(project.materials.length > 0 && {
        material: project.materials.map((m) => m.name),
      }),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/gallery` },
        { "@type": "ListItem", position: 3, name: project.name, item: pageUrl },
      ],
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}