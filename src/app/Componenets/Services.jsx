import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "Villa Interior Design",
    image:
      "/images/luxury-villa-interior-design-dubai.webp",
    alt: "Villa living room interior design by Casa Kraft, Dubai",
    href: "/villa-interior-design-dubai",
    description:
      "Full interior concepts for villa majlis and family living layouts, kitchen and bedroom design, and furniture for villa-scale.",
  },
    {
    title: "Apartment Interior Design",
    image:
      "/images/modern-apartment-interior-design-dubai.webp",
    alt: "Modern apartment interior design, Dubai",
    href: "/apartment-interior-design-dubai",
    description:
      "Space planning and furnishing for apartments, focused on making a fixed floor plan from the beginning.",
  },
   {
    title: "Restaurant Interior Design",
    image: "/images/luxury-restaurant-interior-design-dubai.webp",
    alt: "Restaurant interior design with dining and bar area, Dubai",
    href: "/restaurant-interior-design-dubai",
    description:
      "Restaurant interiors are designed to create the perfect atmosphere for diners, lighting, acoustics, and spatial flow are focused.",
  },
    {
    title: "Office Interior Design",
    image: "/images/modern-office-interior-design-dubai.webp",
    alt: "Office interior design with reception and workstations, Dubai",
    href: "/office-interior-design-dubai",
    description:
      "Open floor plans, meeting rooms and reception areas with the fit-out included. Cabling, power and acoustic separation.",
  },
    {
    title: "Retail Interior Design",
    image: "/images/luxury-retail-interior-design-dubai.webp",
    alt: "Retail store interior design with display shelving, Dubai",
    href: "/retail-interior-design-dubai",
    description:
      "Retail interiors in Dubai are built according to the footfall and merchandising, not just how they look in pictures.",
  },

   {
    title: "Villa Renovation",
    image:
      "/images/luxury-villa-renovation-emirates-hills-dubai.webp",
    alt: "Villa renovation in Emirates Hills, Dubai",
    href: "/villa-renovation",
    description:
      "	Structural and cosmetic villa work including layout changes, MEP replacement, joinery and finishes.",
  },

   {
    title: "Apartment Renovation",
    image:
      "/images/luxury-apartment-renovation-downtown-dubai.webp",
    alt: "Apartment renovation in Downtown Dubai",
    href: "/apartment-renovation",
    description:
      "	Full apartment renovation including kitchens, bathrooms, flooring, ceilings and MEP, with building management NOCs.",
  },

    {
    title: "Office Fit Out",
    image: "/images/modern-office-fit-out-dubai.webp",
    alt: "Office fit-out and renovation, Dubai",
    href: "/office-renovation-dubai",
    description:
      "Cat A and Cat B fit-out for Dubai commercial towers, including building-management NOC, DM fit-out permit.",
  },

  {
    title: "Custom Furniture & Joinery",
    image:
      "/images/custom-furniture-and-joinery-dubai.webp",
    alt: "Custom furniture and joinery workshop pieces, Dubai",
    href: "/custom-furniture-joinery-dubai",
    description:
      "Joinery produced in-house wardrobes, kitchen cabinets, wall panelling and TV units, made to the measurements.",
  },
  {
    title: "Kitchen Renovation",
    image:
      "/images/modern-kitchen-renovation-dubai.webp",
    alt: "Modern kitchen renovation with island, Dubai",
    href: "/kitchen-renovation",
    description:
      "Full kitchen design and replacement, including waterproofing, tiling, plumbing and cabinetry, with wet-area work.",
  },
    {
    title: "Bathroom Renovation",
    image:
      "/images/luxury-bathroom-renovation-dubai.webp",
    alt: "Bathroom renovation with vanity and walk-in shower, Dubai",
    href: "/bathroom-renovation",
    description:
      "Full bathroom renovation, from design to build including waterproofing, tiling, plumbing carried out to DM standards.",
  },
  {
    title: "Landscape & Swimming Pools",
    image: "/images/luxury-landscaping-swimming-pools-dubai.webp",
    alt: "Landscaping and swimming pool design, Dubai",
    href: "/landscape-dubai",
    description:
      "Gardens, pergolas, outdoor kitchens and pools, designed alongside the interior. Above-parapet and external structures.",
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
        <h2 className=" text-[26px] font-semibold leading-tight tracking-[0.01em] text-white drop-shadow-[0_1px_1px_rgba(202,161,147,0.65)] sm:text-[31px] lg:text-[40px]">
          Interior Design Services in Dubai
        </h2>

        <p className="mx-auto mt-7 max-w-[940px] font-play text-[13px] font-normal leading-[1.55] text-white/95 sm:text-[15px] lg:text-[16px]">
          Interior design service delivered by in-house teams rather than subcontracted out. Every project includes 3D visualisation, a written estimate, and a single timeline covering the design and the build together.

        </p>
      </div>

      {/* SERVICES GRID */}
      <div className="relative z-10 mx-auto mt-12 grid w-full max-w-[1150px] grid-cols-1 gap-x-7 gap-y-10 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <article
            key={service.href}
            className="min-w-0"
          >
            {/* CARD TITLE */}
            <h3 className="font-play text-[14px] font-medium uppercase leading-[1.25] text-white sm:text-[15px]">
              {service.title}
            </h3>
            

            {/* CARD IMAGE */}
            <Link
              href={service.href}
              aria-label={`View ${service.title}`}
              className="group relative mt-3 block aspect-[1.48/1] overflow-hidden bg-black"
            >
              <Image
                src={service.image}
                alt={service.alt}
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