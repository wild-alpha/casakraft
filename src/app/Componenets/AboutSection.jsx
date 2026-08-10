import Image from "next/image";
import Link from "next/link";

export default function AboutUs() {
  return (
    <section
      style={{
        backgroundColor: "#f3efe7",
        backgroundImage: "none",
      }}
      className="
        relative
        overflow-hidden
        bg-[#f3efe7]
        bg-none
        py-12
        sm:py-4
        lg:py-8
        xl:py-12
      "
    >
      <div
        className="
          relative
          mx-auto
          grid
          w-full
          max-w-[1600px]
          grid-cols-1
          gap-12
          px-5
          sm:px-7
          lg:grid-cols-[0.88fr_1.12fr]
          lg:items-center
          lg:gap-14
          lg:px-10
          xl:gap-20
          xl:px-14
          2xl:px-16
        "
      >
        {/* Left content */}
        <div className="max-w-[680px]">
          <div className="mb-7 flex items-center gap-5 sm:mb-8">
            <span
              className="
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.15em]
                text-[#29241f]
                sm:text-[11px]
              "
            >
              About Casa Kraft
            </span>

            <span
              className="
                h-[2px]
                w-[72px]
                bg-gradient-to-r
                from-[#4e2825]
                to-[#743e38]
                sm:w-[92px]
              "
            />
          </div>

          <h1
            className="
              max-w-[620px]
              font-semibold
              text-[40px]
              leading-[1.05]
              tracking-[-0.03em]
              text-[#171512]
              sm:text-[26px]
              md:text-[32px]
              lg:text-[34px]
              xl:text-[40px]
            "
          >
            Interior Design Company
            <br className="hidden sm:block" />
            <span className="sm:hidden"> </span>
            in Dubai
          </h1>

          <div
            className="
              mt-8
              max-w-[640px]
              space-y-2
              text-[12px]
              leading-8
              text-[#3c3731]
              sm:text-[12px]
              lg:text-[14px]
              lg:mt-4
            "
          >
            <p>
              Casa Kraft Interiors is an interior design company based in Dubai that also delivers the build — fit-out, MEP and government approvals — under a single contract.

            </p>

            <p>
              Most projects run on two contracts: a designer who draws the space, and a contractor who builds it. Casa Kraft holds one contract for both, with one project manager, one schedule and one point of accountability from drawings to handover.
            </p>

            <p>
              We design villas, apartments, penthouses, offices, retail units and restaurants, with Dubai as our main focus and projects taken across the UAE.
            </p>

          </div>

          <Link
            href="/about-us"
            className="
              group
              mt-9
              inline-flex
              min-h-[54px]
              w-full
              max-w-[330px]
              items-center
              justify-between
              border
              border-[#7b5a50]/45
              bg-transparent
              px-6
              text-[11px]
              font-semibold
              uppercase
              tracking-[0.10em]
              text-[#221d19]
              hover:bg-[#4e2825]
              hover:text-[#f7f1e8]
              sm:mt-10
            "
          >
            <span>About Casa Kraft</span>

            <span
              className="
                flex
                h-8
                w-8
                items-center
                justify-center
                text-[#743e38]
                group-hover:text-[#f7f1e8]
              "
            >
              <ArrowIcon />
            </span>
          </Link>
        </div>

        {/* Right image composition */}
        <div
          className="
            relative
            mx-auto
            w-full
            max-w-[820px]
            lg:mx-0
            lg:justify-self-end
          "
        >
          <div
            className="
              pointer-events-none
              absolute
              -right-3
              top-[12%]
              hidden
              h-[74%]
              w-[84%]
              border
              border-[#6f4b43]/30
              lg:block
              xl:-right-6
            "
            aria-hidden="true"
          />

          <div
            className="
              relative
              z-10
              aspect-[4/3]
              w-[90%]
              overflow-hidden
              bg-[#d8d0c5]
              sm:w-[86%]
              lg:w-[82%]
            "
          >
            <Image
              src="/images/casa-kraft-design-team-showroom-dubai.webp"
              alt="Casa Kraft Interiors completed interior design project in Dubai"
              fill
              sizes="(max-width: 1023px) 90vw, (max-width: 1279px) 48vw, 760px"
              className="object-cover"
            />
          </div>

          <div
            className="
              relative
              z-20
              -mt-[18%]
              ml-auto
              aspect-[1.32/1]
              w-[58%]
              overflow-hidden
              border
              border-[#f3efe7]/80
              bg-[#1a1816]
              shadow-[0_20px_50px_rgba(0,0,0,0.16)]
              sm:w-[56%]
              lg:absolute
              lg:bottom-[-12%]
              lg:right-0
              lg:mt-0
              lg:w-[54%]
            "
          >
            <Image
              src="/images/casa-kraft-showroom-dubai.webp"
              alt="Casa Kraft Interiors showroom at The Curve, Al Quoz, Dubai"
              fill
              sizes="(max-width: 1023px) 56vw, (max-width: 1279px) 30vw, 450px"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <div className="hidden h-8 lg:block xl:h-14" />
    </section>
  );
}

function ArrowIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M5 12H19"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M13 6L19 12L13 18"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}