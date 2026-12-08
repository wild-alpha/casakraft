
import Image from "next/image";

const PHeroSection = () => {
  return (
    <div className="w-full overflow-hidden bg-black text-white">

      <section className="relative h-[80vh] min-h-[600px] flex items-center overflow-hidden">

        {/* Background Image */}
        <Image
          src="/images/acacia-7.png"
          alt="Interior design by Casa Kraft Interiors in Dubai"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-70"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/70" />

        {/* Content */}
        <div className="relative z-20 w-full">

          <div className="max-w-xl ml-[8%] lg:ml-[10%] px-6">

            <span className="uppercase tracking-[5px] text-xs text-[#743e38]">
              Casa Kraft Interiors
            </span>

            <h1 className="mt-6 text-3xl md:text-3xl font-semibold leading-tight">
              Interior Design Dubai – Areas We Serve & Services We Provide
            </h1>

            <p className="mt-6 text-gray-300 text-sm md:text-base leading-7">
              Casa Kraft Interior Design & Renovation is an experienced
              interior design company in Dubai, delivering residential
              and commercial interiors across Palm Jumeirah, Downtown Dubai,
              Business Bay, Dubai Marina and Jumeirah.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex gap-4 flex-wrap">

              <a
                href="/contact-us"
                className="bg-[#743e38] hover:bg-[#4e2825] transition-colors duration-300 px-6 py-3 text-sm text-white"
              >
                Free Consultation
              </a>

              <a
                href="/gallery"
                className="border border-white hover:bg-white hover:text-black transition-colors duration-300 px-6 py-3 text-sm text-white"
              >
                View Projects
              </a>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
};

export default PHeroSection;
