
import Image from "next/image";
import Link from "next/link";

const highlights = [
  { label: "Approved by", value: "DM & DCD" },
  { label: "Experience", value: "8+ Years" },
  { label: "Joinery", value: "Own Factory" },
];

const PHeroSection = () => {
  return (
    <section className="relative isolate w-full overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/burj-khalifa-address-boulevard-apartment-interior.webp"
        alt="Casa Kraft Interiors residential interior design in Dubai"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Dark Overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/30"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 px-4 sm:px-8 lg:px-16">
        <div className="container mx-auto pt-32 pb-12 sm:pb-16 text-white">
          <div className="max-w-3xl">

            <h1 className="text-3xl sm:text-5xl font-conthrax leading-tight">
              Interior Design Company in{" "}
              <span className="text-[#b98877]">
                Palm Jumeirah, Dubai
              </span>
            </h1>

            <p className="font-play mt-5 max-w-2xl text-gray-200 text-sm sm:text-base leading-relaxed">
              Casa Kraft Interiors is an interior design company in Palm
              Jumeirah offering residential interior design, renovation
              and fit-out solutions. From Signature Villas to modern
              apartments, we manage projects from initial space planning
              and design through execution and final handover, bringing
              every stage together under one roof.
            </p>

            {/* CTA Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link
                href="/contact-us"
                className="bg-[#b98877] hover:bg-[#caa193] text-black font-conthrax px-7 py-3.5 rounded-md text-center text-sm transition-colors duration-300"
              >
                Book a Consultation
              </Link>

              <a
                href="https://wa.me/971586023677"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#b98877] text-[#caa193] hover:bg-[#b98877] hover:text-black font-conthrax px-7 py-3.5 rounded-md text-center text-sm transition-colors duration-300"
              >
                WhatsApp +971 58 602 3677
              </a>
            </div>

            {/* Company Highlights */}
            <div className="mt-8 grid grid-cols-3 max-w-xl gap-3 sm:gap-6">
              {highlights.map((h) => (
                <div
                  key={h.label}
                  className="border-l-2 border-[#b98877] pl-3 sm:pl-4"
                >
                  <p className="text-[10px] sm:text-xs uppercase tracking-widest text-gray-300 font-play">
                    {h.label}
                  </p>

                  <p className="text-sm sm:text-lg font-conthrax">
                    {h.value}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default PHeroSection;
