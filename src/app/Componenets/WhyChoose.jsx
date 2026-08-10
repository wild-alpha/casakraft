const reasons = [
  {
    title: "One Contract. Not Two",
    text: "Design, approvals and fit-out under one company and one timeline.",
    icon: <ContractIcon />,
  },
  {
    title: "Approvals Handled In-House",
    text: "We manage DM, DCD and Trakhees approvals so your project moves smoothly.",
    icon: <ApprovalIcon />,
  },
  {
    title: "Joinery Made In-House",
    text: "Our own production gives better quality, control and a perfect fit.",
    icon: <JoineryIcon />,
  },
  {
    title: "End-to-End Project Management",
    text: "One dedicated team from concept through execution and handover.",
    icon: <TeamIcon />,
  },
];

export default function WhyCasaKraft() {
  return (
    <section className="bg-[#0b0b09] py-16 sm:py-20 lg:py-24 xl:py-28">
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-7 lg:px-10 xl:px-14 2xl:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-20 xl:gap-28">

          {/* ====================================================== */}
          {/* LEFT - SAME HEADING LANGUAGE AS COST GUIDE */}
          {/* ====================================================== */}

          <div className="lg:pt-3">
            <div className="mb-7 flex items-center gap-5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.17em] text-[#d8cbbb] sm:text-[11px]">
                Why Casa Kraft
              </span>

              <span className="h-[2px] w-[86px] bg-gradient-to-r from-[#4e2825] to-[#743e38] sm:w-[110px]" />
            </div>

            <h2
              className="
                max-w-[520px]
                text-[42px]
                font-normal
                leading-[1.03]
                tracking-[-0.04em]
                text-[#f4efe8]
                sm:text-[50px]
                md:text-[56px]
                lg:text-[58px]
                xl:text-[62px]
              "
            >
              Why Homeowners
              <br />
              Choose Casa Kraft
            </h2>

            <div className="mt-8 h-[2px] w-[130px] bg-gradient-to-r from-[#4e2825] to-[#743e38]" />

            <p className="mt-9 max-w-[410px] text-[15px] leading-8 text-[#cfc6b9] sm:text-[16px]">
              One team responsible for the design, approvals, execution and
              final handover of your project.
            </p>
          </div>

          {/* ====================================================== */}
          {/* RIGHT - MATCHES THE LIST STYLE IN YOUR REFERENCE */}
          {/* NO OUTER PANEL / NO CARDS */}
          {/* ====================================================== */}

          <div className="space-y-9 lg:pt-2 xl:space-y-10">
            {reasons.map((reason) => (
              <article
                key={reason.title}
                className="
                  grid
                  grid-cols-[72px_minmax(0,1fr)]
                  items-start
                  gap-5
                  sm:grid-cols-[84px_minmax(0,1fr)]
                  sm:gap-7
                "
              >
                {/* Hexagon outline icon - like reference */}
                <div className="relative flex h-[68px] w-[68px] items-center justify-center text-[#a86b61] sm:h-[76px] sm:w-[76px]">
                  <HexagonIcon />

                  <span className="absolute inset-0 flex items-center justify-center">
                    {reason.icon}
                  </span>
                </div>

                <div className="pt-1">
                  <h3 className="text-[18px] font-semibold leading-6 text-[#f1ebe3] sm:text-[20px] lg:text-[21px]">
                    {reason.title}
                  </h3>

                  <p className="mt-2 max-w-[650px] text-[14px] leading-7 text-[#bfb5a8] sm:text-[15px]">
                    {reason.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ========================================================== */
/* HEXAGON FRAME */
/* ========================================================== */

function HexagonIcon() {
  return (
    <svg
      className="h-full w-full"
      viewBox="0 0 76 76"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M38 4L66 20V56L38 72L10 56V20L38 4Z"
        stroke="currentColor"
        strokeWidth="1.3"
      />
    </svg>
  );
}

/* ========================================================== */
/* ICONS */
/* ========================================================== */

function ContractIcon() {
  return (
    <svg width="29" height="29" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 3H16L19 6V21H6V3Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M16 3V7H19M9 10H16M9 13H15M9 16H13"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <circle
        cx="16.5"
        cy="16.5"
        r="2.5"
        stroke="currentColor"
        strokeWidth="1.25"
      />
    </svg>
  );
}

function ApprovalIcon() {
  return (
    <svg width="29" height="29" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="5"
        y="4"
        width="14"
        height="17"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path d="M9 4V2H15V4" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="M8 9L9.2 10.2L11.5 7.8M13.5 9H16M8 14L9.2 15.2L11.5 12.8M13.5 14H16M8 19L9.2 20.2L11.5 17.8M13.5 19H16"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function JoineryIcon() {
  return (
    <svg width="29" height="29" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14 6L18 2L22 6L18 10"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13 7L4 16V20H8L17 11"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M4 4L20 20"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TeamIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8" r="3" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="5.5" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="18.5" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.25" />
      <path
        d="M6 20V18C6 15.8 8.7 14 12 14C15.3 14 18 15.8 18 18V20"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M2 19V17.5C2 15.9 3.6 14.7 5.7 14.5M22 19V17.5C22 15.9 20.4 14.7 18.3 14.5"
        stroke="currentColor"
        strokeWidth="1.25"
      />
    </svg>
  );
}