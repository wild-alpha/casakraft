import React from "react";
import Image from "next/image";
import Link from "next/link";

import {
  FaInstagram,
  FaLinkedin,
  FaPinterest,
} from "react-icons/fa";

// =========================
// FOOTER LINKS
// =========================
const footerLinks = [
  {
    label: "About Us",
    href: "/about-us",
  },
  {
    label: "Gallery",
    href: "/gallery",
  },
  {
    label: "Contact Us",
    href: "/contact-us",
  },
  {
    label: "Our Blogs",
    href: "/blogs",
  },
];

// =========================
// SERVICE LINKS
// =========================
const serviceLinks = [
  {
    label: "Renovation Dubai",
    href: "/renovation-dubai",
  },
  {
    label: "Windows & Doors",
    href: "/windows-and-doors",
  },
  {
    label: "Wardrobes & Cabinets",
    href: "/wardrobes-and-cabinets",
  },
  {
    label: "Landscaping & Swimming Pools",
    href: "/landscape-dubai",
  },
  {
    label: "Villa Renovation Dubai",
    href: "/villa-renovation",
  },
  {
    label: "Apartment Renovation Dubai",
    href: "/apartment-renovation",
  },
  {
    label: "Kitchen Renovation Dubai",
    href: "/kitchen-renovation",
  },
];

// =========================
// LEGAL LINKS
// =========================
const legalLinks = [
  {
    label: "Privacy Policy",
    href: "/privacy-policy",
  },
  {
    label: "Terms & Conditions",
    href: "/terms-and-conditions",
  },
  {
    label: "Cookie Policy",
    href: "/cookie-policy",
  },
];

// =========================
// SOCIAL LINKS
// =========================
const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/casakraftinteriors.ae/",
    icon: FaInstagram,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/110286081/",
    icon: FaLinkedin,
  },
  {
    label: "Pinterest",
    href: "https://www.pinterest.com/casakraftinteriors/",
    icon: FaPinterest,
  },
];

// =========================
// FOOTER HEADING
// =========================
const FooterHeading = ({ children }) => {
  return (
    <div>
      <h2 className="font-conthrax text-sm font-semibold uppercase tracking-[0.12em] text-white">
        {children}
      </h2>

      <div
        aria-hidden="true"
        className="mt-3 h-[2px] w-12 bg-gradient-to-r from-[#4e2825] to-[#743e38]"
      />
    </div>
  );
};

// =========================
// FOOTER
// =========================
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full overflow-hidden bg-[#151515]">
      <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-6 md:py-8 lg:px-8 lg:py-10">
        {/* =========================
            TOP GRID
        ========================== */}
        <div className="grid grid-cols-1  sm:grid-cols-4 lg:grid-cols-[1.5fr_0.8fr_1fr_1fr] lg:gap-12">
          {/* =========================
              ABOUT
          ========================== */}
          <div>
            <FooterHeading>About Us</FooterHeading>

            <p className="max-w-[430px] font-play text-[13px] leading-7 text-white/65 sm:text-[14px]">
              Casa Kraft Interiors is a luxury interior design and renovation company based in Dubai, delivering premium villa, apartment, office and commercial transformations across the UAE. We specialise in bespoke interior design, turnkey fit-out solutions and high-end renovations, with Dubai as our primary focus.
            </p>
          </div>

          {/* =========================
              LINKS
          ========================== */}
          <div>
            <FooterHeading>Links</FooterHeading>

            <ul className="space-y-3">
              {footerLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block font-play text-[13px] text-white/65 transition-all duration-300 hover:translate-x-1 hover:text-[#743e38] sm:text-[14px]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* =========================
              SERVICES
          ========================== */}
          <div>
            <FooterHeading>Services</FooterHeading>

            <ul className="space-y-3">
              {serviceLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block font-play text-[13px] text-white/65 transition-all duration-300 hover:translate-x-1 hover:text-[#743e38] sm:text-[14px]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* =========================
              CONTACT
          ========================== */}
          <div>
            <FooterHeading>Contact Us</FooterHeading>

            <ul className="space-y-3 font-play text-[13px] leading-6 text-white/65 sm:text-[14px]">
              <li>
                The Curve Building, Showroom G11,
                <br />
                Sheikh Zayed Service Road,
                <br />
                Al Quoz 3, Dubai, UAE
              </li>

              <li>
                <a
                  href="tel:+971586023677"
                  aria-label="Call Casa Kraft Interiors at +971 58 602 3677"
                  className="transition-colors duration-300 hover:text-[#743e38]"
                >
                  +971 58 602 3677
                </a>
              </li>

              <li>
                <a
                  href="tel:+97144208855"
                  aria-label="Call Casa Kraft Interiors at +971 4 420 8855"
                  className="transition-colors duration-300 hover:text-[#743e38]"
                >
                  +971 4 420 8855
                </a>
              </li>

              <li>
                <a
                  href="mailto:info@casakraftinteriors.ae"
                  className="break-all transition-colors duration-300 hover:text-[#743e38]"
                >
                  info@casakraftinteriors.ae
                </a>
              </li>

              <li>
                <a
                  href="https://wa.me/971586023677"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Contact Casa Kraft Interiors on WhatsApp"
                  className="transition-colors duration-300 hover:text-[#743e38]"
                >
                  WhatsApp
                </a>
              </li>
            </ul>

            {/* SOCIAL ICONS */}
            <div
              className="mt-6 flex items-center gap-3"
              aria-label="Casa Kraft Interiors social media links"
            >
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit Casa Kraft Interiors on ${social.label}`}
                    className="flex h-9 w-9 items-center justify-center border border-white/15 bg-[#232323] text-sm text-white/70 transition-all duration-300 hover:border-[#743e38] hover:bg-[#743e38] hover:text-white"
                  >
                    <Icon
                      aria-hidden="true"
                      focusable="false"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* =========================
            LEGAL LINKS
        ========================== */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-white/10 pt-7 lg:justify-start">
          {legalLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-play text-[12px] text-white/45 transition-colors duration-300 hover:text-[#743e38] sm:text-[13px]"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* =========================
            BOTTOM BAR
        ========================== */}
        <div className="mt-7 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 text-center lg:flex-row lg:text-left">
          {/* LOGO */}
          <Link
            href="/"
            aria-label="Casa Kraft Interiors homepage"
            className="transition-opacity duration-300 hover:opacity-80"
          >
            <Image
              src="/images/logo.svg"
              alt="Casa Kraft Interiors"
              width={150}
              height={55}
              className="h-auto w-16 brightness-0 invert"
            />
          </Link>

          {/* ADDRESS */}
          <p className="max-w-[470px] font-play text-[12px] leading-6 text-white/45 sm:text-[13px]">
            The Curve Building, Showroom G11, Sheikh Zayed Service Road,
            Al Quoz 3, Dubai, UAE
          </p>

          {/* COPYRIGHT */}
          <p className="font-play text-[12px] text-white/45 sm:text-[13px]">
            © {currentYear} Casa Kraft Interiors. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;