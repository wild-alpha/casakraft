"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { project, DETAIL_FIELDS } from "./VHeroSection";

/* Empty data fields are hidden in production and flagged in `npm run dev` */
const isDev = process.env.NODE_ENV !== "production";

/* ------------------------------------------------------------------ */
/*  THEME                                                              */
/* ------------------------------------------------------------------ */
const linkClass =
  "text-[#F3F1EC] hover:text-[#743e38] underline underline-offset-4 transition-colors duration-300";
const h2Class = "text-white text-xl sm:text-2xl md:text-3xl font-play font-normal leading-tight tracking-wide";
const bodyText = "text-[#CFCFCF] text-xs sm:text-sm leading-relaxed";
const card = "rounded-sm border border-[#2E2E2E] bg-[#181818] shadow-lg";
const btnPrimary =
  "inline-block text-center bg-[#743e38] hover:bg-[#4e2825] text-white px-8 py-3 text-xs uppercase tracking-widest font-semibold rounded-sm shadow-lg transition duration-300";
const btnGhost =
  "inline-block text-center border-2 border-white text-white hover:bg-white hover:text-black px-8 py-3 text-xs uppercase tracking-widest font-semibold rounded-sm transition duration-300";

const relatedServices = [
  { href: "/apartment-interior-design-dubai", title: "Apartment Interior Design Dubai", text: "Full-apartment design from space planning to styling." },
  { href: "/custom-furniture-joinery-dubai", title: "Custom Furniture & Joinery", text: "Wardrobes, kitchens and TV units made in our own workshop." },
  { href: "/wardrobes-and-cabinets", title: "Wardrobes & Cabinets", text: "Built-in wardrobes and kitchen cabinets made to measure." },
  { href: "/interior-design-dubai", title: "Interior Design Company in Dubai", text: "Residential and commercial interiors across Dubai." },
];

/* ------------------------------------------------------------------ */
/*  SMALL UI PIECES                                                    */
/* ------------------------------------------------------------------ */
const ICONS = {
  pin: "M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  home: "M3 10.5 12 3l9 7.5M5 9v12h14V9M10 21v-6h4v6",
  ruler: "M3 17 17 3l4 4L7 21l-4-4Zm4-4 2 2m1-5 2 2m1-5 2 2",
  calendar: "M4 6h16v15H4zM4 10h16M8 3v4m8-4v4",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v5l3 2",
  tools: "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6Z",
  palette: "M12 3a9 9 0 1 0 0 18c1.1 0 1.5-.8 1.5-1.5 0-1.4-1-1.6-1-3 0-1 .8-1.5 1.8-1.5H17a4 4 0 0 0 4-4C21 6.4 17 3 12 3Zm-5 9h.01M9 7.5h.01M15 7.5h.01",
  check: "M5 12.5 10 17 19 7",
};

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d={ICONS[name]} />
    </svg>
  );
}

function Eyebrow({ children }) {
  return (
    <p className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-[#743e38] font-medium mb-3">
      <span className="h-px w-8 bg-[#743e38]" />
      {children}
    </p>
  );
}

function DevHint({ children = "Add in VHeroSection.jsx" }) {
  return <span className="text-amber-400/90 italic text-xs">{children}</span>;
}

/* ------------------------------------------------------------------ */
/*  1. PROJECT AT A GLANCE                                             */
/* ------------------------------------------------------------------ */
function ProjectDetails() {
  const fields = DETAIL_FIELDS.filter((f) => project.details[f.key] || isDev);

  return (
    <section aria-labelledby="project-details" className="relative z-20 -mt-12 sm:-mt-14">
      <div className={`${card} bg-[#181818]/95 backdrop-blur-lg shadow-2xl p-5 sm:p-8`}>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 border-b border-[#2E2E2E] pb-4 mb-6">
          <h2 id="project-details" className="text-white text-lg sm:text-xl font-normal tracking-wide">
            Project at a Glance
          </h2>
          <p className="text-[10px] sm:text-[11px] uppercase tracking-widest text-[#CFCFCF]/60">
            {project.name}
          </p>
        </div>

        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-6 sm:gap-x-8">
          {fields.map((f) => (
            <div key={f.key} className="flex items-start gap-3">
              <span className="shrink-0 w-10 h-10 rounded-sm bg-[#111111] border border-[#2E2E2E] flex items-center justify-center">
                <Icon name={f.icon} />
              </span>
              <div>
                <dt className="text-[10px] uppercase tracking-widest text-[#CFCFCF]/60 font-semibold mb-0.5">
                  {f.label}
                </dt>
                <dd className="text-white text-xs sm:text-sm leading-snug">
                  {project.details[f.key] || <DevHint />}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  2. OVERVIEW                                                        */
/* ------------------------------------------------------------------ */
function Overview() {
  const img = project.gallery[2]; // kitchen (living room is already the hero)
  return (
    <section className="grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
      <div className="lg:col-span-6 space-y-4">
        <Eyebrow>Project Overview</Eyebrow>
        <h2 className={h2Class}>A Calm, Elegant Family Apartment in {project.community}</h2>
        <p className={bodyText}>
          The {project.name} is a family home in {project.building}, {project.community}, designed
          and delivered by{" "}
          <Link href="/about-us" className={linkClass}>
            Casa Kraft Interiors
          </Link>
          . Every space was planned to balance comfort, sophistication and calm, reflecting the
          client&apos;s lifestyle and taste rather than a show-home template.
        </p>
        <p className={bodyText}>
          As a complete{" "}
          <Link href="/apartment-interior-design-dubai" className={linkClass}>
            apartment interior design project in Dubai
          </Link>
          , the work covered interior design,{" "}
          <Link href="/apartment-renovation" className={linkClass}>
            renovation
          </Link>{" "}
          and full fit-out, with one in-house team
          responsible from the first concept to the final handover.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <Link href="/contact-us" className={btnPrimary}>
            Get a Similar Design
          </Link>
          <a href="#gallery" className={btnGhost}>
            See All Photos
          </a>
        </div>
      </div>

      <div className="lg:col-span-6 relative">
        <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-[#2E2E2E]">
          <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="absolute -bottom-5 left-5 sm:left-auto sm:-right-5 bg-[#743e38] text-white px-5 py-3 shadow-lg text-center">
          <p className="text-base sm:text-lg font-bold leading-none">{project.details.propertyType}</p>
          <p className="text-[9px] sm:text-[10px] uppercase tracking-wider mt-1">{project.details.status}</p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  3. DESIGN APPROACH + SCOPE OF WORK                                 */
/* ------------------------------------------------------------------ */
function ApproachAndScope() {
  return (
    <section className={`${card} p-5 sm:p-8 md:p-10 grid lg:grid-cols-12 gap-8 lg:gap-12`}>
      <div className="lg:col-span-7 space-y-4">
        <Eyebrow>Design Approach</Eyebrow>
        <h2 className={h2Class}>How We Designed This 3 Bedroom Apartment</h2>
        {project.approach.map((p, i) => (
          <p key={i} className={bodyText}>
            {p}
          </p>
        ))}
        <p className={bodyText}>
          Bespoke wardrobes, storage and feature joinery come from our{" "}
          <Link href="/custom-furniture-joinery-dubai" className={linkClass}>
            custom furniture and joinery
          </Link>{" "}
          workshop, so every built-in piece is made to measure and finished to match the wider design.
        </p>
      </div>

      <div className="lg:col-span-5">
        <div className="h-full rounded-sm border border-[#2E2E2E] bg-[#111111] p-5 sm:p-6">
          <h3 className="text-white text-base sm:text-lg font-medium border-b border-[#2E2E2E] pb-3 mb-4">
            Scope of Work
          </h3>
          <ul className="space-y-3">
            {project.scope.map((s) => (
              <li key={s} className="flex items-start gap-2 text-xs sm:text-sm text-[#CFCFCF]">
                <span aria-hidden="true" className="text-[#743e38]">✓</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  4. MATERIALS & FINISHES                                            */
/* ------------------------------------------------------------------ */

function Materials() {
  const items = project.materials;
  if (items.length === 0 && !isDev) return null;

  return (
    <section className="border-t border-[#2E2E2E] pt-8">
      <div className="flex items-end justify-between gap-4 mb-6">
        <div>
          <Eyebrow>Material Palette</Eyebrow>
          <h2 className={h2Class}>Materials & Finishes</h2>
        </div>
        <span className="text-[10px] uppercase tracking-widest text-[#CFCFCF]/50 shrink-0">
          {items.length} Materials
        </span>
      </div>

      {items.length === 0 ? (
        <DevHint>Add materials in VHeroSection.jsx</DevHint>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8">
          {items.map((m, i) => (
            <li
              key={m.name}
              className="flex gap-3 items-start py-4 border-b border-[#2E2E2E]"
            >
              <span className="text-xs text-[#743e38] tabular-nums mt-0.5">
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0">
                <h3 className="text-white text-sm font-medium leading-snug">
                  {m.name}
                </h3>
                {m.usedIn && (
                  <p className="text-xs text-[#CFCFCF]/60 mt-1 leading-relaxed">
                    {m.usedIn}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}


/* ------------------------------------------------------------------ */
/*  GALLERY GRID + LIGHTBOX                                            */
/* ------------------------------------------------------------------ */
/* Bento pattern, repeats every 4 images: big (2×2), small, small, wide (2×1).
   A last incomplete group is laid out as one full row so the grid has no gaps. */
const spanFor = (i, total) => {
  const lastStart = total - (total % 4);
  if (i >= lastStart) {
    const rem = total % 4;
    if (rem === 1) return "col-span-2 md:col-span-4";
    if (rem === 2) return "col-span-2";
    return i === lastStart ? "col-span-2" : ""; // rem === 3
  }
  return i % 4 === 0 ? "col-span-2 row-span-2" : i % 4 === 3 ? "col-span-2" : "";
};
const sizesFor = (i, total) =>
  spanFor(i, total).includes("col-span-2") ? "(min-width:768px) 50vw, 100vw" : "(min-width:768px) 25vw, 50vw";

function ProjectGallery({ images }) {
  const [active, setActive] = useState(null);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir) => setActive((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [images.length]
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [active, close, step]);

  const navBtn =
    "absolute top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-[#2E2E2E] bg-black/60 text-white text-2xl flex items-center justify-center hover:bg-[#743e38] hover:border-[#743e38] transition-colors";

  return (
    <>
      <ul className="grid grid-cols-2 md:grid-cols-4 grid-flow-dense auto-rows-[150px] sm:auto-rows-[200px] lg:auto-rows-[240px] gap-3 sm:gap-4">
        {images.map((img, i) => (
          <li key={img.src} className={spanFor(i, images.length)}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Open image ${i + 1}: ${img.caption}`}
              className="group relative block h-full w-full overflow-hidden rounded-sm border border-[#2E2E2E] bg-[#181818] hover:border-[#743e38] transition-colors duration-300"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes={sizesFor(i, images.length)}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              <span className="absolute left-3 bottom-3 right-3 flex items-center justify-between gap-2 text-left">
                <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-white">
                  {img.caption}
                </span>
                <span className="hidden sm:inline-block rounded-sm bg-[#743e38] px-2 py-1 text-[9px] uppercase tracking-widest text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  View
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Project image viewer"
          className="fixed inset-0 z-[100] flex flex-col bg-black/95 backdrop-blur-sm font-play"
          onClick={close}
        >
          <div className="flex items-center justify-between px-4 sm:px-8 py-4 text-[11px] uppercase tracking-widest text-[#CFCFCF]">
            <span>
              <span className="text-white">{String(active + 1).padStart(2, "0")}</span> / {String(images.length).padStart(2, "0")}
              <span className="mx-2 text-[#743e38]">·</span>
              {images[active].caption}
            </span>
            <button
              type="button"
              onClick={close}
              aria-label="Close image viewer"
              className="w-9 h-9 rounded-full bg-[#181818] border border-[#2E2E2E] text-white hover:bg-[#743e38] transition-colors"
            >
              ✕
            </button>
          </div>

          <div className="relative flex-1 mx-2 sm:mx-20 mb-6" onClick={(e) => e.stopPropagation()}>
            <Image
              key={images[active].src}
              src={images[active].src}
              alt={images[active].alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
            <button type="button" onClick={() => step(-1)} aria-label="Previous image" className={`${navBtn} left-1 sm:-left-16`}>
              ‹
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next image" className={`${navBtn} right-1 sm:-right-16`}>
              ›
            </button>
          </div>
        </div>
      )}
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  5. GALLERY                                                         */
/* ------------------------------------------------------------------ */
function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-28">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
        <div>
          <Eyebrow>Gallery</Eyebrow>
          <h2 className={h2Class}>Acacia 3 Bedroom Apartment Photos</h2>
        </div>
        <p className="text-[11px] uppercase tracking-widest text-[#CFCFCF]/60">
          {project.gallery.length} photos · Tap to enlarge
        </p>
      </div>
      <ProjectGallery images={project.gallery} />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  6. CLIENT REVIEW (only if a real one is added)                     */
/* ------------------------------------------------------------------ */
function Testimonial() {
  const t = project.testimonial;
  if (!t) return null;
  return (
    <section className={`${card} max-w-4xl mx-auto w-full p-6 sm:p-10 text-center`}>
      <p className="text-[11px] uppercase tracking-[0.25em] text-[#743e38] mb-4">Client Review</p>
      <blockquote className="text-[#CFCFCF] text-sm sm:text-base italic leading-relaxed">“{t.quote}”</blockquote>
      <p className="mt-4 text-white text-sm">
        — {t.author}
        {t.source && <span className="text-[#CFCFCF]/60"> · {t.source}</span>}
      </p>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  7. RELATED SERVICES + CTA                                          */
/* ------------------------------------------------------------------ */
function RelatedAndCta() {
  return (
    <>
      <section>
        <Eyebrow>Related Services</Eyebrow>
        <h2 className={`${h2Class} mb-8`}>Services Used in This Project</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {relatedServices.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className={`${card} group p-5 flex flex-col hover:border-[#743e38] transition-colors duration-300`}
            >
              <h3 className="text-white text-sm sm:text-base font-medium mb-2 group-hover:text-[#F3F1EC]">{s.title}</h3>
              <p className="text-xs text-[#CFCFCF] leading-relaxed flex-1">{s.text}</p>
              <span className="mt-4 text-[10px] uppercase tracking-widest text-[#743e38]">Explore →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden rounded-sm border border-[#2E2E2E]">
        <Image src={project.gallery[4]?.src || project.heroImage.src} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[#111111]/85" />
        <div className="relative z-10 px-5 sm:px-10 py-12 sm:py-16 text-center max-w-3xl mx-auto">
          <p className="text-[11px] uppercase tracking-[0.25em] text-[#F3F1EC] mb-2">Get In Touch</p>
          <h2 className="text-white text-2xl sm:text-[34px] md:text-[40px] font-normal leading-[1.2] tracking-[-0.02em] mb-4">
            Planning a 3 Bedroom Apartment Design in Dubai Hills?
          </h2>
          <p className="text-[#CFCFCF] text-xs sm:text-sm leading-relaxed mb-8">
            Talk to Casa Kraft Interiors about your apartment. We&apos;ll review your floor plan, style and
            budget and walk you through design, joinery and fit-out options.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link href="/contact-us" className={btnPrimary}>
              Book a Free Consultation
            </Link>
            <a href="https://wa.me/971586023677" target="_blank" rel="noopener noreferrer" className={btnGhost}>
              WhatsApp Us
            </a>
          </div>
          <p className="mt-8 text-xs text-[#CFCFCF]">
            Want to see more work?{" "}
            <Link href="/gallery" className={linkClass}>
              Browse all Casa Kraft projects
            </Link>{" "}
            or see our{" "}
            <Link href="/dubai-hills-townhouse" className={linkClass}>
              Dubai Hills townhouse project
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  PAGE BODY                                                          */
/* ------------------------------------------------------------------ */
export default function VPBody() {
  return (
   <div className="mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-12 pb-16 sm:pb-24 flex flex-col gap-16 sm:gap-24">
  <ProjectDetails />
  <Overview />
  <Gallery />
  <ApproachAndScope />
  <Materials />
  <Testimonial />
  <RelatedAndCta />
</div>
  );
}