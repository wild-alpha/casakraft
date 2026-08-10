import React from "react";
import Image from "next/image";
import Link from "next/link";

// =========================
// BLOG DATA
// =========================
const blogPosts = [
  {
    title: "Apartment Renovation Cost in Dubai",
    date: "2026-06-01",
    displayDate: "01 June, 2026",
    image: "/images/apartment-renovation-dubai-in-progress.webp",
    alt: "Luxury apartment renovation in progress in Dubai",
    link: "/apartment-renovation-cost-dubai",
  },
  {
    title: "Villa Renovation Cost in Dubai 2026",
    date: "2026-05-15",
    displayDate: "15 May, 2026",
    image: "/images/villa-renovation-cost-dubai.webp",
    alt: "Villa renovation project in Dubai",
    link: "/villa-renovation-cost-in-dubai",
  },
  {
    title: "Villa Renovation Services in Dubai",
    date: "2026-04-30",
    displayDate: "30 April, 2026",
    image: "/images/villa-renovation-services-dubai.webp",
    alt: "Professional villa renovation services project in Dubai",
    // Was "/villa-renovation" — that's the core service page, not an article.
    // Confirmed the real matching post live at this URL (note the trailing
    // slash — it's the actual published path, likely a separate blog system
    // from the rest of the site's short Next.js-style slugs).
    link: "/transform-your-dream-home-expert-villa-renovation-services-in-dubai/",
  },
];

// =========================
// BLOGS COMPONENT
// =========================
const Blogs = () => {
  return (
    <section className="overflow-hidden bg-black py-10 md:py-14">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* =========================
            HEADING
        ========================== */}
        <div className="mb-8 md:mb-10">
          <h2 className="text-3xl font-semibold text-white md:text-4xl">
            Latest News &amp; Updates
          </h2>
        </div>

        {/* =========================
            BLOG GRID
        ========================== */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <article
              key={post.link}
              className="group h-full overflow-hidden border border-white/10 bg-[#111111] hover:border-[#743e38]"
            >
              <Link
                href={post.link}
                className="block h-full"
                aria-label={`Read ${post.title}`}
              >
                {/* IMAGE */}
                <div className="relative h-[220px] w-full overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-5">
                  <time
                    dateTime={post.date}
                    className="mb-3 block text-[14px] text-white/50"
                  >
                    {post.displayDate}
                  </time>

                  <h3 className="text-[22px] font-semibold leading-[1.3] text-white group-hover:text-[#743e38]">
                    {post.title}
                  </h3>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blogs;