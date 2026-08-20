"use client";

import React from "react";
import Link from "next/link";

const DesignV = () => {
  return (
    <div className="w-full bg-[#111111]  sm:py-15 border-y border-[#4e2825]/40 font-play overflow-x-hidden ">
      <div className="max-w-4xl mx-auto px-4 text-center">
        {/* Top Sub-label */}
        <p className="text-[11px] uppercase tracking-[2px] text-[#4e2825] font-medium mb-1.5">
          GET IN TOUCH
        </p>

        {/* Main Serif Heading */}
        <h2 className="text-[24px] sm:text-[34px] md:text-[40px] font-normal text-white mb-2 leading-[1.2] tracking-[-0.02em]">
          Get In Touch With <span className="font-normal text-white">Casa Kraft</span>
        </h2>

        {/* Sub-text */}
        <p className="text-[#CFCFCF] text-xs sm:text-[15px] mb-6 font-normal max-w-xl mx-auto leading-[1.45]">
          Luxury Penthouse Interior Design & Fit-Out Specialists in Palm Jumeirah, Dubai
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto">
          {/* Main Outlined Maroon Button */}
          <Link
            href="/gallery"
            className="w-full sm:w-auto bg-transparent hover:bg-[#4e2825] text-white border-2 border-[#4e2825] hover:border-[#743e38] px-8 py-3 text-xs uppercase tracking-widest font-semibold rounded-sm text-center min-w-[190px] transition duration-300"
          >
            See Our Projects
          </Link>

          {/* Secondary Dark Neutral Button */}
          <a
            href="https://wa.me/971586023677"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-[#1C1C1C] text-[#F3F1EC] border border-[#3A3A3A] hover:border-[#743e38] hover:text-white px-8 py-3 text-xs uppercase tracking-widest font-semibold rounded-sm text-center min-w-[190px] transition duration-300"
          >
            WhatsApp Us
          </a>

          {/* White Border Outline Button */}
          <Link
            href="/contact-us"
            className="w-full sm:w-auto border-2 border-white text-white bg-transparent hover:bg-white hover:text-black px-8 py-3 text-xs uppercase tracking-widest font-semibold rounded-sm text-center min-w-[190px] transition duration-300"
          >
            Request Quote
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DesignV;