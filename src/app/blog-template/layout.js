import '../globals.css';

export const metadata = {
  title: "5 Modern Apartment Interior Design Tips in 2025 by casakraft",
  description:
    "Discover modern apartment interior designs in 2025. Explore 5 trending styles in Dubai, from minimalism to boho, for elegant living spaces.",
  metadataBase: new URL('https://casakraftinteriors.ae/'),
  alternates: {
    canonical: '/blog-template',
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}