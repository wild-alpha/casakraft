"use client";

import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const projects = [
  {
    title: "Atlantis The Royal Residences",
    href: "/projects/atlantis-the-royal-residences",
    image: "/images/luxury-interior-design-atlantis-the-royal-dubai.webp",
    details: [
      ["Type", "Residence"],
      ["Size", "8,400 sq ft"],
      ["Area", "Palm Jumeirah"],
      ["Scope", "Design & Build"],
      ["Delivery", "24 Weeks"],
      ["Approvals", "DM, DCD"],
    ],
  },
  {
    title: "Emirates Hills Villa",
    href: "/projects/emirates-hills-villa",
    image: "/images/luxury-villa-interior-design-emirates-hills.webp",
    details: [
      ["Type", "Villa"],
      ["Size", "9,900 sq ft"],
      ["Area", "Emirates Hills"],
      ["Scope", "Design & Build"],
      ["Delivery", "32 Weeks"],
      ["Approvals", "DM, DCD"],
    ],
  },
  {
    title: "Business Bay Office",
    href: "/projects/business-bay-office",
    image: "/images/office-interior-design-business-bay-dubai.webp",
    details: [
      ["Type", "Commercial"],
      // Was ["Area", ...], ["Size", ...] — swapped relative to every other
      // card, so this cell landed in the wrong grid position. Reordered to
      // match the Type, Size, Area, Scope, Delivery, Approvals pattern used
      // by the other four cards.
      ["Size", "6,500 sq ft"],
      ["Area", "Business Bay"],
      ["Scope", "Design & Fit-Out"],
      ["Delivery", "13 Weeks"],
      ["Approvals", "DCD"],
    ],
  },
  {
    title: "Dubai Marina Apartment",
    href: "/projects/dubai-marina-apartment",
    image: "/images/apartment-interior-design-dubai-marina.webp",
    details: [
      ["Type", "Residential"],
      ["Size", "1,800 sq ft"],
      ["Area", "Dubai Marina"],
      ["Scope", "Design & Build"],
      ["Delivery", "10 Weeks"],
      ["Approvals", "DM, DCD"], // was "DCD, DM" — normalized to match the other cards
    ],
  },
  {
    title: "Palm Jumeirah Residence",
    href: "/projects/palm-jumeirah-residence",
    image: "/images/luxury-residential-interior-design-palm-jumeirah.webp",
    details: [
      ["Type", "Apartment"],
      ["Size", "2,800 sq ft"],
      ["Area", "Palm Jumeirah"],
      ["Scope", "Design & Build"],
      ["Delivery", "14 Weeks"],
      ["Approvals", "DM, DCD"],
    ],
 
  },
];

export default function Projects() {
  return (
    <section className="bg-[#232323] py-16 sm:py-20 lg:py-24 xl:py-28">
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-7 lg:px-10 xl:px-14 2xl:px-16">
        <div className="mb-8 flex flex-col gap-7 lg:mb-9 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-5 flex items-center gap-5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#d8cbbb] sm:text-[11px]">
                Recent Projects
              </span>
              <span className="h-[2px] w-[74px] bg-gradient-to-r from-[#4e2825] to-[#743e38] sm:w-[110px]" />
            </div>

            {/*
              NOTE (not applied — flagged in chat): text-[40px] sm:text-[20px]
              md:text-[28px] lg:text-[34px] xl:text-[40px] is non-monotonic —
              base is already larger than md and lg, not just sm. Left as-is
              pending confirmation of the intended scale.
            */}
            <h2 className="max-w-[1050px] text-[40px] font-normal leading-[1.05] tracking-[-0.035em] text-[#f4efe8] sm:text-[20px] md:text-[28px] lg:text-[34px] xl:text-[40px]">
              Recent Projects Across Dubai
            </h2>
          </div>

          <Link
            href="/gallery"
            className="group inline-flex w-fit items-center gap-4 pb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#ddd3c6] hover:text-[#d0ad85] sm:text-[11px]"
          >
            <span>View All Projects</span>
            <span className="text-[#9b574d] transition-transform duration-300 group-hover:translate-x-1">
              <ArrowIcon />
            </span>
          </Link>
        </div>

        <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          <span className="h-px bg-gradient-to-r from-[#4e2825]/70 via-white/10 to-white/10" />
          <span className="hidden h-px bg-white/10 md:block" />
          <span className="hidden h-px bg-white/10 xl:block" />
        </div>

        {/* CTA Button */}
        <div className="mt-12 flex justify-center">
          <a
            href="mailto:sales@casakraftinteriors.ae"
            className="block font-conthrax tracking-wide px-4 py-1 text-[10px] md:px-16 md:py-3.5 md:text-sm text-[#a0624d] bg-transparent transition duration-300 hover:bg-[#caa193]/10 border border-transparent"
            style={{
              borderImage: "linear-gradient(to right, #caa193, #a0624d)",
              borderImageSlice: 1,
            }}
          >
            SEND YOUR ENQUIRY NOW
          </a>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden border border-white/[0.08] bg-[#12130f]">
      <Link
        href={project.href}
        className="relative block aspect-[16/8.3] overflow-hidden bg-[#171812]"
      >
        <Image
          src={project.image}
          alt={`${project.title} interior design project in Dubai`}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
      </Link>

      <div className="flex flex-1 flex-col px-6 pb-4 pt-4 sm:px-7">
        <h3 className="text-[20px] font-normal leading-[1.15] tracking-[-0.025em] text-[#f3eee7] sm:text-[18px] lg:text-[20px]">
          {project.title}
        </h3>

        <ProjectDetails details={project.details} />

      </div>
    </article>
  );
}

function ProjectDetails({ details }) {
  return (
    <dl className="mt-7 grid grid-cols-1 gap-x-6 gap-y-3.5 sm:grid-cols-2 xl:gap-x-5">
      {details.map(([label, value]) => (
        <div
          key={`${label}-${value}`}
          className="grid min-w-0 grid-cols-[82px_minmax(0,1fr)] items-start gap-3 xl:grid-cols-[62px_minmax(0,1fr)]"
        >
          <dt className="text-[9px] font-medium uppercase leading-5 tracking-[0.11em] text-white/35 sm:text-[10px]">
            {label}
          </dt>
          <dd className="min-w-0 break-words text-[10px] font-normal leading-5 text-[#cfc6b9] sm:text-[12px]">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function ArrowIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M5 12H19"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M13 6L19 12L13 18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}