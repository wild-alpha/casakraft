"use client";

import Image from "next/image";
import Link from "next/link";

const WhatWeDo = () => {
  return (
    <section className="w-full bg-[#000000] px-5 py-10 text-white sm:px-8 sm:py-12 lg:px-8 lg:py-11">
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-8 lg:grid-cols-[0.82fr_1fr] lg:gap-8">
        {/* LEFT CONTENT PANEL */}
        <div className="flex min-h-[430px] items-center bg-[#232323] px-7 py-8 sm:px-9 lg:px-7 xl:px-8">
          <div className="w-full">
            {/* HEADING */}
            <h2 className="font-play text-[25px] font-semibold leading-[1.2] tracking-[0.01em] text-[#fffaf7] drop-shadow-[0_1px_1px_rgba(202,161,147,0.65)] sm:text-[29px] lg:text-[30px]">
           Why Homeowners Choose Casa Kraft Interiors?
            </h2>

            {/* DESCRIPTION */}
            <div className="mx-auto mt-7 max-w-[1000px] font-play text-[13px] font-normal leading-[1.55] text-white/95 sm:text-[15px] lg:text-[16px]">
          
              <p>
             At Casa Kraft, all interior design and renovation services are offered under one roof. This ensures that you have one team that will see your project from the consultation all the way to its completion. Unlike having multiple contractors and designers for each service, here you have only one team member responsible for all the steps in the renovation process. The services we offer include 3D designing, space planning, material sourcing, in-house joinery, fit-out, and project management. Through our experience with Dubai Municipality and DCD approvals, and delivery of projects on Nakheel and Emaar properties, we know what it takes to deliver successfully renovated spaces in Dubai. All projects start with a free consultation and site visit.

              </p>
            </div>

            {/* CTA */}
            <div className="mt-7">
              <Link
                href="/contact-us"
                className="inline-flex min-h-[42px] items-center justify-center border border-[#743e38] px-4 py-2 font-play text-[15px] text-white transition-all duration-300 hover:border-[#9a554e] hover:bg-[#743e38]"
              >
                Free Consultation
              </Link>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative min-h-[340px] overflow-hidden sm:min-h-[430px]">
          <Image
            src="/images/aptt3.png"
            alt="Luxury residential towers and waterfront in Dubai"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-center"
          />

          <div className="pointer-events-none absolute inset-0 bg-black/5" />
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;