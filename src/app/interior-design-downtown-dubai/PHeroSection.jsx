import Image from "next/image";
import Link from "next/link";

const highlights = [
  { label: "Approved by", value: "DM & DCD" },
  { label: "Design process", value: "7 Stages" },
  { label: "Joinery", value: "In-House" },
];

const PHeroSection = () => {
  return (
    <section className="relative w-full min-h-[85vh] overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/burj-khalifa-address-boulevard-apartment-interior.webp"
        alt="Interior design company in Downtown Dubai - luxury apartment interior by Casa Kraft"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/25 z-10" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#121212] to-transparent z-10" />

      {/* Content */}
      <div className="relative z-20 flex items-center min-h-[85vh] px-4 sm:px-8 lg:px-16">
        <div className="container mx-auto pt-32 pb-36 sm:pb-48 text-white">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-3 text-[#caa193] font-play text-xs sm:text-sm tracking-[0.3em] uppercase">
              <span className="h-px w-10 bg-[#b98877]" />
              Casa Kraft Interiors
            </span>

            <h1 className="mt-5 text-3xl sm:text-5xl lg:text-5xl font-conthrax leading-tight">
              Interior Design Company in{" "}
              <span className="text-[#b98877]">Downtown Dubai</span>
            </h1>

            <p className="font-play mt-6 max-w-2xl text-gray-200 text-base leading-relaxed">
              Looking for an interior design company in Downtown to transform your
              apartment, penthouse or any commercial space? Casa Kraft Interiors
              provides its interior design services with proper space planning,
              modern designs and 3D models, custom joinery and furniture
              coordination.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact-us"
                className="bg-[#b98877] hover:bg-[#caa193] text-black font-conthrax px-7 py-3.5 rounded-md text-center"
              >
                Book a Free Consultation
              </Link>
              <a
                href="https://wa.me/971586023677"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#b98877] text-[#caa193] hover:bg-[#b98877] hover:text-black font-conthrax px-7 py-3.5 rounded-md text-center"
              >
                WhatsApp Our Team
              </a>
            </div>

            {/* Highlights */}
            <div className="mt-10 grid grid-cols-3 max-w-xl gap-3 sm:gap-6">
              {highlights.map((h) => (
                <div key={h.label} className="border-l-2 border-[#b98877] pl-3 sm:pl-4">
                  <p className="text-[10px] sm:text-xs uppercase tracking-widest text-gray-400 font-play">
                    {h.label}
                  </p>
                  <p className="text-sm sm:text-lg font-conthrax text-white">{h.value}</p>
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