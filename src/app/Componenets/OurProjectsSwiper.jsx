"use client";

import Image from "next/image";
import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const projects = [
  {
    id: 1,
    src: "/images/acacia-2.png",
    location: "Business Bay",
    title: "3 Bedroom Design",
    category: "Residential",
    link: "/acacia-3-bedroom-apartment",
  },
  {
    id: 2,
    src: "/images/bluewaters-3.png",
    location: "Bluewaters Island",
    title: "Luxury Apartment",
    category: "Residential",
    link: "/gallery",
  },
  {
    id: 3,
    src: "/images/boulevard-5.png",
    location: "Boulevard Point",
    title: "Penthouse",
    category: "Commercial",
    link: "/gallery",
  },
  {
    id: 4,
    src: "/images/bulgari-4.png",
    location: "Jumeirah",
    title: "2 Bedroom Apartment",
    category: "Residential",
    link: "/gallery",
  },
  {
    id: 5,
    src: "/images/citywalk-1.png",
    location: "City Walk",
    title: "3 Bedroom Apartment",
    category: "Residential",
    link: "/gallery",
  },
  {
    id: 6,
    src: "/images/damac-9.png",
    location: "Damac Hills",
    title: "5 Bedroom Villa",
    category: "Residential",
    link: "/gallery",
  },
  {
    id: 7,
    src: "/images/jbr-2.png",
    location: "JBR",
    title: "Luxury Apartment",
    category: "Residential",
    link: "/gallery",
  },
  {
    id: 8,
    src: "/images/marina-3.png",
    location: "Dubai Marina",
    title: "Modern Residence",
    category: "Residential",
    link: "/gallery",
  },
];

export default function OurProjectsSwiper() {
  return (
    <section className="w-full overflow-hidden bg-[#070806] py-10">
      {/* Header */}
      <div className="mx-auto mb-8 w-full max-w-[1800px] px-5 sm:px-8 lg:mb-10 lg:px-14 xl:px-16">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[760px]">
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#a88d52] sm:text-xs">
              Our Projects
            </p>

            <div className="mb-5 h-px w-14 bg-[#a88d52]" />

            <h2 className="text-[20px] font-medium leading-[1.18] tracking-[-0.02em] text-[#f2eee5] sm:text-xl lg:text-2xl xl:text-[31px]">
              Recently Completed{" "}
              <span className="text-[#a88d52]">Works</span>
            </h2>

            <p className="mt-5 max-w-[720px] text-base leading-6 text-[#d8d3c8] sm:text-[15px] sm:leading-6 lg:text-base xl:text-[14px]">
              A showcase of our latest interior design and fit-out projects
              across Dubai. Each space reflects our commitment to detail,
              quality and timeless design.
            </p>
          </div>

          <Link
            href="/gallery"
            className="inline-flex w-fit items-center border-b border-[#806d3f] pb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#a88d52] sm:text-xs"
          >
            View All Projects
          </Link>
        </div>
      </div>

      {/* Swiper */}
      <div className="mx-auto w-full max-w-[1800px] px-5 sm:px-8 lg:px-14 xl:px-16">
        <Swiper
          modules={[Autoplay]}
          loop
          grabCursor
          speed={900}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          spaceBetween={12}
          slidesPerView={1.08}
          breakpoints={{
            560: {
              slidesPerView: 2,
              spaceBetween: 12,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 12,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 12,
            },
            1440: {
              slidesPerView: 5,
              spaceBetween: 12,
            },
          }}
          className="casa-projects-swiper"
        >
          {projects.map((project) => (
            <SwiperSlide key={project.id}>
              <Link href={project.link} className="block">
                <article className="relative h-[440px] overflow-hidden rounded-[4px] border border-[#34352f] bg-[#11120f] sm:h-[500px] md:h-[400px] lg:h-[340px]">
                  <Image
                    src={project.src}
                    alt={`${project.location} ${project.title}`}
                    fill
                    sizes="(max-width: 560px) 92vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, (max-width: 1440px) 25vw, 20vw"
                    className="object-cover"
                  />

                  {/* Image overlays */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/15 to-black/5" />

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-black via-black/80 to-transparent" />

                  {/* Card content */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[#a88d52] sm:text-[11px]">
                      {project.category}
                    </p>

                    <h3 className="text-[17px] font-medium leading-[1.3] text-[#f2eee5] sm:text-[18px] lg:text-[17px] xl:text-[18px]">
                      <span className="block">{project.location}</span>
                      <span className="mt-1 block">{project.title}</span>
                    </h3>
                  </div>
                </article>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style jsx global>{`
        .casa-projects-swiper {
          width: 100%;
          overflow: hidden;
        }

        .casa-projects-swiper .swiper-slide {
          height: auto;
        }
      `}</style>
    </section>
  );
}