import Image from "next/image";
import Link from "next/link";

const areas = [
  {
    id: 1,
    name: "Downtown Dubai",
    href: "/interior-design-downtown-dubai",
    src: "/images/downtown.jpg",
  },
  {
    id: 2,
    name: "Palm Jumeirah",
    href: "/interior-design-palm-jumeirah",
    src: "/images/palm-jumeirah.jpg",
  },
  {
    id: 3,
    name: "Dubai Marina",
    href: "/interior-design-dubai-marina",
    src: "/images/dubai-marina.jpg",
  },
  {
    id: 4,
    name: "Emirates Hills",
    href: "/interior-design-emirates-hills",
    src: "/images/jbr-2.png",
  },
  {
    id: 5,
    name: "Atlantis The Royal",
    href: "/interior-design-company-royal-atlantis",
    src: "/images/atlantiss.jpg",
  },
  {
    id: 6,
    name: "Business Bay",
    href: "/interior-design-company-business-bay",
    src: "/images/business-bay.jpg",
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

        <p className="mx-auto mt-4 max-w-[1100px] font-play text-[14px] font-normal leading-[1.45] text-white/95 sm:text-[16px] lg:text-[18px]">
          Creating sophisticated residential and commercial interiors through
          thoughtful design, premium craftsmanship and complete fit-out
          solutions. Creating sophisticated residential and commercial
          interiors through thoughtful design, premium craftsmanship and
          complete fit-out solutions. Creating sophisticated residential and
          commercial interiors through thoughtful design, premium craftsmanship
          and complete fit-out solutions.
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
      <div className="pointer-events-none absolute inset-0 bg-black/20 transition-colors duration-500 group-hover:bg-black/10" />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

      {/* AREA NAME */}
      <div className="absolute bottom-3 left-4 right-4">
        <h3 className="font-play text-[15px] font-semibold uppercase leading-tight text-white">
          {item.name}
        </h3>

        <div className="mt-2 h-[3px] w-[55%] bg-gradient-to-r from-[#4e2825] to-[#743e38] transition-all duration-500 group-hover:w-[72%]" />
      </div>
    </Link>
  ))}
</div>
    </section>
  );
};

export default Areas;