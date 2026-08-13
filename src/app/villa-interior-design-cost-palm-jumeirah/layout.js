import '../globals.css';

export const metadata = {
  title: "Villa Interior Design Cost Palm Jumeirah (2026 Guide) - Casa Kraft",
  description:
    "Complete guide to villa interior design costs in Palm Jumeirah, including pricing by villa size, type, and finish level. Get a free consultation today.",
  metadataBase: new URL('https://casakraftinteriors.ae/'),
  alternates: {
    canonical: '/villa-interior-design-cost-palm-jumeirah',
  },
  robots: {
    index: true,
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
