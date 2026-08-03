"use client";

import React from "react";

const AboutSection = () => {
  return (
    <section className="w-full border-y border-black/70 bg-[#171717] px-5 py-10 text-white sm:px-8 sm:py-12 lg:py-6">
      <div className="mx-auto flex min-h-[180px] max-w-[1000px] flex-col items-center justify-center text-center">
        {/* Heading */}
        <h2 className="font-play text-[28px] font-semibold leading-[1.2] tracking-[0.01em] text-[#fffaf7] drop-shadow-[0_1px_1px_rgba(202,161,147,0.65)] sm:text-[34px] lg:text-[40px]">
          Luxury Interior Design Company
        </h2>

        {/* Description */}
        <p className="mt-7 max-w-[850px] font-play text-[15px] font-normal leading-[1.5] text-white/95 sm:text-[17px] lg:text-[19px]">
          Creating sophisticated residential and commercial interiors through
          thoughtful design, premium craftsmanship and complete fit-out
          solutions. Creating sophisticated residential and commercial
          interiors through thoughtful design, premium craftsmanship and
          complete fit-out solutions.
        </p>
      </div>
    </section>
  );
};

export default AboutSection;