import '../globals.css';

export const metadata = {
  title: "Restaurant Interior Design in Palm Jumeirah - Casa Kraft",
  description:
    "Create an unforgettable dining experience with restaurant interior design in Palm Jumeirah. Custom dining, café, and beachfront spaces by Casa Kraft. Call us!",
  keywords: [
    "restaurant interior design Palm Jumeirah",
    "restaurant fit out Palm Jumeirah",
    "commercial interior design Dubai",
    "restaurant renovation Palm Jumeirah",
    "Casa Kraft Interior design and renovation",
  ],
  authors: [{ name: "Casa Kraft Interior design and renovation" }],
  publisher: "Casa Kraft Interiors",
  metadataBase: new URL("https://casakraftinteriors.ae"),
  alternates: {
    canonical: "/restaurant-interior-palm-jumeirah",
  },

  // ✅ OG Tags — page-specific
  openGraph: {
    title: "Restaurant Interior Design in Palm Jumeirah - Casa Kraft",
    description:
      "Create an unforgettable dining experience with restaurant interior design in Palm Jumeirah. Custom dining, café, and beachfront spaces by Casa Kraft. Call us!",
    url: "https://casakraftinteriors.ae/restaurant-interior-palm-jumeirah",
    siteName: "Casa Kraft Interiors",
    images: [
      {
        url: "https://casakraftinteriors.ae/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Restaurant Interior Design in Palm Jumeirah - Casa Kraft",
      },
    ],
    type: "website",
    locale: "en_AE",
  },

  // ✅ Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Restaurant Interior Design in Palm Jumeirah - Casa Kraft",
    description:
      "Create an unforgettable dining experience with restaurant interior design in Palm Jumeirah. Custom dining, café, and beachfront spaces by Casa Kraft. Call us!",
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