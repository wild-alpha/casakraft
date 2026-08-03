"use client";

import React, { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const GetInTouch = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      gsap.from(contentRef.current, {
        opacity: 0,
        y: 35,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
        },
      });
    }, sectionRef);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="border-y border-white/10 bg-[#171717] px-5 py-12 text-white sm:px-8 lg:py-16"
    >
      <div
        ref={contentRef}
        className="mx-auto max-w-[1200px] bg-[#232323] px-6 py-10 text-center sm:px-10 sm:py-12 lg:px-14"
      >
        {/* LABEL */}
        <p className="font-play text-[11px] font-medium uppercase tracking-[0.22em] text-[#743e38] sm:text-xs">
          Start Your Project
        </p>

        {/* HEADING */}
        <h2 className="mt-3 font-play text-[27px] font-semibold leading-[1.2] tracking-[0.01em] text-white sm:text-[32px] lg:text-[38px]">
          Get in Touch with Casa Kraft
        </h2>

        {/* BRAND LINE */}
        <div className="mx-auto mt-4 h-[2px] w-20 bg-[#743e38]" />

        {/* DESCRIPTION */}
        <p className="mx-auto mt-5 max-w-[680px] font-play text-[14px] leading-6 text-white/70 sm:text-[16px]">
          Discuss your interior design or renovation project with our team and
          discover a tailored solution for your space in Dubai.
        </p>

        {/* CTA BUTTONS */}
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/gallery"
            className="inline-flex min-h-[46px] min-w-[180px] items-center justify-center border border-[#743e38] bg-[#743e38] px-7 font-play text-[13px] font-medium text-white transition-colors duration-300 hover:bg-[#63332f]"
          >
            See Our Projects
          </Link>

          <a
            href="https://wa.me/971586023677"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] min-w-[180px] items-center justify-center border border-[#743e38] bg-transparent px-7 font-play text-[13px] font-medium text-white transition-colors duration-300 hover:bg-[#743e38]"
          >
            WhatsApp Us
          </a>

          <a
            href="mailto:info@casakraftinteriors.ae"
            className="inline-flex min-h-[46px] min-w-[180px] items-center justify-center border border-white/20 bg-transparent px-7 font-play text-[13px] font-medium text-white transition-colors duration-300 hover:border-[#743e38] hover:text-white"
          >
            Request Quote
          </a>
        </div>
      </div>
    </section>
  );
};

export default GetInTouch;