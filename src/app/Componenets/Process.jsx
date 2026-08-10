// Six steps render in three different grid shapes depending on breakpoint:
// 3 cols x 2 rows (mobile) -> 2 cols x 3 rows (sm) -> 6 cols x 1 row (lg+).
// Divider borders need a different shape at each tier. Previously this was
// done with a chained nth-child selector relying on `last:border-b-0`, which
// only ever strips the border from a single element — not a whole row. That
// left stray bottom borders on part of the final row at both mobile and sm,
// and mobile had no column dividers at all. Computed per-index instead, and
// verified against all 6 steps x 3 layouts.
function getStepBorderClasses(index) {
  const isRightColMobile = index % 3 === 2;
  const isRightColSm = index % 2 === 1;
  const isBottomRowMobile = index >= 3;
  const isBottomRowSm = index >= 4;
  const isLastLg = index === 5;

  return [
    isRightColMobile ? "border-r-0" : "border-r",
    isRightColSm ? "sm:border-r-0" : "sm:border-r",
    isLastLg ? "lg:border-r-0" : "lg:border-r",
    isBottomRowMobile ? "border-b-0" : "border-b",
    isBottomRowSm ? "sm:border-b-0" : "sm:border-b",
    "lg:border-b-0",
  ].join(" ");
}

export default function Process() {
  const steps = [
    {
      title: "Consultation",
      icon: <ConsultationIcon />,
    },
    {
      title: (
        <>
          Site Visit
          <br />
          & Survey
        </>
      ),
      icon: <LocationIcon />,
    },
    {
      title: (
        <>
          3D Design &
          <br />
          Material Selection
        </>
      ),
      icon: <CubeIcon />,
    },
    {
      title: (
        <>
          Approvals &
          <br />
          Permits
        </>
      ),
      icon: <DocumentIcon />,
    },
    {
      title: (
        <>
          Fit-Out &
          <br />
          Execution
        </>
      ),
      icon: <HardHatIcon />,
    },
    {
      title: (
        <>
          Snagging &
          <br />
          Handover
        </>
      ),
      icon: <KeyIcon />,
    },
  ];

  return (
    <section className="bg-[#f6f0e7] py-10 sm:py-8 lg:py-10">
      <div className="mx-auto w-full max-w-[1900px] px-5 sm:px-7 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[320px_minmax(0,1fr)] xl:gap-10">
          {/* ================================================== */}
          {/* LEFT SIDE */}
          {/* ================================================== */}

          <div className="lg:pt-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9b8068] sm:text-[11px]">
              Our Process
            </p>

            <h2
              className="
                mt-6
                max-w-[330px]
                font-semibold
                text-[40px]
                leading-[1.04]
                tracking-[-0.035em]
                text-[#1e1b18]
                sm:text-[32px]
                lg:text-[34px]
                xl:text-[40px]
              "
            >
              How a Casa Kraft
              <br />
              Project Works
            </h2>

            <p
              className="
                mt-9
                max-w-[320px]
                text-[21px]
                font-normal
                leading-[1.55]
                text-[#25211e]
                sm:text-[12px]
                lg:text-[16px]
              "
            >
              One team. One contract.
              <br />
              Design, approvals, fit-out
              <br />
              and handover.
            </p>
          </div>

          {/* ================================================== */}
          {/* RIGHT SIDE */}
          {/* ================================================== */}

          <div className="min-w-0 pt-6 lg:pt-8">
            {/* ================================================ */}
            {/* PROCESS TIMELINE BOX */}
            {/* ================================================ */}

            <div className="relative border border-[#aa927a]/70">
              <div className="grid grid-cols-3 sm:grid-cols-2 lg:grid-cols-6">
                {steps.map((step, index) => (
                  <div
                    key={index}
                    className={`
                      relative
                      flex
                      min-h-[140px]
                      items-center
                      justify-center
                      ${getStepBorderClasses(index)}
                      border-[#aa927a]/45
                      px-4
                      py-10
                      text-center
                      sm:min-h-[120px]
                      lg:min-h-[140px]
                    `}
                  >
                    {/* Circle icon sitting on the top border */}
                    <div
                      className="
                        absolute
                        left-1/2
                        top-0
                        flex
                        h-[48px]
                        w-[48px]
                        -translate-x-1/2
                        -translate-y-1/2
                        items-center
                        justify-center
                        rounded-full
                        border
                        border-[#9e866f]
                        bg-[#f6f0e7]
                        text-[#705a47]
                      "
                    >
                      {step.icon}
                    </div>

                    <h3
                      className="
                        mt-3
                        text-[14px]
                        font-medium
                        leading-[1.35]
                        tracking-[-0.02em]
                        text-[#1f1b18]
                        sm:text-[12px]
                        lg:text-[14px]
                        xl:text-[16px]
                      "
                    >
                      {step.title}
                    </h3>
                  </div>
                ))}
              </div>
            </div>

            {/* ================================================ */}
            {/* APPROVALS BOX */}
            {/* ================================================ */}

            <div className="mt-7 border border-[#aa927a]/70 px-2 py-7 sm:px-2 lg:px-2">
              <h3 className="text-[16px] font-bold uppercase tracking-[0.03em] text-[#28231f]">
                Approvals We Handle
              </h3>

              <div className="mt-4 grid grid-cols-2 gap-y-6 sm:grid-cols-3 lg:grid-cols-6 lg:gap-y-0">
                <ApprovalItem className="border-r sm:border-r lg:border-r" icon={<MunicipalityIcon />}>
                <span className="text-[14px] font-black tracking-[-0.06em]">
                  Dubai Municipality
                  </span>
                </ApprovalItem>

                <ApprovalItem className="sm:border-r lg:border-r" icon={<CivilDefenceIcon />}>
                <span className="text-[14px] font-black tracking-[-0.06em]">
                  Dubai Civil Defence
                  </span>
                </ApprovalItem>

                <ApprovalItem className="border-r lg:border-r">
                  <span className="font-serif text-[20px] tracking-[-0.03em]">
                    EMAAR
                  </span>
                </ApprovalItem>

                <ApprovalItem className="sm:border-r lg:border-r">
                  <span className="text-[20px] font-black tracking-[-0.06em]">
                    NAKHEEL
                  </span>
                </ApprovalItem>

                <ApprovalItem className="border-r sm:border-r lg:border-r">
                  <span className="text-[20px] font-black italic tracking-[-0.07em]">
                    DAMAC
                  </span>
                </ApprovalItem>

                <ApprovalItem icon={<TrakheesIcon />}>
                  Trakhees
                </ApprovalItem>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ========================================================== */
/* APPROVAL ITEM */
/* ========================================================== */

function ApprovalItem({ children, icon, className = "" }) {
  return (
    <div
      className={`
        flex
        min-h-[70px]
        items-center
        justify-center
        gap-3
        border-[#aa927a]/45
        px-4
        text-center
        text-[14px]
        font-medium
        leading-5
        text-[#221f1b]
        sm:text-[15px]
        ${className}
      `}
    >
      {icon && (
        <span className="flex shrink-0 items-center justify-center text-[#2d2925]">
          {icon}
        </span>
      )}

      <span>{children}</span>
    </div>
  );
}

/* ========================================================== */
/* PROCESS ICONS */
/* ========================================================== */

function ConsultationIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.8 17.3L4.6 19.5V16.1C3 14.8 2 13 2 11C2 6.6 6.5 3 12 3C17.5 3 22 6.6 22 11C22 15.4 17.5 19 12 19C10.1 19 8.3 18.5 6.8 17.3Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="11" r="1" fill="currentColor" />
      <circle cx="12" cy="11" r="1" fill="currentColor" />
      <circle cx="16" cy="11" r="1" fill="currentColor" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg width="31" height="31" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20 10C20 15.1 12 22 12 22C12 22 4 15.1 4 10C4 5.6 7.6 2 12 2C16.4 2 20 5.6 20 10Z"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.35" />
    </svg>
  );
}

function CubeIcon() {
  return (
    <svg width="31" height="31" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.5L20 7V17L12 21.5L4 17V7L12 2.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M4 7L12 11.5L20 7M12 11.5V21.5M8 4.7L16 9.2"
        stroke="currentColor"
        strokeWidth="1.35"
      />
    </svg>
  );
}

function DocumentIcon() {
  return (
    <svg width="31" height="31" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 2H15L20 7V22H6V2Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path d="M15 2V7H20" stroke="currentColor" strokeWidth="1.35" />
      <path d="M9 9H13M9 13H14" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
      <circle cx="16.2" cy="16.8" r="3.2" fill="#f6f0e7" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="M14.8 16.8L15.8 17.8L17.8 15.7"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HardHatIcon() {
  return (
    <svg width="31" height="31" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 18H19M7 18V11C7 7.7 9.2 5 12 5C14.8 5 17 7.7 17 11V18"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path d="M12 5V2M9 5V3M15 5V3M4 21H20" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
    </svg>
  );
}

function KeyIcon() {
  return (
    <svg width="31" height="31" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="15.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.35" />
      <path
        d="M11.5 12.5L4 20V22H7V20H9V18H11L13.5 15.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16.5" cy="7.5" r="1" fill="currentColor" />
    </svg>
  );
}

/* ========================================================== */
/* APPROVAL LOGO-LIKE ICONS */
/* ========================================================== */

function MunicipalityIcon() {
  return (
    <svg width="30" height="34" viewBox="0 0 24 28" fill="none" aria-hidden="true">
      <path
        d="M4 25V9L12 2L20 9V25H4Z"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M8 25V12L12 9V25M16 25V12L12 9"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path d="M2 25H22" stroke="currentColor" strokeWidth="1.35" />
    </svg>
  );
}

function CivilDefenceIcon() {
  return (
    <svg width="30" height="34" viewBox="0 0 24 28" fill="none" aria-hidden="true">
      <path
        d="M12 2L20 6V14C20 20 16.4 24.2 12 26C7.6 24.2 4 20 4 14V6L12 2Z"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.35" />
      <path d="M12 8V16M8 12H16" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function TrakheesIcon() {
  return (
    <svg width="29" height="23" viewBox="0 0 27 22" fill="none" aria-hidden="true">
      <path
        d="M2 5C5 8 8 8 11 5C14 2 17 2 20 5C22 7 24 7 25 6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M2 10C5 13 8 13 11 10C14 7 17 7 20 10C22 12 24 12 25 11"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M2 15C5 18 8 18 11 15C14 12 17 12 20 15C22 17 24 17 25 16"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}