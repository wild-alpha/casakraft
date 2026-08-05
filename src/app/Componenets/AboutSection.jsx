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
          <p className="mx-auto mt-7 max-w-[1000px] font-play text-[13px] font-normal leading-[1.55] text-white/95 sm:text-[15px] lg:text-[16px]">
          Casa Kraft Interiors is a <b><a href="https://casakraftinteriors.ae/interior-design-dubai"> Dubai interior design</a></b> and <b><a href="https://casakraftinteriors.ae/renovation-dubai">Renovation company</a></b> providing services for villas, apartments, offices, and commercial interiors. The one team manages the design, build concept, 3D visualization, and space planning from design to fit-out and MEP coordination till the handover stage so that the clients have only one point of contact instead of two different design and build companies.
         
          The majority of projects belong to one of these two categories: either a residence where the owner is sure of the design and wishes to have it interior-decorated, or a building where construction must be done prior to any designing. Casa Kraft Interiors scopes both the same way: a site visit, a written estimate, and a single project timeline rather than quoting design and construction as two separate engagements.

        </p>
      </div>
    </section>
    
  );
};

export default AboutSection;