"use client";

import React from "react";

const DesignV = () => {
  return (
    <div className="w-screen ml-[calc(50%-50vw)] bg-[#0D0E0D] py-14 border-y border-[#3B382B]">
      <div className="max-w-4xl mx-auto px-4 text-center">
        {/* Top Tag / Sub-label */}
        <p className="text-[11px] font-medium text-[#B89D6A] uppercase tracking-[0.25em] mb-2">
          Get In Touch
        </p>

        {/* Main Heading */}
        <h2 className="text-2xl md:text-4xl font-serif font-normal text-white mb-3">
          Get In Touch With <span className="text-[#B89D6A]">Casa Kraft</span>
        </h2>

        {/* Sub-text */}
        <p className="text-[#C8B9A7] text-xs md:text-sm mb-8 font-light max-w-xl mx-auto">
          Luxury Penthouse Interior Design & Fit-Out Specialists in Palm Jumeirah, Dubai
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          {/* Solid Gold Button */}
          <a
            href="/gallery"
            className="w-full sm:w-auto bg-[#B89D6A] hover:bg-white text-black px-7 py-3 text-xs uppercase tracking-widest font-semibold transition duration-300 rounded-none text-center min-w-[200px]"
          >
            See Our Projects
          </a>

          {/* Muted Dark Olive Button */}
          <a
            href="https://wa.me/971586023677"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-[#3B382B] hover:bg-[#B89D6A] text-[#EADCC0] hover:text-black border border-[#B89D6A]/30 px-7 py-3 text-xs uppercase tracking-widest font-semibold transition duration-300 rounded-none text-center min-w-[200px]"
          >
            WhatsApp Us
          </a>

          {/* Outline Gold Button */}
          <a
            href="/contact-us"
            className="w-full sm:w-auto border border-[#B89D6A] text-[#B89D6A] hover:bg-[#B89D6A] hover:text-black px-7 py-3 text-xs uppercase tracking-widest font-semibold transition duration-300 rounded-none text-center min-w-[200px]"
          >
            Request Quote
          </a>
        </div>
      </div>
    </div>
  );
};

export default DesignV;