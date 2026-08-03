"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const logos = [
  {
    src: "/images/dm.png",
    alt: "Dubai Municipality",
  },
  {
    src: "/images/dcd.png",
    alt: "Dubai Civil Defence",
  },
  {
    src: "/images/nakheel.png",
    alt: "Nakheel",
  },
  {
    src: "/images/emaar.png",
    alt: "Emaar",
  },
  {
    src: "/images/dm.png",
    alt: "Dubai Municipality",
  },
  {
    src: "/images/dcd.png",
    alt: "Dubai Civil Defence",
  },
  {
    src: "/images/nakheel.png",
    alt: "Nakheel",
  },
  {
    src: "/images/emaar.png",
    alt: "Emaar",
  },
];

const OurAuthorities = () => {
  return (
    <section className="overflow-hidden bg-white px-5 py-10 sm:px-8 lg:py-12">
      {/* TITLE */}
      <h2 className="text-center font-play text-[28px] font-semibold leading-tight text-[#171717] sm:text-[34px] lg:text-[38px]">
        Our Authorities
      </h2>

      {/* LOGOS SLIDER */}
      <div className="relative mx-auto mt-9 w-full max-w-[1400px]">
        <Swiper
          modules={[Autoplay, Navigation]}
          loop
          navigation
          speed={800}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          spaceBetween={35}
          slidesPerView={2}
          breakpoints={{
            480: {
              slidesPerView: 2,
              spaceBetween: 25,
            },
            640: {
              slidesPerView: 3,
              spaceBetween: 30,
            },
            768: {
              slidesPerView: 4,
              spaceBetween: 35,
            },
            1024: {
              slidesPerView: 5,
              spaceBetween: 45,
            },
          }}
          className="our-authorities-swiper"
        >
          {logos.map((logo, index) => (
            <SwiperSlide key={`${logo.src}-${index}`}>
              <div className="flex h-[130px] w-full items-center justify-center">
                <div className="relative h-[90px] w-full max-w-[190px]">
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    fill
                    sizes="190px"
                    className="object-contain"
                  />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style jsx global>{`
        .our-authorities-swiper {
          padding: 0 55px;
        }

        .our-authorities-swiper .swiper-slide {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .our-authorities-swiper .swiper-button-prev,
        .our-authorities-swiper .swiper-button-next {
          width: 38px;
          height: 38px;
          color: #743e38;
          background: transparent;
        }

        .our-authorities-swiper .swiper-button-prev::after,
        .our-authorities-swiper .swiper-button-next::after {
          font-size: 27px;
          font-weight: 400;
        }

        .our-authorities-swiper .swiper-button-prev {
          left: 0;
        }

        .our-authorities-swiper .swiper-button-next {
          right: 0;
        }

        @media (max-width: 639px) {
          .our-authorities-swiper {
            padding: 0 38px;
          }

          .our-authorities-swiper .swiper-button-prev::after,
          .our-authorities-swiper .swiper-button-next::after {
            font-size: 20px;
          }
        }
      `}</style>
    </section>
  );
};

export default OurAuthorities;