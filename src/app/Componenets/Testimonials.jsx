"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

// =========================
// STAR ICON
// =========================
const Star = ({ filled }) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
    className={`h-4 w-4 ${
      filled ? "text-[#743e38]" : "text-white/20"
    }`}
  >
    <path
      d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27z"
      fill="currentColor"
    />
  </svg>
);

// =========================
// STAR RATING
// =========================
function Stars({ rating }) {
  return (
    <div
      role="img"
      aria-label={`${rating} out of 5 stars`}
      className="flex items-center gap-1"
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          filled={index < rating}
        />
      ))}
    </div>
  );
}

// =========================
// AVATAR
// =========================
function Avatar({ name }) {
  return (
    <div
      aria-hidden="true"
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#232323] font-play text-sm font-semibold uppercase text-[#743e38]"
    >
      {name?.charAt(0)}
    </div>
  );
}

// =========================
// REVIEW DATA
// Replace these with exact genuine
// Google review text where available.
// =========================
const REVIEWS = [
  {
    name: "Sohshu",
    subtitle: "Google Review",
    time: "5 weeks ago",
    rating: 5,
    text:
      "Casa Kraft showroom experience was amazing. Elegant interiors and premium designs everywhere.",
  },
  {
    name: "Shumaiza",
    subtitle: "Dubai Client",
    time: "5 days ago",
    rating: 5,
    text:
      "Professional team, smooth process and beautiful results. Highly recommended.",
  },
  {
    name: "Moiz Ansari",
    subtitle: "Villa Owner",
    time: "4 days ago",
    rating: 5,
    text:
      "Great renovation work in Emirates Hills. Everything was handled professionally.",
  },
  {
    name: "Tehreem",
    subtitle: "Apartment Client",
    time: "3 days ago",
    rating: 5,
    text:
      "Very well managed project in Business Bay. Clean execution and good communication.",
  },
];

// =========================
// REVIEW CARD
// =========================
function ReviewCard({ review }) {
  return (
    <article className="flex h-full min-h-[260px] flex-col justify-between border border-white/10 bg-[#111] p-6">
      <div>
        {/* CLIENT DETAILS */}
        <div className="mb-5 flex items-center gap-3">
          <Avatar name={review.name} />

          <div>
            {/* Reviewer name is intentionally NOT a heading */}
            <p className="font-play text-[15px] font-semibold text-white">
              {review.name}
            </p>

            <p className="mt-0.5 font-play text-[11px] text-white/45">
              {review.subtitle}
            </p>
          </div>
        </div>

        {/* RATING AND DATE */}
        <div className="mb-4 flex items-center justify-between gap-4">
          <Stars rating={review.rating} />

          <span className="font-play text-[11px] text-white/35">
            {review.time}
          </span>
        </div>

        {/* REVIEW TEXT */}
        <p className="line-clamp-4 font-play text-[13px] leading-6 text-white/70 sm:text-[14px]">
          {review.text}
        </p>
      </div>

      {/* CARD FOOTER */}
      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
        <span className="font-play text-[10px] uppercase tracking-[0.08em] text-white/35">
          Google Review
        </span>

        <span className="font-play text-[11px] font-medium text-[#743e38]">
          Google
        </span>
      </div>
    </article>
  );
}

// =========================
// MAIN COMPONENT
// =========================
export default function TestimonialsWidget() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0a0a0a] py-14 md:py-16 lg:py-20">
      {/* BACKGROUND */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[url('/images/bg-self.webp')] bg-cover bg-center bg-no-repeat opacity-20"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/65"
      />

      <div className="relative z-10">
        {/* =========================
            SECTION HEADER
        ========================== */}
        <div className="mx-auto max-w-[760px] px-5 text-center sm:px-8">
          <p className="font-play text-[11px] font-medium uppercase tracking-[0.35em] text-[#743e38]">
            Testimonials
          </p>

          <h2 className="mt-3 font-play text-[28px] font-semibold leading-[1.2] tracking-[0.01em] text-white sm:text-[34px] lg:text-[38px]">
            What Our Clients Say
          </h2>

          <div
            aria-hidden="true"
            className="mx-auto mt-4 h-[2px] w-20 bg-[#743e38]"
          />

          <p className="mx-auto mt-5 max-w-[680px] font-play text-[14px] leading-6 text-white/70 sm:text-[15px]">
            Read genuine feedback from clients who trusted Casa Kraft Interiors
            with their homes, offices and renovation projects across Dubai.
          </p>
        </div>

        {/* =========================
            REVIEWS SLIDER
        ========================== */}
        <div className="mx-auto mt-10 w-full max-w-[1300px] px-5 sm:px-8 lg:px-12">
          <Swiper
            modules={[Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            pagination={{
              clickable: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
              1100: {
                slidesPerView: 3,
              },
            }}
            className="casa-testimonials-swiper pb-12"
          >
            {REVIEWS.map((review) => (
              <SwiperSlide
                key={`${review.name}-${review.time}`}
                className="h-auto"
              >
                <ReviewCard review={review} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* =========================
          SWIPER PAGINATION
      ========================== */}
      <style jsx global>{`
        .casa-testimonials-swiper .swiper-wrapper {
          align-items: stretch;
        }

        .casa-testimonials-swiper .swiper-slide {
          height: auto;
        }

        .casa-testimonials-swiper .swiper-pagination {
          bottom: 0 !important;
        }

        .casa-testimonials-swiper .swiper-pagination-bullet {
          width: 7px;
          height: 7px;
          background: rgba(255, 255, 255, 0.3);
          opacity: 1;
        }

        .casa-testimonials-swiper
          .swiper-pagination-bullet-active {
          width: 24px;
          border-radius: 999px;
          background: #743e38;
        }
      `}</style>
    </section>
  );
}