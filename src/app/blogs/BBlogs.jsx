"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import dayjs from "dayjs";

// ---- DATA (kept from your current version; slugs normalized) ----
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
    image: "/images/luxury Dubai apartment under renovation.png",
    date: "2025-06-01",
    tag: "Blog",
  },
  {
    id: 2,
    slug: "villa-renovation-cost-in-dubai",
    title: "Villa Renovation Cost in Dubai 2026",
    image: "/images/Luxury master bedroom suite in Dubai villa.png",
    date: "2026-05-15 ",
    tag: "Blog",
  }, 
  {
    id: 3,
    slug: "transform-your-dream-home-expert-villa-renovation-services-in-dubai",
    title: "Villa Renovation Services in Dubai",
    image: "/images/home expert villa renovation services in dubai.png",
    date: "2026-04-30 ",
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
    slug: "revitalize-your-space-expert-home-and-villa-painting-services-in-dubai",
    title: "Villa Painting Services in Dubai",
    image: "/images/Villa Painting Services in Dubai.png",
    date: "2026-04-10",
    tag: "Blog",
  },
  {
    id: 6,
    slug: "kitchen-interior-design-in-dubai",
    title: "Kitchen Interior Design in Dubai",
    image: "/images/technology-in-modern-kitchens-in-dubai.png",
    date: "2026-04-1",
    tag: "Blog",
  },
  {
    id: 7,
    slug: "bedroom-interior-design-trends",
    title: "Bedroom Interior Design Trends In Dubai",
    image: "/images/The Future of Bedroom Interior Design in Dubai.png",
    date: "2026-03-17",
    tag: "Blog",
  },

   {
    id: 8,
    slug: "villa-renovation-company-dubai",
    title: "Villa Renovation Company Dubai",
    image: "/images/technology-integration-in-modern-villa-renovation-dubai.png",
    date: "2026-02-17",
    tag: "Blog",
  },

  {
    id: 9,
    slug: "modern-apartment-interior-design",
    title: "Modern Apartment Interior Design Dubai",
    image: "/images/modern-apartment-interior-dubai.png",
    date: "2026-01-24",
    tag: "Blog",
  },

  
];

// Helper to split title onto two lines (optional)
const splitTitle = (title) => {
  const words = title.split(" ");
  if (words.length <= 3) return title; // keep short titles on one line
  return (
    <>
      {words.slice(0, 3).join(" ")} <br />
      {words.slice(3).join(" ")}
    </>
  );
};

// Safe slug (removes any accidental leading slash)
const safeSlug = (s) => s.replace(/^\/+/, "");

export default function BlogsSection() {
  return (
    <section className="py-16 bg-black">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Title */}
        <h1 className="text-center text-[#a86b61] font-conthrax tracking-widest text-lg sm:text-xl mb-12">
          OUR BLOGS
        </h1>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {blogs.map((post) => (
            <Link
              href={`/${safeSlug(post.slug)}`}
              key={post.id}
              className="group"
            >
              <div className="bg-white shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col h-full">
                {/* Blog Image */}
                <div className="relative w-full h-56">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 33vw"
                    priority={post.id === 1}
                  />
                </div>

                {/* Blog Info */}
                <div className="p-6 flex flex-col flex-grow">
                
                  
                  {/* Title */}
                  <h3 className="text-[#a86b61] font-semibold text-lg mb-3 leading-snug group-hover:underline">
                    {splitTitle(post.title)}
                  </h3>

                  {/* Date */}
                  <p className="text-gray-600 text-sm mt-auto">
                    Published on {dayjs(post.date).format("MMMM D, YYYY")}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

      
        
      </div>
    </section>
  );
}
