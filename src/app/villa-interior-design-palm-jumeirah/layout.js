import '../globals.css';

export const metadata = {
  title: "Modern Villa Interior Design, Palm Jumeirah | Casa Kraft",
  description:
    "Luxury villa interior design in Palm Jumeirah by Casa Kraft. Bespoke joinery, premium materials & complete design solutions. Book a free consultation!",
  keywords: [
    "villa interior design Palm Jumeirah",
    "modern villa interior design",
    "luxury villa design Dubai",
    "bespoke joinery Palm Jumeirah",
    "Casa Kraft Interior design and renovation",
  ],
  authors: [{ name: "Casa Kraft Interior design and renovation" }],
  publisher: "Casa Kraft Interiors",
  metadataBase: new URL("https://casakraftinteriors.ae"),
  alternates: {
    canonical: "/villa-interior-design-palm-jumeirah",
  },

  // ✅ OG Tags — page-specific
  openGraph: {
    title: "Modern Villa Interior Design, Palm Jumeirah | Casa Kraft",
    description:
      "Luxury villa interior design in Palm Jumeirah by Casa Kraft. Bespoke joinery, premium materials & complete design solutions. Book a free consultation!",
    url: "https://casakraftinteriors.ae/villa-interior-design-palm-jumeirah",
    siteName: "Casa Kraft Interiors",
    images: [
      {
        url: "https://casakraftinteriors.ae/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Modern Villa Interior Design, Palm Jumeirah - Casa Kraft",
      },
    ],
    type: "website",
    locale: "en_AE",
  },

  // ✅ Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Modern Villa Interior Design, Palm Jumeirah | Casa Kraft",
    description:
      "Luxury villa interior design in Palm Jumeirah by Casa Kraft. Bespoke joinery, premium materials & complete design solutions. Book a free consultation!",
    images: ["https://casakraftinteriors.ae/images/og-image.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}