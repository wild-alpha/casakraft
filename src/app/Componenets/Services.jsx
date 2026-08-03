import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "Villa Interior Design",
    image:
      "/images/fully renovated luxury Dubai villa interior.png",
    href: "/villa-interior-design-dubai",
    description:
      "Bespoke villa interiors in Dubai designed around refined living, functionality and timeless architectural character.",
  },
  {
    title: "Apartment Interior Design",
    image:
      "/images/apartment living room Atlantis The Royal Residences Dubai.png",
    href: "/apartment-interior-design-dubai",
    description:
      "Elegant apartment interiors that maximise space, comfort and visual balance while reflecting your personal lifestyle.",
  },
  {
    title: "Office Interior Design",
    image: "/images/CEO-office-interior-renovations.png",
    href: "/office-interior-design-dubai",
    description:
      "Professional office interiors created to improve productivity, strengthen brand identity and support modern work culture.",
  },
  {
    title: "Retail Interior Design",
    image: "/images/Retail interior design DUbai.png",
    href: "/retail-interior-design-dubai",
    description:
      "Distinctive retail environments that attract customers, enhance product presentation and create memorable brand experiences.",
  },
  {
    title: "Custom Furniture & Joinery",
    image:
      "/images/custom-furniture-and-joinery-dubai.png",
    href: "/custom-furniture-joinery-dubai",
    description:
      "Tailor-made furniture and joinery crafted with premium materials, precise detailing and seamless integration.",
  },
  {
    title: "Penthouse Interior Design",
    image:
      "/images/penthouse living room Atlantis The Royal Dubai.png",
    href: "/penthouse-interior-design-dubai",
    description:
      "Luxury penthouse interiors combining panoramic views, refined materials and sophisticated contemporary design.",
  },
  {
    title: "Restaurant Interior Design",
    image: "/images/restaurant interior design.png",
    href: "/restaurant-interior-design-dubai",
    description:
      "Atmospheric restaurant interiors designed to elevate the dining experience and express a distinctive hospitality concept.",
  },
  {
    title: "Cafe Interior Design",
    image: "/images/cafe interior in downtown dubai.png",
    href: "/cafe-interior-design-dubai",
    description:
      "Expert café interior design in Dubai, blending visual identity, guest comfort and practical operational planning.",
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-black py-12 sm:py-14 lg:py-10"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0, 0, 0, 0.28), rgba(0, 0, 0, 0.28)), url('/images/bg-self.webp')",
        backgroundPosition: "top center",
        backgroundRepeat: "repeat",
        backgroundSize: "500px auto",
      }}
    >
      {/* SECTION HEADER */}
      <div className="relative z-10 mx-auto w-full max-w-[1150px] px-5 text-center sm:px-8">
        <h2 className="font-play text-[26px] font-semibold leading-tight tracking-[0.01em] text-white drop-shadow-[0_1px_1px_rgba(202,161,147,0.65)] sm:text-[31px] lg:text-[34px]">
          Interior Design Services We Offer
        </h2>

        <p className="mx-auto mt-7 max-w-[940px] font-play text-[13px] font-normal leading-[1.55] text-white/95 sm:text-[15px] lg:text-[16px]">
          Creating sophisticated residential and commercial
          interiors through thoughtful design, premium
          craftsmanship and complete fit-out solutions. Creating
          sophisticated residential and commercial interiors
          through thoughtful design, premium craftsmanship and
          complete fit-out solutions.
        </p>
      </div>

      {/* SERVICES GRID */}
      <div className="relative z-10 mx-auto mt-12 grid w-full max-w-[1150px] grid-cols-1 gap-x-7 gap-y-10 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <article
            key={service.href}
            className="min-w-0"
          >
            {/* CARD TITLE */}
            <h3 className="font-play text-[14px] font-medium uppercase leading-[1.25] text-white sm:text-[15px]">
              {service.title}
            </h3>

            {/* CASA KRAFT GRADIENT LINE */}
            <div className="mt-2 h-[2px] w-[78%] bg-gradient-to-r from-[#4e2825] to-[#743e38]" />

            {/* CARD IMAGE */}
            <Link
              href={service.href}
              aria-label={`View ${service.title}`}
              className="group relative mt-3 block aspect-[1.48/1] overflow-hidden bg-black"
            >
              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />

              <div className="pointer-events-none absolute inset-0 bg-black/5 transition-colors duration-500 group-hover:bg-transparent" />
            </Link>

            {/* DESCRIPTION */}
            <p className="mt-3 font-play text-[11px] font-normal leading-[1.6] text-white/95 sm:text-[12px]">
              {service.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Services;