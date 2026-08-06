"use client";

import Link from "next/link";
import Image from "next/image";
import React, { useEffect, useState } from "react";

import {
  FaInstagram,
  FaFacebookF,
  FaLinkedin,
  FaPhoneAlt,
} from "react-icons/fa";

import { IoMdCloseCircleOutline } from "react-icons/io";
import { HiChevronDown } from "react-icons/hi";

const navLinks = [
  {
    title: "Home",
    path: "/",
  },
  {
    title: "About Us",
    path: "/about-us",
  },
  {
    title: "Services",
    path: "/",
    submenu: [
      {
        title: "Renovation",
        path: "/renovation-dubai",
      },
      {
        title: "Interior Design",
        path: "/interior-design-dubai",
      },
    ],
  },
  {
    title: "Gallery",
    path: "/gallery",
  },
  {
    title: "Our Blogs",
    path: "/blogs",
  },
  {
    title: "Contact Us",
    path: "/contact-us",
  },
];

const socialLinks = [
  {
    icon: FaInstagram,
    href: "https://www.instagram.com/casakraftinteriors.ae/",
    label: "Instagram",
    hoverColor: "hover:text-pink-500",
  },
  {
    icon: FaFacebookF,
    href: "https://www.facebook.com/",
    label: "Facebook",
    hoverColor: "hover:text-blue-500",
  },
  {
    icon: FaLinkedin,
    href: "https://www.linkedin.com/company/110286081/",
    label: "LinkedIn",
    hoverColor: "hover:text-blue-600",
  },
];

const Navbar = () => {
  const [navbarOpen, setNavbarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openMobileMenu, setOpenMobileMenu] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!navbarOpen) {
      setOpenMobileMenu(null);
    }
  }, [navbarOpen]);

  const closeMobileMenu = () => {
    setNavbarOpen(false);
    setOpenMobileMenu(null);
  };

  const toggleMobileSubmenu = (index) => {
    setOpenMobileMenu((currentIndex) =>
      currentIndex === index ? null : index
    );
  };

  return (
    <nav
      aria-label="Primary navigation"
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled || navbarOpen
          ? "bg-[#121212]/90 shadow-md backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      {/* TOP GRADIENT LINE */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-[#caa193] to-[#a0624d]"
      />

      {/* NAVBAR CONTAINER */}
      <div className="relative h-[56px] px-4 text-white md:h-[82px] md:px-6">
        {/* DESKTOP NAVBAR */}
        <div className="hidden h-full grid-cols-[210px_1fr_auto] items-center gap-5 md:grid">
          {/* LOGO */}
          <Link
            href="/"
            className="flex items-center"
            aria-label="Casa Kraft Interiors homepage"
          >
            <Image
              src="/images/logo.svg"
              alt="Casa Kraft Interiors"
              width={250}
              height={80}
              className="h-auto w-36 brightness-0 invert lg:w-20"
              priority
            />
          </Link>

          {/* DESKTOP NAVIGATION LINKS */}
          <div className="flex items-center justify-center gap-5 lg:gap-7">
            {navLinks.map((link) => (
              <div
                key={link.title}
                className="group relative"
              >
                {link.submenu?.length > 0 ? (
                  <button
                    type="button"
                    className="flex items-center gap-1 py-7 text-[11px] uppercase tracking-wide text-white transition-colors duration-300 hover:text-[#caa193] lg:text-[13px]"
                    aria-haspopup="true"
                  >
                    {link.title}

                    <HiChevronDown
                      aria-hidden="true"
                      focusable="false"
                      className="text-sm text-[#caa193] transition-transform duration-300 group-hover:rotate-180"
                    />
                  </button>
                ) : (
                  <Link
                    href={link.path}
                    className="flex items-center gap-1 py-7 text-[11px] uppercase tracking-wide text-white transition-colors duration-300 hover:text-[#caa193] lg:text-[13px]"
                  >
                    {link.title}
                  </Link>
                )}

                {/* HOVER UNDERLINE */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-5 left-0 h-[2px] w-0 bg-[#caa193] transition-all duration-300 group-hover:w-full"
                />

                {/* DESKTOP SERVICES DROPDOWN */}
                {link.submenu?.length > 0 && (
                  <div className="invisible absolute left-0 top-full z-50 translate-y-2 pt-3 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="w-[230px] overflow-hidden bg-black/90 shadow-xl backdrop-blur-md">
                      {link.submenu.map((item) => (
                        <Link
                          key={item.title}
                          href={item.path}
                          className="block border-b border-[#caa193]/70 px-6 py-4 text-[12px] uppercase tracking-wide text-white transition-all duration-300 last:border-b-0 hover:bg-white/5 hover:text-[#caa193]"
                        >
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* DESKTOP CONTACT AND SOCIAL LINKS */}
          <div className="flex items-center justify-end gap-4 whitespace-nowrap text-[12px] lg:text-[14px]">
            {/* PHONE NUMBERS IN ONE ROW */}
            <div className="flex items-center gap-4">
              <a
                href="tel:+971586023677"
                aria-label="Call Casa Kraft Interiors at +971 58 602 3677"
                className="flex items-center gap-1 transition-colors hover:text-[#caa193]"
              >
                <FaPhoneAlt
                  aria-hidden="true"
                  focusable="false"
                  className="text-xs"
                />

                <span>+971 58 602 3677</span>
              </a>

              <a
                href="tel:+97144208855"
                aria-label="Call Casa Kraft Interiors at +971 58 602 3677"
                className="flex items-center gap-1 text-white/80 transition-colors hover:text-[#caa193]"
              >
                <FaPhoneAlt
                  aria-hidden="true"
                  focusable="false"
                  className="text-xs"
                />

                <span>+971 4 420 8855</span>
              </a>
            </div>

            {/* SOCIAL LINKS */}
            <div
              className="flex items-center gap-3 text-sm lg:text-base"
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
                    className={`${social.hoverColor} transition-colors duration-300`}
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

        {/* MOBILE NAVBAR */}
        <div className="flex h-full mt-4 items-center justify-between md:hidden">
          {/* MOBILE LOGO */}
          <Link
            href="/"
            className="flex items-center"
            aria-label="Casa Kraft Interiors homepage"
            onClick={closeMobileMenu}
          >
            <Image
              src="/images/logo.svg"
              alt="Casa Kraft Interiors"
              width={180}
              height={60}
              className="h-auto w-28 brightness-0 invert"
              priority
            />
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() =>
              setNavbarOpen((previousState) => !previousState)
            }
            className="text-white"
            aria-label={
              navbarOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={navbarOpen}
            aria-controls="mobile-navigation-menu"
          >
            {!navbarOpen ? (
              <span
                aria-hidden="true"
                className="flex w-8 flex-col gap-[6px]"
              >
                <span className="h-[2px] w-full bg-white" />
                <span className="h-[2px] w-full bg-white" />
                <span className="h-[2px] w-full bg-white" />
              </span>
            ) : (
              <IoMdCloseCircleOutline
                aria-hidden="true"
                focusable="false"
                className="text-4xl"
              />
            )}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {navbarOpen && (
        <div
          id="mobile-navigation-menu"
          className="max-h-[calc(100vh-58px)] overflow-y-auto border-t border-white/10 bg-black/95 backdrop-blur-md md:hidden"
        >
          <div className="space-y-2 px-4 py-4">
            {/* CASA KRAFT TAGLINE */}
            <p className="border-b border-[#caa193]/50 pb-4 text-sm leading-relaxed text-white/70">
              Plan your dream home Interior Design with us!
            </p>

            {/* MOBILE NAVIGATION LINKS */}
            {navLinks.map((link, index) => {
              const hasSubmenu = link.submenu?.length > 0;
              const isOpen = openMobileMenu === index;
              const submenuId = `mobile-submenu-${index}`;

              return (
                <div
                  key={link.title}
                  className="border-b border-[#caa193]/50 pb-2 last:border-b-0"
                >
                  <div className="flex items-center justify-between gap-3">
                    {hasSubmenu ? (
                      <button
                        type="button"
                        onClick={() =>
                          toggleMobileSubmenu(index)
                        }
                        className="flex-1 py-3 text-left text-base uppercase tracking-wide text-white"
                        aria-expanded={isOpen}
                        aria-controls={submenuId}
                      >
                        {link.title}
                      </button>
                    ) : (
                      <Link
                        href={link.path}
                        className="flex-1 py-3 text-base uppercase tracking-wide text-white"
                        onClick={closeMobileMenu}
                      >
                        {link.title}
                      </Link>
                    )}

                    {hasSubmenu && (
                      <button
                        type="button"
                        onClick={() =>
                          toggleMobileSubmenu(index)
                        }
                        className="p-2 text-white"
                        aria-label={`${
                          isOpen ? "Close" : "Open"
                        } ${link.title} submenu`}
                        aria-expanded={isOpen}
                        aria-controls={submenuId}
                      >
                        <HiChevronDown
                          aria-hidden="true"
                          focusable="false"
                          className={`text-xl transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {/* MOBILE SERVICES SUBMENU */}
                  {isOpen && hasSubmenu && (
                    <div
                      id={submenuId}
                      className="pb-2 pl-3"
                    >
                      {link.submenu.map((item) => (
                        <Link
                          key={item.title}
                          href={item.path}
                          className="block border-l border-[#caa193]/50 py-3 pl-3 text-sm uppercase tracking-wide text-white/80 transition-colors hover:text-[#caa193]"
                          onClick={closeMobileMenu}
                        >
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* MOBILE CONTACT DETAILS */}
            <div className="space-y-3 pt-4">
              <a
                href="tel:+971586023677"
                aria-label="Call Casa Kraft Interiors at +971 58 602 3677"
                className="flex items-center gap-2 text-sm text-white"
              >
                <FaPhoneAlt
                  aria-hidden="true"
                  focusable="false"
                  className="text-xs"
                />

                <span>+971 58 602 36cf77</span>
              </a>

              <a
                href="tel:+97144208855"
                aria-label="Call Casa Kraft Interiors at +971 58 602 3677"
                className="flex items-center gap-2 text-sm text-white"
              >
                <FaPhoneAlt
                  aria-hidden="true"
                  focusable="false"
                  className="text-xs"
                />

                <span>+971 58 602 3677</span>
              </a>

              {/* MOBILE SOCIAL LINKS */}
              <div
                className="flex items-center gap-4 pt-2 text-lg text-white"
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
                      className={`${social.hoverColor} transition-colors duration-300`}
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
        </div>
      )}
    </nav>
  );
};

export default Navbar;