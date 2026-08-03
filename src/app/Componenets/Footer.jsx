"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaInstagram,
  FaLinkedin,
  FaPinterest,
} from "react-icons/fa";

import gsap from "gsap";

const footerLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Our Blogs", href: "/blogs" },
];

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

const FooterHeading = ({ children }) => {
  return (
    <div className="mb-5">
      <h3 className="font-play text-[17px] font-semibold tracking-[0.02em] text-white">
        {children}
      </h3>

      <div className="mt-3 h-[2px] w-12 bg-[#743e38]" />
    </div>
  );
};

const Footer = () => {
  const footerRef = useRef(null);

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.from(".footer-animate", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.from(".footer-link", {
        opacity: 0,
        x: -12,
        duration: 0.6,
        stagger: 0.04,
        delay: 0.2,
        ease: "power2.out",
      });
    }, footerRef);

    return () => context.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="overflow-hidden border-t border-white/10 bg-[#171717] text-white"
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 py-12 sm:px-8 lg:px-14 lg:py-16">
        {/* TOP GRID */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_1fr_0.9fr]">
          {/* ABOUT */}
          <div className="footer-animate">
            <FooterHeading>About Us</FooterHeading>

            <p className="max-w-[430px] font-play text-[13px] leading-7 text-white/65 sm:text-[14px]">
              Casa Kraft Interiors is a luxury interior design and renovation
              company in Dubai, delivering premium villa, apartment, office and
              commercial transformations. We specialise in bespoke interior
              design, turnkey fit-out solutions and high-end renovations across
              the UAE.
            </p>
          </div>

          {/* LINKS */}
          <div className="footer-animate">
            <FooterHeading>Links</FooterHeading>

            <ul className="space-y-3">
              {footerLinks.map((item) => (
                <li
                  key={item.href}
                  className="footer-link"
                >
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

          {/* SERVICES */}
          <div className="footer-animate">
            <FooterHeading>Services</FooterHeading>

            <ul className="space-y-3">
              {serviceLinks.map((item) => (
                <li
                  key={item.href}
                  className="footer-link"
                >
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

          {/* CONTACT */}
          <div className="footer-animate">
            <FooterHeading>Contact Us</FooterHeading>

            <ul className="space-y-3 font-play text-[13px] text-white/65 sm:text-[14px]">
              <li className="footer-link">
                Dubai, UAE
              </li>

              <li className="footer-link">
                <a
                  href="tel:+971586023677"
                  className="transition-colors duration-300 hover:text-[#743e38]"
                >
                  +971 58 602 3677
                </a>
              </li>

              <li className="footer-link">
                <a
                  href="tel:+97144208855"
                  className="transition-colors duration-300 hover:text-[#743e38]"
                >
                  +971 4 420 8855
                </a>
              </li>

              <li className="footer-link">
                <a
                  href="mailto:info@casakraft.ae"
                  className="break-all transition-colors duration-300 hover:text-[#743e38]"
                >
                  info@casakraft.ae
                </a>
              </li>

              <li className="footer-link">
                <a
                  href="https://wa.me/971586023677"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-300 hover:text-[#743e38]"
                >
                  WhatsApp
                </a>
              </li>
            </ul>

            {/* SOCIAL ICONS */}
            <div
              className="mt-6 flex items-center gap-3"
              aria-label="Casa Kraft social media links"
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

        {/* BOTTOM BAR */}
        <div className="footer-animate mt-12 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 text-center lg:flex-row lg:text-left">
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
              className="h-auto w-32 brightness-0 invert"
            />
          </Link>

          {/* ADDRESS */}
          <p className="max-w-[440px] font-play text-[12px] leading-6 text-white/45 sm:text-[13px]">
            The Curve Building, Showroom G11, Sheikh Zayed Service Road,
            Dubai, UAE
          </p>

          {/* COPYRIGHT */}
          <p className="font-play text-[12px] text-white/45 sm:text-[13px]">
            © 2002–{new Date().getFullYear()} Casa Kraft Interiors
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;