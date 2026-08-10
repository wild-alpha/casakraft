import Image from "next/image";
import Link from "next/link";

const areas = [
  {
    id: 1,
    name: "Downtown Dubai",
    href: "/interior-design-downtown-dubai",
    src: "/images/downtown.jpg",
    description: "For penthouses, apartments, and other residences in Downtown Dubai, Casa Kraft works with premium materials, smart space planning, and designs layouts that maximize the client’s comfort.",},
  {
    id: 2,
    name: "Palm Jumeirah",
    href: "/interior-design-palm-jumeirah",
    src: "/images/palm-jumeirah.jpg",
    description: "We provide luxury villa and apartment interior design services on Palm Jumeirah by creating elegant waterfront and beachfront spaces with the best indoor-outdoor living experiences. Our team focuses on natural light and bespoke finishes too.",
  },
  {
    id: 3,
    name: "Dubai Marina",
    href: "/interior-design-dubai-marina",
    src: "/images/dubai-marina.jpg",
    description: "For Dubai Marina penthouse and apartment interior design, we deliver contemporary living spaces that align perfectly with modern architecture, waterfront views, and unique floor plans.",
  },
  {
    id: 4,
    name: "Bluewaters Island",
    href: "/interior-design-bluewaters-dubai",
    src: "/images/bluewaters-dubai.jpg",
    description: "In our interior design services for apartments and other residences in Bluewaters Island, we combine the aesthetics and layouts in such a way as to create stunning waterfront views.",
  },
  {
    id: 5,
    name: "Atlantis The Royal",
    href: "/interior-design-company-royal-atlantis",
    src: "/images/atlantiss.jpg",
    description: "We create bespoke interiors for the residences at Atlantis The Royal that match the iconic architecture, premium materials, and waterfront setting of the property.",
  },
  {
    id: 6,
    name: "Business Bay",
    href: "/interior-design-company-business-bay",
    src: "/images/business-bay.jpg",
    description: "In Business Bay, our residential and commercial interior design services are both available. We work with apartments, offices, retail spaces, and mixed-use developments designed for both style and practicality.",
  },
];

const Areas = () => {
  return (
    <section
      id="areas"
      className="w-full bg-[#232323] px-4 py-10 text-white sm:px-8 lg:px-10 lg:py-8"
    >
      {/* SECTION HEADER */}
      <div className="mx-auto max-w-[1150px] text-center">
        <h2 className="font-play text-[28px] font-semibold leading-tight tracking-[0.01em] text-[#fffaf7] drop-shadow-[0_1px_1px_rgba(202,161,147,0.65)] sm:text-[34px] lg:text-[38px]">
          Areas We Serve in Dubai - UAE
        </h2>

        <p className="mx-auto mt-7 max-w-[1000px] font-play text-[13px] font-normal leading-[1.55] text-white/95 sm:text-[15px] lg:text-[16px]">
          Casa Kraft provides residential and commercial interior design services in communities across Dubai — our primary market — and we also take on projects in other Emirates. Our team customizes every project according to location, style and requirements.
        </p>
      </div>

     {/* AREAS GRID */}
<div className="mx-auto mt-7 grid w-full max-w-[1320px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
  {areas.map((item) => (
    <Link
      key={item.id}
      href={item.href}
      aria-label={`View interior design projects in ${item.name}`}
      className="group relative block aspect-[1.4/1] overflow-hidden bg-black"
    >
      {/* IMAGE */}
      <Image
        src={item.src}
        alt={`Interior design services in ${item.name}`}
        fill
        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 25vw"
        className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
      />

      {/* DARK OVERLAYS */}
     {/* DARK OVERLAYS */}
<div className="absolute inset-0 bg-black/15 transition-all duration-500 group-hover:bg-black/5" />

<div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.75)_0%,rgba(0,0,0,0.6)_30%,rgba(0,0,0,0.35)_60%,rgba(0,0,0,0.1)_80%,transparent_100%)] z-[1]" />
{/* CONTENT */}
<div className="absolute bottom-4 left-4 right-4 z-[2]">
  <h3 className="font-play text-[18px] font-semibold uppercase leading-tight text-white">
    {item.name}
  </h3>

  <p className="mt-2 text-[13px] leading-6 text-white/90 line-clamp-4">
    {item.description}
  </p>

  <div className="mt-3 h-[3px] w-[55%] bg-gradient-to-r from-[#4e2825] to-[#743e38] transition-all duration-500 group-hover:w-[72%]" />
</div>
    </Link>
  ))}
</div>
    </section>
  );
};

export default Areas;