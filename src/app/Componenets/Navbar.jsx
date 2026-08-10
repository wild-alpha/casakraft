"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  {
    label: "HOME",
    href: "/",
  },
  {
    label: "ABOUT US",
    href: "/about-us",
  },
  {
    label: "SERVICES",
    href: "/services",
    dropdown: [
      {
        label: "Interior Design",
        href: "/services/interior-design",
      },
      {
        label: "Renovation",
        href: "/services/renovation",
      },
    ],
  },
  {
    label: "PROJECTS",
    href: "/gallery",
  },
  {
    label: "AREAS",
    href: "/#areas",
  },
  {
    label: "INSIGHTS",
    // NOTE: this and the "News" child below both point to "/" — looks like
    // an unfinished placeholder ("Blogs" correctly points to /blogs). Left
    // as-is since I don't have a confirmed real URL to point it to.
    href: "/",
    dropdown: [
      {
        label: "News",
        href: "/",
      },
      {
        label: "Blogs",
        href: "/blogs",
      },
    ],
  },
  {
    label: "CONTACT",
    href: "/contact-us",
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const [navVisible, setNavVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);

  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollDifference = currentScrollY - lastScrollY.current;

      setIsScrolled(currentScrollY > 20);

      // Always keep the navbar visible near the top of the page.
      if (currentScrollY < 80) {
        setNavVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      // Keep the navbar visible while the mobile menu is open.
      if (menuOpen) {
        setNavVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      // Hide when scrolling down.
      if (scrollDifference > 6) {
        setNavVisible(false);
      }

      // Show again with a slight upward scroll.
      if (scrollDifference < -4) {
        setNavVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [menuOpen]);

  const toggleDropdown = (label) => {
    setMobileDropdown((current) => (current === label ? null : label));
  };

  const closeMenu = () => {
    setMenuOpen(false);
    setMobileDropdown(null);
  };

  return (
    <header
      className={`
        fixed
        left-0
        top-0
        z-50
        w-full
        transition-transform
        duration-300
        ease-out
        ${navVisible ? "translate-y-0" : "-translate-y-full"}
      `}
    >
      <nav
        className={`
          border-b
          transition-colors
          duration-300
          ${
            isScrolled
              ? "border-white/10 bg-[#090806]/95 backdrop-blur-md"
              : "border-white/10 bg-[#090806]/85 backdrop-blur-md xl:border-transparent xl:bg-transparent xl:backdrop-blur-none"
          }
        `}
      >
        <div
          className="
            mx-auto
            flex
            h-[76px]
            max-w-[1600px]
            items-center
            justify-between
            px-4
            sm:px-6
            lg:px-8
            xl:px-10
            2xl:px-14
          "
        >
          {/* Logo */}
          <Link
            href="/"
<<<<<<< HEAD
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
=======
            aria-label="Casa Kraft Interiors Home"
            className="relative z-10 flex shrink-0 items-center"
>>>>>>> 13ba8fc (home-page-rebuild)
          >
            <Image
              src="/images/logo.svg"
              alt="Casa Kraft Interiors"
              width={180}
              height={60}
              priority
              className="
                h-auto
                w-[135px]
                object-contain
                xl:w-[60px]
              "
            />
          </Link>

<<<<<<< HEAD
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
=======
          {/* Desktop Navigation */}
          <div className="hidden items-center xl:flex">
            <div className="flex items-center gap-6 2xl:gap-8">
              {navLinks.map((item) =>
                item.dropdown ? (
                  <DesktopDropdown key={item.label} item={item} />
                ) : (
                  <DesktopLink key={item.label} item={item} />
                )
              )}
>>>>>>> 13ba8fc (home-page-rebuild)
            </div>
          </div>

          {/* Desktop Contact */}
          <div className="hidden items-center lg:flex">
            <a
              href="tel:+971586023677"
              aria-label="Call Casa Kraft Interiors"
              className="
                flex
                h-[76px]
                items-center
                gap-2
                border-l
                border-white/10
                px-4
                text-[#eee9df]
                hover:text-[#caa193]
                xl:px-5
              "
            >
              <PhoneIcon />

              <span className="whitespace-nowrap text-[11px] font-semibold">
                +971 58 602 3677
              </span>
            </a>

            <a
              href="https://wa.me/971586023677"
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex
                h-[42px]
                items-center
                gap-2
                bg-gradient-to-r
                from-[#4e2825]
                to-[#743e38]
                px-5
                text-[11px]
                font-semibold
                uppercase
                tracking-[0.03em]
                text-[#f8f4ed]
                hover:brightness-110
              "
            >
              <WhatsAppIcon />
              <span>Consultation</span>
            </a>
          </div>

          {/*
            Mobile Controls — was `lg:hidden`, which hid this at 1024px while
            the desktop nav only appears at `xl:flex` (1280px). That left a
            1024-1279px range with no way to open navigation at all: no
            hamburger, no desktop links. Extended to `xl:hidden` so this
            persists until the full desktop nav actually takes over.
          */}
          <div className="flex items-center gap-2 xl:hidden">
            <a
              href="tel:+971586023677"
              aria-label="Call Casa Kraft Interiors"
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                border
                border-white/15
                text-[#eee9df]
              "
            >
              <PhoneIcon />
            </a>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
              onClick={() => {
                setMenuOpen((current) => !current);

                if (menuOpen) {
                  setMobileDropdown(null);
                }
              }}
              className="
                flex
                h-10
                w-10
                flex-col
                items-center
                justify-center
                gap-[5px]
                border
                border-white/15
              "
            >
              <span
                className={`
                  block h-[1px] w-[18px] bg-[#f0ece4]
                  ${menuOpen ? "translate-y-[6px] rotate-45" : ""}
                `}
              />

              <span
                className={`
                  block h-[1px] w-[18px] bg-[#f0ece4]
                  ${menuOpen ? "opacity-0" : ""}
                `}
              />

              <span
                className={`
                  block h-[1px] w-[18px] bg-[#f0ece4]
                  ${menuOpen ? "-translate-y-[6px] -rotate-45" : ""}
                `}
              />
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Menu — see note above, `lg:hidden` -> `xl:hidden` */}
        {menuOpen && (
          <div
            id="mobile-nav-menu"
            className="border-t border-white/10 bg-[#090806] xl:hidden"
          >
            <div className="px-4 pb-7 sm:px-6">
              <div className="flex flex-col">
                {navLinks.map((item) =>
                  item.dropdown ? (
                    <MobileDropdown
                      key={item.label}
                      item={item}
                      isOpen={mobileDropdown === item.label}
                      onToggle={() => toggleDropdown(item.label)}
                      onNavigate={closeMenu}
                    />
                  ) : (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={closeMenu}
                      className="
                        group
                        relative
                        flex
                        min-h-[54px]
                        items-center
                        border-b
                        border-white/[0.07]
                        text-[12px]
                        font-semibold
                        tracking-[0.08em]
                        text-[#eee9df]
                      "
                    >
                      <span className="relative">
                        {item.label}

                        <span
                          className="
                            absolute
                            -bottom-[5px]
                            left-0
                            h-[1px]
                            w-0
                            bg-gradient-to-r
                            from-[#4e2825]
                            to-[#743e38]
                            group-hover:w-full
                          "
                        />
                      </span>
                    </Link>
                  )
                )}
              </div>

              <a
                href="https://wa.me/971586023677"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  mt-6
                  flex
                  h-[50px]
                  w-full
                  items-center
                  justify-center
                  gap-2
                  bg-gradient-to-r
                  from-[#4e2825]
                  to-[#743e38]
                  text-[11px]
                  font-semibold
                  uppercase
                  tracking-[0.08em]
                  text-[#f8f4ed]
                "
              >
                <WhatsAppIcon />
                Book a Consultation
              </a>

              <a
                href="tel:+971586023677"
                className="
                  mt-4
                  flex
                  items-center
                  justify-center
                  gap-2
                  text-[12px]
                  font-medium
                  text-[#c8c0b3]
                "
              >
                <PhoneIcon />
                +971 58 602 3677
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

function DesktopLink({ item }) {
  return (
    <Link
      href={item.href}
      className="
        group
        relative
        flex
        h-[76px]
        items-center
        text-[11px]
        font-semibold
        tracking-[0.03em]
        text-[#eee9df]
        hover:text-[#d0ad85]
      "
    >
      {item.label}

      <span
        className="
          absolute
          bottom-[17px]
          left-0
          h-[2px]
          w-0
          bg-gradient-to-r
          from-[#4e2825]
          to-[#743e38]
          group-hover:w-full
        "
      />
    </Link>
  );
}

function DesktopDropdown({ item }) {
  return (
    <div
      className="
        group
        relative
        flex
        h-[76px]
        items-center
      "
    >
      <Link
        href={item.href}
        className="
          relative
          flex
          h-full
          items-center
          gap-[5px]
          text-[11px]
          font-semibold
          tracking-[0.03em]
          text-[#eee9df]
          group-hover:text-[#d0ad85]
          group-focus-within:text-[#d0ad85]
        "
      >
        {item.label}

        <ChevronDownIcon />

        <span
          className="
            absolute
            bottom-[17px]
            left-0
            h-[2px]
            w-0
            bg-gradient-to-r
            from-[#4e2825]
            to-[#743e38]
            group-hover:w-full
            group-focus-within:w-full
          "
        />
      </Link>

      <div
        className="
          invisible
          absolute
          left-1/2
          top-full
          w-[220px]
          -translate-x-1/2
          border
          border-white/10
          bg-[#11100d]
          opacity-0
          shadow-[0_18px_45px_rgba(0,0,0,0.35)]
          group-hover:visible
          group-hover:opacity-100
          group-focus-within:visible
          group-focus-within:opacity-100
        "
      >
        <div
          className="
            h-[2px]
            w-full
            bg-gradient-to-r
            from-[#4e2825]
            to-[#743e38]
          "
        />

        <div className="py-2">
          {item.dropdown.map((subItem) => (
            <Link
              key={subItem.label}
              href={subItem.href}
              className="
                group/sub
                relative
                flex
                min-h-[46px]
                items-center
                px-5
                text-[11px]
                font-medium
                tracking-[0.04em]
                text-[#cfc8bc]
                hover:bg-white/[0.035]
                hover:text-[#e3c7a4]
              "
            >
              <span
                className="
                  mr-0
                  h-[1px]
                  w-0
                  bg-[#8b5148]
                  group-hover/sub:mr-3
                  group-hover/sub:w-[16px]
                "
              />

              {subItem.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileDropdown({
  item,
  isOpen,
  onToggle,
  onNavigate,
}) {
  return (
    <div className="border-b border-white/[0.07]">
      <div className="flex min-h-[54px] items-center">
        <Link
          href={item.href}
          onClick={onNavigate}
          className="
            flex
            flex-1
            items-center
            text-[12px]
            font-semibold
            tracking-[0.08em]
            text-[#eee9df]
          "
        >
          {item.label}
        </Link>

        <button
          type="button"
          onClick={onToggle}
          aria-label={`Open ${item.label} menu`}
          aria-expanded={isOpen}
          className="
            flex
            h-[54px]
            w-[54px]
            items-center
            justify-center
            text-[#cfc8bc]
          "
        >
          <span className={isOpen ? "rotate-180" : ""}>
            <ChevronDownIcon />
          </span>
        </button>
      </div>

      {isOpen && (
        <div
          className="
            border-t
            border-white/[0.05]
            bg-[#0e0d0b]
            px-4
            py-2
          "
        >
          {item.dropdown.map((subItem) => (
            <Link
              key={subItem.label}
              href={subItem.href}
              onClick={onNavigate}
              className="
                flex
                min-h-[46px]
                items-center
                gap-3
                border-b
                border-white/[0.05]
                text-[11px]
                font-medium
                tracking-[0.05em]
                text-[#beb6aa]
                last:border-b-0
                hover:text-[#d0ad85]
              "
            >
              <span
                className="
                  h-[1px]
                  w-[14px]
                  bg-gradient-to-r
                  from-[#4e2825]
                  to-[#743e38]
                "
              />

              {subItem.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function ChevronDownIcon() {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M6 9L12 15L18 9"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PhoneIcon() {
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
        d="M22 16.92V19.92C22 20.47 21.55 20.92 21 20.92C11.61 20.92 4 13.31 4 3.92C4 3.37 4.45 2.92 5 2.92H8C8.5 2.92 8.93 3.29 8.99 3.79C9.1 4.69 9.32 5.57 9.63 6.4C9.77 6.78 9.68 7.2 9.4 7.48L8.13 8.75C9.37 11.19 11.73 13.55 14.17 14.79L15.44 13.52C15.72 13.24 16.14 13.15 16.52 13.29C17.35 13.6 18.23 13.82 19.13 13.93C19.63 13.99 20 14.42 20 14.92V16.92H22Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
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