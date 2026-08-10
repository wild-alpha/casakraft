"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const heroImages = [
  {
    src: "/images/villa-interior-design-emirates-hills-living-room.webp",
    alt: "Double-height living room in an Emirates Hills villa with wall panelling and a marble fireplace",
  },
  {
    src: "/images/apartment-interior-design-atlantis-royal-residences.webp",
    alt: "Open-plan living and dining area in an Atlantis The Royal Residences apartment",
  },
  {
    src: "/images/office-interior-design-business-bay-reception.webp",
    alt: "Reception area of a completed Business Bay office interior",
  },
  {
    src: "/images/modular-kitchen-design-dubai-marina.webp",
    alt: "Handleless modular kitchen with island in a Dubai Marina apartment",
  },
  {
    src: "/images/casa-kraft-showroom-al-quoz-dubai.webp",
    alt: "Casa Kraft Interiors showroom at The Curve, Al Quoz, Dubai",
  },
];

export default function HeroSection() {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % heroImages.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      className="
        relative
        isolate
        min-h-[800px]
        w-full
        overflow-hidden
        bg-black
        sm:min-h-[820px]
        lg:h-[100svh]
        lg:min-h-[780px]
      "
      aria-label="Casa Kraft Interiors"
    >
      {/* ====================================================== */}
      {/* 5-IMAGE FADE BACKGROUND */}
      {/* ====================================================== */}

      <div className="absolute inset-0 -z-30">
        {heroImages.map((image, index) => (
          <div
            key={image.src}
            className={`
              absolute
              inset-0
              transition-opacity
              duration-[1400ms]
              ease-in-out
              ${index === activeImage ? "opacity-100" : "opacity-0"}
            `}
            aria-hidden={index !== activeImage}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority={index === 0}
              loading={index === 0 ? "eager" : "lazy"}
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        ))}
      </div>

      {/* Overall image treatment */}
      <div className="absolute inset-0 -z-20 bg-black/20" />

      {/* Stronger left overlay for text readability */}
      <div
        className="
          absolute
          inset-0
          -z-10
          bg-[linear-gradient(90deg,rgba(0,0,0,0.90)_0%,rgba(0,0,0,0.72)_30%,rgba(0,0,0,0.34)_58%,rgba(0,0,0,0.08)_100%)]
          lg:bg-[linear-gradient(90deg,rgba(0,0,0,0.88)_0%,rgba(0,0,0,0.68)_31%,rgba(0,0,0,0.28)_58%,rgba(0,0,0,0.06)_100%)]
        "
      />

      {/* Subtle bottom shadow */}
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[38%] bg-gradient-to-t from-black/55 to-transparent" />

      {/* ====================================================== */}
      {/* CONTENT */}
      {/* No top padding equal to navbar height:
          the hero intentionally sits behind the transparent navbar. */}
      {/* ====================================================== */}

      <div
        className="
          mx-auto
          flex
          min-h-[720px]
          w-full
          max-w-[1600px]
          items-center
          px-5
          pb-[250px]
          pt-28
          sm:min-h-[820px]
          sm:px-7
          sm:pb-[220px]
          sm:pt-32
          lg:h-full
          lg:min-h-0
          lg:items-start
          lg:px-10
          lg:pb-0
          lg:pt-[108px]
          xl:px-14
          2xl:px-16
        "
      >
        <div className="w-full max-w-[690px]">
          {/* Eyebrow */}
          <div className="mb-5 flex items-center gap-3 sm:mb-6">
            <span
              className="
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.16em]
                text-[#d7c9b9]
                sm:text-[11px]
              "
            >
              Casa Kraft Interiors
            </span>

            <span className="h-[3px] w-[3px] rounded-full bg-[#8b5148]" />

            <span
              className="
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.16em]
                text-[#d7c9b9]
                sm:text-[11px]
              "
            >
              Dubai
            </span>
          </div>

          {/* Hero headline — intentionally not H1 */}
          <p
            className="
              max-w-[650px]
              font-semibold
              text-[42px]
              leading-[1.04]
              tracking-[-0.025em]
              text-[#f5f1ea]
              sm:text-[44px]
              md:text-[46px]
              lg:text-[48px]
              xl:text-[56px]
            "
          >
            We design the space.
            <br />
            Then we build it.
          </p>

          {/* Accent */}
          <div
            className="
              mt-6
              h-[3px]
              w-[70px]
              bg-gradient-to-r
              from-[#4e2825]
              to-[#743e38]
              sm:mt-7
              sm:w-[82px]
            "
          />

          {/* Subhead */}
          <p
            className="
              mt-6
              max-w-[600px]
              text-[14px]
              font-normal
              leading-7
              text-[#e1ddd6]
              sm:text-[15px]
              sm:leading-[1.9]
              lg:mt-5
            "
          >
            Casa Kraft is an interior design company in Dubai working on villas,
            apartments and commercial spaces. We take a project from first
            concept to finished room — including the Municipality and Civil
            Defence approvals most design firms hand back to you.
          </p>

          {/* Primary CTAs */}
          <div
            className="
              mt-8
              flex
              w-full
              flex-col
              gap-3
              sm:w-auto
              sm:flex-row
              sm:flex-wrap
              sm:items-center
              lg:mt-7
            "
          >
            <Link
              href="/contact-us"
              className="
                inline-flex
                min-h-[50px]
                items-center
                justify-center
                bg-gradient-to-r
                from-[#4e2825]
                to-[#743e38]
                px-7
                text-[11px]
                font-semibold
                uppercase
                tracking-[0.07em]
                text-[#f8f4ed]
                hover:brightness-110
                sm:min-h-[52px]
              "
            >
              Book a Free Consultation
            </Link>

            <a
              href="https://wa.me/971586023677?text=Hi%2C%20I%20found%20casakraftinteriors.ae%20and%20I%27d%20like%20to%20discuss%20an%20interior%20design%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex
                min-h-[50px]
                items-center
                justify-center
                gap-2
                border
                border-white/40
                bg-black/10
                px-7
                text-[11px]
                font-semibold
                uppercase
                tracking-[0.07em]
                text-[#f4efe7]
                hover:border-[#9d6a61]
                hover:bg-black/35
                sm:min-h-[52px]
              "
            >
              <WhatsAppIcon />
              WhatsApp Us
            </a>
          </div>

          {/* Secondary contact actions */}
          <div
            className="
              mt-8
              grid
              max-w-[610px]
              grid-cols-1
              gap-4
              border-t
              border-white/15
              pt-6
              sm:grid-cols-2
              sm:gap-6
              lg:mt-7
            "
          >
            <a
              href="tel:+971586023677"
              className="
                group
                flex
                min-h-[46px]
                items-center
                gap-3
                text-[#eee9df]
              "
            >
              <span
                className="
                  flex
                  h-9
                  w-9
                  shrink-0
                  items-center
                  justify-center
                  text-[#d0ad85]
                "
              >
                <PhoneIcon />
              </span>

              <span>
                <span
                  className="
                    block
                    text-[10px]
                    font-medium
                    uppercase
                    tracking-[0.11em]
                    text-[#aaa297]
                  "
                >
                  Call us
                </span>

                <span
                  className="
                    mt-1
                    block
                    text-[14px]
                    font-semibold
                    tracking-[0.01em]
                    group-hover:text-[#d0ad85]
                  "
                >
                  +971 58 602 3677
                </span>
              </span>
            </a>

            <Link
              href="/contact-us#showroom"
              className="
                group
                flex
                min-h-[46px]
                items-center
                gap-3
                text-[#eee9df]
              "
            >
              <span
                className="
                  flex
                  h-9
                  w-9
                  shrink-0
                  items-center
                  justify-center
                  text-[#d0ad85]
                "
              >
                <LocationIcon />
              </span>

              <span>
                <span
                  className="
                    block
                    text-[10px]
                    font-medium
                    uppercase
                    tracking-[0.11em]
                    text-[#aaa297]
                  "
                >
                  Visit the showroom
                </span>

                <span
                  className="
                    mt-1
                    block
                    text-[13px]
                    font-medium
                    leading-5
                    group-hover:text-[#d0ad85]
                  "
                >
                  The Curve, Al Quoz
                </span>
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* ====================================================== */}
      {/* >>>>>>>>>>> TRUST PANEL START - REFERENCE DESIGN <<<<<<<<<<< */}
      {/* Transparent glass panel at the bottom of the HeroSection */}
      {/* ====================================================== */}

      <div
        className="
          relative
          z-20
          mx-auto
          mt-8
          w-full
          max-w-[1600px]
          px-4
          pb-5
          sm:px-6
          lg:absolute
          lg:inset-x-0
          lg:bottom-7
          lg:mt-0
          lg:px-10
          lg:pb-0
          xl:px-14
          2xl:px-16
        "
      >
        <div
          className="
            grid
            w-full
            grid-cols-2
            overflow-hidden
            rounded-[24px]
            border
            border-white/30
            bg-black/20
            shadow-[0_18px_55px_rgba(0,0,0,0.20)]
            backdrop-blur-md
            lg:w-[64%]
            lg:min-w-[900px]
            lg:grid-cols-4
            xl:w-[61%]
            xl:min-w-[980px]
          "
        >
          <TrustItem
            value="DM & DCD"
            label="Approved Contractor"
            tone="gold"
            className="border-r border-b border-white/15 lg:border-b-0"
          />

          <TrustItem
            value="200+"
            label="Residential Projects"
            tone="gold"
            className="border-b border-white/15 lg:border-r lg:border-b-0"
          />

          <TrustItem
            value="50+"
            label="Commercial Fit-Outs"
            tone="light"
            className="border-r border-white/15"
          />

          <TrustItem
            value="Al Quoz"
            label="Dubai Showroom"
            tone="light"
          />
        </div>
      </div>

      {/* >>>>>>>>>>> TRUST PANEL END - REFERENCE DESIGN <<<<<<<<<<< */}

      {/* ====================================================== */}
      {/* IMAGE POSITION INDICATOR */}
      {/* ====================================================== */}

      
    </section>
  );
}


// ==========================================================
// >>>>>>>>>>> TRUST ITEM COMPONENT START <<<<<<<<<<
// ==========================================================
function TrustItem({
  value,
  label,
  tone = "gold",
  className = "",
}) {
  return (
    <div
      className={`
        flex
        min-h-[100px]
        flex-col
        justify-center
        px-5
        py-5
        sm:min-h-[50px]
        sm:px-7
        lg:min-h-[65px]
        lg:px-7
        xl:min-h-[80px]
        xl:px-8
        ${className}
      `}
    >
      <span
        className={`
          font-semibold
          text-[28px]
          leading-none
          tracking-[-0.025em]
          sm:text-[12px]
          lg:text-[16px]
          xl:text-[20px]
          ${
            tone === "gold"
              ? "text-[#d8b98d]"
              : "text-[#f5f1ea]"
          }
        `}
      >
        {value}
      </span>

      <span
        className="
          mt-3
          text-[9px]
          font-medium
          uppercase
          leading-5
          tracking-[0.16em]
          text-white/65
          sm:text-[10px]
          lg:text-[11px]
        "
      >
        {label}
      </span>
    </div>
  );
}
// >>>>>>>>>>> TRUST ITEM COMPONENT END <<<<<<<<<<
// ==========================================================

function PhoneIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M22 16.92V19.92C22 20.47 21.55 20.92 21 20.92C11.61 20.92 4 13.31 4 3.92C4 3.37 4.45 2.92 5 2.92H8C8.5 2.92 8.93 3.29 8.99 3.79C9.1 4.69 9.32 5.57 9.63 6.4C9.77 6.78 9.68 7.2 9.4 7.48L8.13 8.75C9.37 11.19 11.73 13.55 14.17 14.79L15.44 13.52C15.72 13.24 16.14 13.15 16.52 13.29C17.35 13.6 18.23 13.82 19.13 13.93C19.63 13.99 20 14.42 20 14.92V16.92H22Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M20 10C20 15 12 22 12 22C12 22 4 15 4 10C4 5.58 7.58 2 12 2C16.42 2 20 5.58 20 10Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="12"
        cy="10"
        r="2.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M20.52 3.48A11.8 11.8 0 0 0 12.1 0C5.55 0 .22 5.33.22 11.88c0 2.1.55 4.15 1.6 5.95L.12 24l6.32-1.66a11.88 11.88 0 0 0 5.66 1.44h.01c6.55 0 11.88-5.33 11.88-11.88 0-3.18-1.23-6.16-3.47-8.42ZM12.1 21.77h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.22-3.75.98 1-3.65-.24-.37a9.84 9.84 0 0 1-1.52-5.25c0-5.45 4.44-9.89 9.91-9.89a9.82 9.82 0 0 1 7 2.9 9.83 9.83 0 0 1 2.9 7.01c0 5.45-4.44 9.87-9.9 9.87Z"
        fill="currentColor"
      />
      <path
        d="M17.52 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.05 1.02-1.05 2.49s1.08 2.89 1.23 3.09c.15.2 2.12 3.24 5.14 4.54.72.31 1.28.5 1.72.64.72.23 1.37.2 1.88.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z"
        fill="currentColor"
      />
    </svg>
  );
}