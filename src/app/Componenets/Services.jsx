import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "Villa Interior Design",
    image:
      "/images/fully renovated luxury Dubai villa interior.png",
    href: "/villa-interior-design-dubai",
    description:
      "Full interior concepts for private villa majlis and family living layouts, kitchen and bedroom design, and furniture selection sized for villa-scale rooms rather than apartment-scale ones.",
  },
  {
    title: "Apartment Interior Design",
    image:
      "/images/apartment living room Atlantis The Royal Residences Dubai.png",
    href: "/apartment-interior-design-dubai",
    description:
      "Space planning and furnishing for apartments, focused on making a fixed floor plan work harder; storage, layout, and light are usually the starting point.",
  },
  {
    title: "Office Interior Design",
    image: "/images/CEO-office-interior-renovations.png",
    href: "/office-interior-design-dubai",
    description:
      "Office interior setups based on open floor plans, meeting rooms, and reception areas with the fit-out services. The cabling, power, and sound insulation are planned.",
  },
  {
    title: "Retail Interior Design",
    image: "/images/Retail interior design DUbai.png",
    href: "/retail-interior-design-dubai",
    description:
      "Retail interiors in Dubai are built according to the footfall and merchandising, not just how they look in pictures. Shelving, lighting, and layouts are planned.",
  },
  {
    title: "Custom Furniture & Joinery",
    image:
      "/images/custom-furniture-and-joinery-dubai.png",
    href: "/custom-furniture-joinery-dubai",
    description:
      "Joinery work is carried out in-house for wardrobes, kitchen cabinets, and bespoke furniture that is made to size in accordance with the measurements of the room.",
  },
  {
    title: "Penthouse Interior Design",
    image:
      "/images/penthouse living room Atlantis The Royal Dubai.png",
    href: "/penthouse-interior-design-dubai",
    description:
      "Panoramic-view penthouse interiors for clients who want a higher level of luxury. Casa Kraft provides luxury penthouse interiors while also handling the complete renovation",
  },
  {
    title: "Restaurant Interior Design",
    image: "/images/restaurant interior design.png",
    href: "/restaurant-interior-design-dubai",
    description:
      "For Restaurants, Casa Kraft covers all the spaces, including dining room, bar, and back-of-house flow, with material and lighting according to the F&B licensing and ventilation requirements.",
  },
  {
    title: "Cafe Interior Design",
    image: "/images/cafe interior in downtown dubai.png",
    href: "/cafe-interior-design-dubai",
    description:
      "Café interiors are sized for smaller footprints, seating layout, counter positioning, and finishes chosen for daily wear as much as first impressions. Counter workflow and queue positioning are planned.",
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
          Interior Design Services in Dubai
        </h2>

        <p className="mx-auto mt-7 max-w-[940px] font-play text-[13px] font-normal leading-[1.55] text-white/95 sm:text-[15px] lg:text-[16px]">
          Creating sophisticated residential and commercial
          interiors through thoughtful design, premium
          craftsmanship and complete fit-out solutions. Casa Kraft's interior design team covers concept development, space planning, 3D visualization, and full furnishing, matched to the property type and how the space is actually used.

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