import "../globals.css";

/* Keep FAQs and process steps identical to the copy in PProjects.jsx */
const processSteps = [
  { title: "Consultation", text: "A call or a showroom meeting where we talk through your brief, how you live, your budget and your timing." },
  { title: "Site survey", text: "We measure the property, check the existing MEP and note the building or community rules that apply." },
  { title: "Design", text: "You get layouts, a materials board and 3D visuals, and we revise them until they're right." },
  { title: "Quotation", text: "An itemised BOQ that lists the design, civil works, MEP, joinery and approvals as separate lines. There are no lump-sum surprises." },
  { title: "Approvals", text: "We prepare the drawings and handle the Nakheel NOC, the Trakhees permit, DCD and building management." },
  { title: "Execution", text: "Civil and MEP works run on site while your joinery is made in our factory. You get weekly progress reports." },
  { title: "Handover", text: "We snag the property, deep clean it and walk you through it, then hand over the as-built drawings and warranty documents." },
];

const faqs = [
  { q: "How much does interior design cost in Palm Jumeirah?", a: "It depends on the property size, how much work is involved, the materials and the amount of joinery. A cosmetic apartment refresh is at the lower end. A full Signature Villa renovation with new MEP and custom joinery is at the top. We give you a fixed, itemised quotation after the site survey." },
  { q: "How long does a villa renovation in Palm Jumeirah take?", a: "Approvals usually come first and can take several weeks. After that, a cosmetic villa refresh is a matter of weeks on site. A full renovation with layout changes, new MEP and joinery usually takes a few months. You get a written programme with your quotation." },
  { q: "Do I need a Nakheel NOC to renovate on Palm Jumeirah?", a: "Yes, for anything beyond basic cosmetic work. Changes to the layout, MEP, structure, facade or outdoor areas need a Nakheel modification NOC. After that, the Nakheel-stamped drawings go to Trakhees for the building permit. We prepare and submit both for you." },
  { q: "Who issues building permits on Palm Jumeirah, Trakhees or Dubai Municipality?", a: "On Palm Jumeirah, Trakhees issues building permits, not Dubai Municipality. Dubai Civil Defence also reviews the work if fire or life-safety systems are affected." },
  { q: "Do you offer turnkey renovation in Palm Jumeirah?", a: "Yes. We handle the design, approvals, civil works, MEP, joinery, installation and handover under one contract. You deal with one project manager throughout." },
  { q: "Can I hire you for interior design only?", a: "Yes. We can provide layouts, 3D visuals, material specifications and a furniture plan for your own contractor to build from. Most clients choose turnkey so the design is built exactly as drawn." },
  { q: "Do you work in Shoreline, Golden Mile and other Palm towers?", a: "Yes. We regularly work under building management rules on the trunk, including fixed working hours, lift bookings, noise limits and protection of common areas. We get the building approvals before work starts." },
  { q: "Which materials work best in a beachfront home?", a: "Use marine-grade 316 stainless steel or PVD-coated metal fittings, and moisture-resistant boards for joinery. Choose porcelain or sealed stone floors and UV-stable, solution-dyed fabrics. Standard materials corrode, swell or fade quickly in the Palm's salt air and humidity." },
  { q: "Can you manage the project while I'm abroad?", a: "Yes. Many Palm Jumeirah owners live overseas. You get design reviews over video call, digital approvals for the drawings and samples, and weekly photo and video progress reports from your project manager." },
  { q: "Can you supply furniture as well?", a: "Yes. We make custom furniture in our own factory and can also source loose furniture, lighting and accessories. Your home is handed over fully furnished and ready to live in or rent." },
];

const SITE_URL = "https://casakraftinteriors.ae/";
const PAGE_URL = "https://casakraftinteriors.ae/interior-design-palm-jumeirah";
const TITLE = "Interior Design Company in Palm Jumeirah | Casa Kraft";
const DESCRIPTION =
  "Interior design company in Palm Jumeirah for villas and apartments. In-house design, Nakheel approvals, joinery and fit-out. Book a consultation.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/interior-design-palm-jumeirah" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "Casa Kraft Interior Design & Fitout",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Interior design company in Palm Jumeirah - Casa Kraft" }],
    type: "website",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og-image.jpg"] },
  icons: { icon: "/favicon.ico" },
};

export const viewport = { width: "device-width", initialScale: 1 };

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Interior Design Company in Palm Jumeirah",
      serviceType: "Residential interior design, renovation and turnkey fit-out",
      areaServed: { "@type": "Place", name: "Palm Jumeirah, Dubai, United Arab Emirates" },
      url: PAGE_URL,
      provider: {
        "@type": "HomeAndConstructionBusiness",
        "@id": `${SITE_URL}#organization`,
        name: "Casa Kraft Interiors",
        url: SITE_URL,
        logo: "https://casakraftinteriors.ae/logo-s-Black.png",
        image: "https://casakraftinteriors.ae/og-image.jpg",
        telephone: "+971586023677",
        email: "info@casakraftinteriors.ae",
        address: {
          "@type": "PostalAddress",
          streetAddress: "The Curve Building, Showroom G11, Sheikh Zayed Service Road, Al Quoz 3",
          addressLocality: "Dubai",
          addressCountry: "AE",
        },
      },
    },
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      about: { "@id": `${PAGE_URL}#service` },
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Interior Design Palm Jumeirah", item: PAGE_URL },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "HowTo",
      "@id": `${PAGE_URL}#process`,
      name: "Our Interior Design and Renovation Process",
      step: processSteps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.text })),
    },
  ],
};

export default function PalmJumeirahLayout({ children }) {
  return (
    <>
      <script
        id="palm-jumeirah-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      {children}
    </>
  );
}