"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const images = [
  "/images/apartment-interior-design.png",
  "/images/apartment living room Atlantis The Royal Residences Dubai.png",
  "/images/apartment-interior-design.png",
  "/images/apartment living room Atlantis The Royal Residences Dubai.png",
];

const HeroSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((previousIndex) =>
        previousIndex === images.length - 1
          ? 0
          : previousIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-[620px] w-full overflow-hidden sm:h-[680px] lg:h-[665px]">
      {/* BACKGROUND IMAGE SLIDER */}
      {images.map((src, index) => (
        <div
          key={`${src}-${index}`}
          className={`absolute inset-0 transition-opacity duration-[1800ms] ease-in-out ${
            index === currentIndex
              ? "opacity-100"
              : "opacity-0"
          }`}
        >
          <Image
            src={src}
            alt={`Casa Kraft luxury interior design project ${
              index + 1
            }`}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ))}

      {/* DARK OVERLAYS */}
      <div className="absolute inset-0 z-10 bg-black/30" />

      <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/55 via-black/20 to-transparent" />

      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/35 via-transparent to-black/10" />

      {/* HERO CONTENT */}
      <div className="relative z-20 flex h-full w-full items-end px-5 pb-12 sm:px-8 sm:pb-16 lg:px-[54px] lg:pb-[60px]">
        <div className="w-full max-w-[620px] text-left text-white">
          {/* MAIN HEADING */}
          <h1 className="font-play text-[38px] font-normal leading-[1.12] tracking-[-0.02em] text-white sm:text-[44px] lg:text-[46px]">
            <span className="block">
              Luxury Interior Design
            </span>

            <span className="block">
              Company in Dubai
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-3 max-w-[550px] font-play text-[16px] font-normal leading-[1.45] text-white/95 sm:text-[18px] lg:text-[19px]">
            Creating sophisticated residential and commercial
            interiors through thoughtful design, premium
            craftsmanship and complete fit-out solutions.
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Link
              href="/gallery"
              className="inline-flex min-h-[41px] min-w-[175px] items-center justify-center border-2 border-white bg-transparent px-5 py-1.5 font-play text-[17px] font-normal text-white transition-all duration-300 hover:bg-white hover:text-black sm:text-[18px]"
            >
              Our Projects
            </Link>

            <Link
              href="/contact-us"
              className="inline-flex min-h-[41px] min-w-[215px] items-center justify-center border-2 border-white bg-transparent px-5 py-1.5 font-play text-[17px] font-normal text-white transition-all duration-300 hover:bg-white hover:text-black sm:text-[18px]"
            >
              Free Consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;