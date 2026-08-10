const costItems = [
  {
    service: "Apartment – Design & Finishes",
    range: "AED 150 – 250 / sq ft",
  },
  {
    service: "Apartment – Full Interior",
    range: "AED 250 – 400 / sq ft",
  },
  {
    service: "Villa – Full Interior",
    range: "AED 350 – 500 / sq ft",
  },
  {
    service: "Villa – Design & Build",
    range: "AED 500 – 800 / sq ft",
  },
  {
    service: "Office Fit-Out",
    range: "AED 200 – 350 / sq ft",
  },
];

const serviceIcons = [
  "M4 13h16v5H4z M6 13V9c0-2 1.5-3 3-3h6c1.5 0 3 1 3 3v4",
  "M4 18h16 M4 7v11 M20 10v8 M4 13h16 M6 9h4v4",
  "M3 20h18 M5 20V9l7-5 7 5v11 M9 20v-6h6v6",
  "M4 20V8l8-5 8 5v12 M8 20v-7h4v7 M15 10h3v4h-3z",
  "M7 4h10v9H7z M5 13h14v4H5z M8 17l-1 4 M16 17l1 4 M12 17v4",
];

export default function CostGuide() {
  return (
    <section className="bg-[#0b0c09] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16 xl:gap-24">
          
          {/* LEFT CONTENT */}
          <div>
            <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#a86b61]">
              Cost Guide
            </span>

            <h2 className="mt-4 max-w-[470px] text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#f4efe8] sm:text-[36px] lg:text-[40px]">
              What Interior Design Costs in Dubai
            </h2>

            <div className="mt-7 h-[2px] w-[110px] bg-gradient-to-r from-[#4e2825] to-[#743e38]" />

            <p className="mt-7 max-w-[430px] text-[15px] leading-8 text-[#cfc6b9] sm:text-[16px]">
              Transparent ranges to help you plan better. Final cost depends on
              property size, specification, materials and scope. <br></br>We believe transparency should come before commitment. Our cost guide provides clear, realistic pricing ranges to help you understand your potential investment from the start, plan your budget with confidence, and make informed decisions without hidden surprises.

            </p>
          </div>

          {/* RIGHT TABLE */}
          <div>
            <div className="overflow-hidden rounded-[18px] border border-[#743e38]/55 bg-[#12130f]">
              
              {/* HEADER */}
              <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-6 border-b border-[#743e38]/45 px-6 py-5 sm:px-7 lg:px-8">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#d8cbbb] sm:text-[12px]">
                  Service
                </span>

                <span className="text-right text-[11px] font-semibold uppercase tracking-[0.12em] text-[#d8cbbb] sm:text-[12px]">
                  Cost Range
                </span>
              </div>

              {/* ROWS */}
              {costItems.map((item, index) => (
                <div
                  key={item.service}
                  className={`grid grid-cols-1 gap-4 px-6 py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-7 sm:px-7 lg:px-8 ${
                    index !== costItems.length - 1
                      ? "border-b border-[#743e38]/30"
                      : ""
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#743e38]/45 text-[#a86b61]">
                      <ServiceIcon path={serviceIcons[index]} />
                    </span>

                    <span className="text-[14px] font-medium leading-6 text-[#ece6dd] sm:text-[15px]">
                      {item.service}
                    </span>
                  </div>

                  <span className="pl-14 text-[13px] font-medium text-[#cfc6b9] sm:pl-0 sm:text-right sm:text-[14px]">
                    {item.range}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-5 text-[11px] leading-6 text-[#a99f92] sm:text-[12px]">
              All costs are indicative and exclude VAT. A detailed proposal is
              prepared after scope confirmation and site review.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceIcon({ path }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}