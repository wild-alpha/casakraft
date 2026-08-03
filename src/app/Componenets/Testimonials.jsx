"use client";

import React, { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "swiper/css";
import "swiper/css/pagination";

gsap.registerPlugin(ScrollTrigger);

/* ---------- ICONS ---------- */

const Star = ({ filled }) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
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

function Stars({ rating }) {
  return (
    <div
      className="flex items-center gap-1"
      aria-label={`${rating} out of 5 stars`}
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

function Avatar({ name }) {
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#743e38] font-play text-sm font-semibold uppercase text-white">
      {name?.charAt(0)}
    </div>
  );
}

/* ---------- DATA ---------- */

const REVIEWS = [
  {
    name: "Sohshu",
    subtitle: "Google Review",
    time: "5 weeks ago",
    rating: 5,
    text: "Casa Kraft showroom experience was amazing. Elegant interiors and premium designs everywhere.",
  },
  {
    name: "Shumaiza",
    subtitle: "Dubai Client",
    time: "5 days ago",
    rating: 5,
    text: "Professional team, smooth process and beautiful results. Highly recommended.",
  },
  {
    name: "Moiz Ansari",
    subtitle: "Villa Owner",
    time: "4 days ago",
    rating: 5,
    text: "Great renovation work in Emirates Hills. Everything was handled professionally.",
  },
  {
    name: "Tehreem",
    subtitle: "Apartment Client",
    time: "3 days ago",
    rating: 5,
    text: "Very well managed project in Business Bay. Clean execution and good communication.",
  },
];

/* ---------- REVIEW CARD ---------- */

function ReviewCard({ review }) {
  return (
    <article className="flex h-[230px] flex-col justify-between border border-white/10 bg-[#232323] p-5 transition-colors duration-300 hover:border-[#743e38] sm:p-6">
      <div>
        {/* CLIENT DETAILS */}
        <div className="mb-4 flex items-center gap-3">
          <Avatar name={review.name} />

          <div>
            <h3 className="font-play text-[15px] font-semibold text-white">
              {review.name}
            </h3>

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
      <div className="flex items-center justify-between border-t border-white/10 pt-4">
        <span className="font-play text-[10px] uppercase tracking-[0.08em] text-white/35">
          Verified Review
        </span>

        <span className="font-play text-[11px] font-medium text-[#743e38]">
          Google
        </span>
      </div>
    </article>
  );
}

/* ---------- MAIN COMPONENT ---------- */

export default function TestimonialsWidget() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.from(".review-anim", {
        opacity: 0,
        y: 30,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-[#171717] py-12 text-white sm:py-14 lg:py-16"
    >
      {/* SECTION HEADER */}
      <div className="mx-auto max-w-[950px] px-5 text-center sm:px-8">
        <p className="font-play text-[11px] font-medium uppercase tracking-[0.22em] text-[#743e38] sm:text-xs">
          Testimonials
        </p>

        <h2 className="mt-3 font-play text-[28px] font-semibold leading-[1.2] tracking-[0.01em] text-white sm:text-[34px] lg:text-[38px]">
          What Our Clients Say
        </h2>

        <div className="mx-auto mt-4 h-[2px] w-20 bg-[#743e38]" />

        <p className="mx-auto mt-5 max-w-[680px] font-play text-[14px] leading-6 text-white/70 sm:text-[15px]">
          Read genuine feedback from clients who trusted Casa Kraft Interiors
          with their homes, offices and renovation projects across Dubai.
        </p>
      </div>

      {/* REVIEWS SLIDER */}
      <div className="mx-auto mt-10 w-full max-w-[1300px] px-5 sm:px-8 lg:px-12">
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={20}
          slidesPerView={1}
          loop
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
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
            <SwiperSlide key={`${review.name}-${review.time}`}>
              <div className="review-anim">
                <ReviewCard review={review} />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* SWIPER PAGINATION BRANDING */}
      <style jsx global>{`
        .casa-testimonials-swiper .swiper-pagination {
          bottom: 0 !important;
        }

        .casa-testimonials-swiper .swiper-pagination-bullet {
          width: 7px;
          height: 7px;
          background: rgba(255, 255, 255, 0.3);
          opacity: 1;
          transition:
            width 300ms ease,
            background-color 300ms ease;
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