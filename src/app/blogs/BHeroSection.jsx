"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import Link from "next/link";
import Image from "next/image";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime); 

const blogs = [
   {
    id: 10,
    slug: "villa-interior-design-cost-palm-jumeirah",
    title: "How Much Does Villa Interior Design Cost in Palm Jumeirah? ",
    image: "/images/palm-jumeirah-aerial-villa-view.webp",
    date: "2026-08-13",
    tag: "Blog",
  },
  
  {
    id: 1,
    slug: "apartment-renovation-cost-dubai",
    title: "Apartment Renovation Cost in Dubai",
    image: "/images/Luxury renovated apartment in Dubai Marina.png",
    date: "2026-06-01",
    tag: "Blog",
  }, 
  {
    id: 2,
    slug: "villa-renovation-cost-in-dubai",
    title: "Villa Renovation Cost in Dubai 2026",
    image: "/images/Luxury master bedroom suite in Dubai villa.png",
    date: "2026-05-15",
    tag: "Blog",
  }, 
  {
    id: 3,
    slug: "transform-your-dream-home-expert-villa-renovation-services-in-dubai",
    title: "Villa Renovation Services in Dubai",
    image: "/images/home expert villa renovation services in dubai.png",
    date: "2026-04-30",
    tag: "Blog",
  },
 {
    id: 4,
    slug: "your-ultimate-guide-to-villa-and-home-renovation-in-dubai",
    title: "Your Ultimate Guide to Villa and Home Renovation in Dubai",
    image: "/images/Villa and Home Renovation in Dubai.png",
    date: "2026-04-22",
    tag: "Blog",
  },
 {
    id: 5,
    slug: "kitchen-interior-design-in-dubai",
    title: "Kitchen Interior Design in Dubai",
    image: "/images/technology-in-modern-kitchens-in-dubai.png",
    date: "2026-04-01",
    tag: "Blog",
  },
  {
    id: 6,
    slug: "bedroom-interior-design-trends",
    title: "Bedroom Interior Design Trends in Dubai",
    image: "/images/Lighting and Atmosphere in bedroom interior dubai.png",
    date: "2026-03-17",
    tag: "Blog",
  },
  {
    id: 7,
    slug: "villa-renovation-company-dubai",
    title: " Villa Renovation Company In Dubai",
    image: "/images/villa-renovation-company-in-dubai.png",
    date: "2026-02-17",
    tag: "Blog",
  },
  {
    id: 8,
    slug: "modern-apartment-interior-design",
    title: "Modern Apartment Interior Design",
    image: "/images/modern-family-apartment-interior-design.png",
    date: "2026-01-24",
    tag: "Blog",

  },
  {
    id: 9,
    slug: "revitalize-your-space-expert-home-and-villa-painting-services-in-dubai",
    title: "Villa Painting Services in Dubai",
    image: "/images/Villa Painting Services in Dubai.png",
    date: "2025-09-23",
    tag: "Blog",
  },
 
  
  
  
 
 
];

export default function BHeroSection() {
  return (
    <div className="w-full px-0">
      <Swiper
        modules={[Autoplay]}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        centeredSlides={true}
        spaceBetween={0}
        breakpoints={{
          0: { slidesPerView: 1 },
          640: { slidesPerView: 1.2 },
          1024: { slidesPerView: 2.5 },
        }}
        className="w-full"
      >
        {blogs.map((blog) => (
          <SwiperSlide key={blog.id} className="pb-0">
            <Link
              href={`/${blog.slug}`} // ✅ FIXED HERE — removed `/blogs/`
              className="block h-[60vh] relative overflow-hidden shadow-lg transition-transform duration-300 hover:scale-[1.05] bg-black"
              aria-label={`Read blog: ${blog.title}`}
            >
              <Image
                src={blog.image}
                alt={blog.title}
                fill
                priority
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/10 flex flex-col justify-end p-5 sm:p-6 md:p-10 text-white">
                <span className="bg-gradient-to-br from-[#4eb5a9] to-[#a0624d] text-xs px-3 py-1 rounded uppercase font-semibold w-fit">
                  {blog.tag}
                </span>
                <h2 className="text-lg sm:text-xl md:text-3xl lg:text-2xl font-conthrax mt-2 sm:mt-3">
                  {blog.title}
                </h2>
                <p className="text-xs sm:text-sm mt-1 text-[#a0624d]">
                  {dayjs(blog.date).fromNow()}
                </p>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
