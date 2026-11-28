import Image from "next/image";
import Link from "next/link";

/* ================================================================== */
/*  ACACIA 3 BEDROOM APARTMENT – PROJECT DATA (used by layout.js,     */
/*  VHeroSection.jsx and VPBody.jsx)                                   */
/*  Everything on the page, the meta tags and the JSON-LD schema is    */
/*  built from this file. Fill the empty "" fields with REAL project   */
/*  facts – empty fields are hidden on the live site automatically     */
/*  (in `npm run dev` they show an amber "Add in VHeroSection.jsx" hint).   */
/* ================================================================== */

export const SITE_URL = "https://casakraftinteriors.ae";

export const project = {
  slug: "/acacia-3-bedroom-apartment",
  name: "Acacia 3 Bedroom Apartment",
  h1: "Acacia 3 Bedroom Apartment Interior Design, Dubai Hills",
  building: "Acacia",
  community: "Dubai Hills Estate",
  city: "Dubai",

  /* ---------- SEO ---------- */
  metaTitle: "Acacia 3 Bedroom Apartment Design, Dubai Hills | Casa Kraft",
  metaDescription:
    "See how Casa Kraft designed, renovated and fitted out a 3 bedroom apartment in Acacia, Dubai Hills Estate – project details, materials and full gallery.",
  keywords: [
    "Acacia 3 bedroom apartment",
    "Acacia Dubai Hills interior design",
    "3 bedroom apartment interior design Dubai",
    "Dubai Hills apartment interior design",
    "apartment renovation Dubai Hills",
    "apartment fit-out Dubai",
  ],

  /* Short intro shown in the hero */
  summary:
    "An elegant family home in Dubai Hills Estate, planned room by room to balance comfort, sophistication and calm – designed, renovated and fitted out by Casa Kraft Interiors.",

  /* ---------- PROJECT AT A GLANCE ---------- */
  details: {
    status: "Completed",
    location: "Acacia, Dubai Hills Estate, Dubai",
    propertyType: "3 Bedroom Apartment",
    size: "3,500 Sq. Ft.", //            TODO e.g. "1,950 sq ft"
    completionYear: "2025", //  TODO e.g. "2024"  (also used as dateCreated in schema)
    duration: "4 Months", //        TODO e.g. "10 weeks"
    scope: "Interior design, renovation & full fit-out",
    style: "Contemporary Luxury Minimalism", //           TODO e.g. "Warm contemporary"
  },

  /* ---------- SCOPE OF WORK (verify against the actual contract) ---------- */
  scope: [
    "Interior design concept and space planning",
    "3D visualisation",
    "Renovation works",
    "Full interior fit-out",
    "Custom joinery from our in-house workshop",
    "Material, furniture and lighting selection",
  ],

  /* ---------- DESIGN APPROACH (DRAFT – edit to match the real project) ---------- */
  approach: [
    "Casa Kraft Interiors works across modern, contemporary and timeless styles, and this Dubai Hills apartment shows how that flexibility turns into a finished home: elegant where it is seen, practical where it is lived in.",
    "Finishes, furniture and lighting were selected together so the living spaces and bedrooms read as one connected design rather than a collection of separate rooms, with custom joinery made to the apartment's exact dimensions.",
  ],

  /* ---------- MATERIALS & FINISHES ----------
     Add only materials actually used, e.g.:
     { name: "Large-format porcelain", usedIn: "Living, dining and corridors" },
     { name: "Oak veneer joinery",     usedIn: "Wardrobes and TV wall" },
     { name: "Calacatta-look quartz",  usedIn: "Kitchen worktops" },            */

materials: [
  {
    name: "Natural Travertine Stone",
    usedIn: "Living room feature wall and master bedroom wall cladding",
  },
  {
    name: "Natural Oak Veneer",
    usedIn: "Decorative wall panelling, kitchen cabinetry and wardrobes",
  },
  {
    name: "Large-Format Porcelain Tiles",
    usedIn: "Living room, dining area, kitchen and bathroom flooring",
  },
  {
    name: "Premium Quartz Countertops",
    usedIn: "Kitchen island, kitchen worktops and bathroom vanities",
  },
  {
    name: "Tempered Clear Glass",
    usedIn: "Balcony glass railing and bathroom shower enclosure",
  },
  {
    name: "Champagne Bronze Metal",
    usedIn: "Cabinet handles, decorative fixtures and bathroom fittings",
  },
  {
    name: "Premium Upholstery Fabric",
    usedIn: "Living room sofas, lounge chairs and upholstered beds",
  },
  {
    name: "Engineered Oak Flooring",
    usedIn: "Bedroom floors and private living spaces",
  },
  {
    name: "Decorative Smoked Glass",
    usedIn: "Wardrobe doors and selected display shelving",
  },
  {
    name: "Warm LED Lighting",
    usedIn: "Ceiling coves, wardrobe shelving and feature walls",
  },
],

  /* ---------- CLIENT REVIEW (real, verifiable reviews only) ----------
     e.g. { quote: "…", author: "Client name", source: "Google review" }  */
  testimonial: null,

  /* ---------- IMAGES ----------
     Files live in /public/images. Order = room-by-room tour of the apartment. */
  heroImage: {
    src: "/images/modern-living-room-interior-acacia-dubai-hills-estate.webp",
    alt: "Modern living room interior design in the Acacia 3 bedroom apartment, Dubai Hills Estate",
    width: 1920,
    height: 1080,
  },
  gallery: [
    { src: "/images/modern-living-room-interior-acacia-dubai-hills-estate.webp", caption: "Living Room", alt: "Modern living room interior design in the Acacia 3 bedroom apartment, Dubai Hills Estate" },
    { src: "/images/acacia-dubai-hills-dining-area-interior-design.webp", caption: "Dining Area", alt: "Dining area interior design in the Acacia apartment, Dubai Hills by Casa Kraft Interiors" },
    { src: "/images/acacia-dubai-hills-modern-kitchen-interior-design.webp", caption: "Kitchen", alt: "Modern kitchen interior design in the Acacia 3 bedroom apartment, Dubai Hills Estate" },
    { src: "/images/acacia-dubai-hills-modern-balcony-interior-design.webp", caption: "Balcony", alt: "Modern balcony design in the Acacia apartment, Dubai Hills Estate by Casa Kraft" },
    { src: "/images/acacia-dubai-hills-master-bedroom-interior-design.webp", caption: "Master Bedroom", alt: "Master bedroom interior design in the Acacia 3 bedroom apartment, Dubai Hills Estate" },
    { src: "/images/acacia-dubai-hills-walk-in-wardrobe-design.webp", caption: "Walk-in Wardrobe", alt: "Custom walk-in wardrobe design in the Acacia apartment, Dubai Hills by Casa Kraft" },
    { src: "/images/acacia-dubai-hills-modern-bathroom-design.webp", caption: "Bathroom", alt: "Modern bathroom design in the Acacia 3 bedroom apartment, Dubai Hills Estate" },
    { src: "/images/acacia-dubai-hills-guest-bedroom-interior-design.webp", caption: "Guest Bedroom", alt: "Guest bedroom interior design in the Acacia apartment, Dubai Hills Estate" },
    { src: "/images/acacia-dubai-hills-home-office-interior-design.webp", caption: "Home Office", alt: "Home office interior design in the Acacia 3 bedroom apartment, Dubai Hills by Casa Kraft" },
    { src: "/images/modern-bedroom-and-wardrobe-design-acacia-dubai.webp", caption: "Bedroom & Wardrobe", alt: "Modern bedroom and built-in wardrobe design in the Acacia apartment, Dubai" },
  ],
};

/* Labels + order for the "Project at a glance" grid */
export const DETAIL_FIELDS = [
  { key: "location", label: "Location", icon: "pin" },
  { key: "propertyType", label: "Property Type", icon: "home" },
  { key: "size", label: "Property Size", icon: "ruler" },
  { key: "completionYear", label: "Year Completed", icon: "calendar" },
  { key: "duration", label: "Completion Time", icon: "clock" },
  { key: "scope", label: "Scope", icon: "tools" },
  { key: "style", label: "Design Style", icon: "palette" },
  { key: "status", label: "Status", icon: "check" },
];

/* ================================================================== */
/*  HERO                                                               */
/* ================================================================== */
const VHeroSection = () => {
  const { details } = project;
  const chips = [details.propertyType, project.community, details.completionYear, details.status].filter(Boolean);

  return (
    <section className="relative flex items-end w-full min-h-[560px] sm:min-h-[620px] lg:min-h-[700px] overflow-hidden bg-[#111111] font-play">
      <Image
        src={project.heroImage.src}
        alt={project.heroImage.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-black/60 to-black/45" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-32 pb-20 sm:pb-24">
        {/* Breadcrumb (matches BreadcrumbList schema) */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-widest text-[#CFCFCF]/80">
            <li>
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
            </li>
            <li aria-hidden="true" className="text-[#743e38]">/</li>
            <li>
              <Link href="/gallery" className="hover:text-white transition-colors">Projects</Link>
            </li>
            <li aria-hidden="true" className="text-[#743e38]">/</li>
            <li aria-current="page" className="text-white">{project.name}</li>
          </ol>
        </nav>

        <p className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-[#F3F1EC] font-medium mb-4">
          <span className="h-px w-8 bg-[#743e38]" />
          Residential Project · {project.community}
        </p>

        <h1 className="max-w-4xl text-[32px] sm:text-[44px] lg:text-[54px] font-normal leading-[1.1] tracking-[-0.02em] text-white">
          {project.h1}
        </h1>

        <p className="mt-5 max-w-2xl text-sm sm:text-base lg:text-lg leading-[1.6] text-white/90">
          {project.summary}
        </p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {chips.map((c) => (
            <li
              key={c}
              className="rounded-sm border border-white/25 bg-black/40 backdrop-blur-sm px-3 py-1.5 text-[10px] sm:text-[11px] uppercase tracking-widest text-white"
            >
              {c}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <a
            href="#gallery"
            className="inline-block text-center bg-[#743e38] hover:bg-[#4e2825] text-white px-8 py-3 text-xs uppercase tracking-widest font-semibold rounded-sm shadow-lg transition duration-300"
          >
            View Project Gallery
          </a>
          <Link
            href="/contact-us"
            className="inline-block text-center border-2 border-white text-white hover:bg-white hover:text-black px-8 py-3 text-xs uppercase tracking-widest font-semibold rounded-sm transition duration-300"
          >
            Start Your Project
          </Link>
        </div>
      </div>
    </section>
  );
};

export default VHeroSection;