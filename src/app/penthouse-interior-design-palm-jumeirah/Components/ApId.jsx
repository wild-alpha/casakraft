'use client';
import Link from 'next/link';
import React from 'react';

const stats = [
  { value: "8+", label: "Trusted Years" },
  { value: "100+", label: "Employees" },
  { value: "200+", label: "Residential Projects" },
  { value: "50+", label: "Commercial Fit-Outs" },
];

const services = [
  {
    title: "→ Space Planning & Layout Design",
    desc: "The open plan penthouse interior design begins with how the living, dining and entertainment spaces are connected in an extra-large floor plan. At Casa Kraft, we first plan the visual connection to the Burj Khalifa view, the Marina skyline or the coastline before arranging the furniture to ensure that the movement is seamless without breaking up the sense of scale.",
  },
  {
    title: "→ Maximizing Natural Light and Views",
    desc: "To fully enjoy views of the marina, coastline or skyline from your Dubai penthouse, position furniture away from windows. Solar motorized shades allow regulating light levels and protecting you from glare but preserving views. White flooring, reflective finishes of ceilings, mirrors and glossy joinery finishes make daylight spread throughout your interiors, creating a bright and airy atmosphere. Casa Kraft analyzes your daylight, glare and views on every site visit.",
  },
  {
 
  title: (
    <>
      →{" "}
      <Link 
        href="https://casakraftinteriors.ae/" 
        className="hover:underline hover:text-white transition duration-300"
      >
        Custom Joinery
      </Link>{" "}
      & Bespoke Furniture
    </>
  ),
  
  desc: "Custom joinery for penthouses requires more attention compared to an ordinary flat since ready-made furniture cannot fit double height or oddly shaped spaces. Wardrobes, bar sections, entertainment sections, and kitchen joinery are tailored according to the size of the unit with high-quality finishes, which is also what makes a bespoke penthouse interior in Palm Jumeirah, Dubai, look intentional rather than simply furnished.",
},
  {
    title: "→ Kitchen & Bathroom Design",
    desc: "Kitchen and bathroom design of a penthouse in Palm Jumeirah usually trend towards larger islands, stone or engineered marble tops, and spa style master bathroom design finished in  luxurious style. Selection of materials is usually done in parallel with the joinery scheme and not after it.",
  },
  {
    title: "→ Living Space & Bedroom Design",
    desc: "Design of the penthouse living room and master bedroom in Palm Jumeirah are typically the two rooms that require more time from clients when designing as both have to consider view lines and natural lighting rather than working against them. Designing of furniture sizing, lighting levels, and window treatments is done based on particular glazing and ceiling height.",
  },
  {
    title: "→ Terrace & Outdoor Living Design",
    desc: "Penthouse terrace designs must withstand heat, wind, and UV radiation while maintaining a sense of continuity with the interiors. Casa Kraft spacifies weather resistant materials, shade systems, and plants that share the same  materials as  the rooms behind the glazing.",
  },
  {
    title: "→ Smart Home & Automation Integration",
    desc: "Smart home penthouse projects in Dubai now typically include  lighting scenarios, climate zones, audio, and security systems should now be included in the early stages of design rather than after construction begins, because integrating these systems into the finished joinery work  is expensive and often visually messy.",
  },
  {
    title: "→ 3D Visualization & Concept Design",
    desc: "3D visualization for the penthouse interior designs in Palm Jumeirah is done before placing any order on every Casa Kraft project so that the client can see the layout, finish, and lighting of the penthouse in advance, instead of using only the mood board.",
  },
  {
    title: "→ Full Fit-Out & Renovation & Approvals",
    desc: "Penthouse fit-out in Dubai covers both new-build turnkey design-and-build work and penthouse renovation for owners updating an older unit.Casa Kraft is responsible for carrying out the fit-outs along with the approval for the penthouse fit-out from Dubai Municipality, developer NOC, and Civil Defense.",
  },
];

const PenthouseId = () => {
  return (
    <section className="bg-[#0D0E0D] text-[#C8B9A7] px-6 sm:px-10 md:px-16 lg:px-28 xl:px-40 py-16 font-sans">
      <div className="mx-auto flex flex-col gap-16">

        {/* TRUST BAR */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((item, i) => (
            <div
              key={i}
              className="text-center border border-[#3B382B] bg-[#121312] py-6 px-4 rounded-none hover:border-[#B89D6A]/60 transition duration-300"
            >
              <p className="text-3xl md:text-4xl font-semibold text-[#B89D6A]">
                {item.value}
              </p>
              <p className="text-[11px] text-[#C8B9A7] mt-1.5 uppercase tracking-[0.15em] font-medium">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* MAIN HEADING & INTRO */}
        <div className="space-y-8 max-w-4xl mx-auto text-left">
          <h2 className="text-3xl md:text-5xl font-normal text-white text-center font-serif leading-tight">
            Transform Your Space with Expert Penthouse Interior Design in <span className="text-[#B89D6A]">Palm Jumeirah</span>
          </h2>

          <div className="text-sm sm:text-base leading-relaxed text-[#C8B9A7] space-y-4 font-light text-center">
            <p>
              Luxury penthouse spaces need careful consideration of planning, material selection, and execution in order to make them elegant living spaces. Penthouse interior design in Palm Jumeirah will cost approximately from AED 400 to AED 900 per square foot depending on the finish grade, and the entire process normally takes around 10 to 20 weeks from start to completion of the entire process. <a href="https://casakraftinteriors.ae/" className="font-bold hover:underline text-[#B89D6A]">
                Casa Kraft Interior Design & Renovation
              </a> is a Dubai-based interior design and fit-out firm and handles all aspects of bespoke penthouse interior designs in premium areas of the city under one roof.
            </p>
          </div>

          {/* KEY FACTS SECTION */}
          <div className="bg-[#121312] border border-[#3B382B] p-6 md:p-10 rounded-none mt-12">
            <h3 className="text-xl md:text-2xl font-serif text-white mb-6 font-normal border-b border-[#3B382B] pb-4">
              Project Facts
            </h3>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5 text-sm md:text-base text-[#C8B9A7] font-light">
              {[
                { bold: "8+ Years", text: "designing luxury residential interiors in Dubai" },
                { 
  bold: (
    <Link href="https://casakraftinteriors.ae/gallery" className=" text-[#B89D6A] ">
      200+ residential projects
    </Link>
  ), 
  text: "completed, including villa, apartment, and penthouse interior design" 
},
                { bold: "In-house approvals,", text: " across Dubai Municipality, Dubai Civil Defence, Trakhees, and DDA" },
                { bold: "Showroom at The Curve Building", text: "Sheikh Zayed Road, Dubai" },
              ].map((fact, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-[#B89D6A] font-bold mt-1">✓</span>
                  <span>
                    <b className="text-white font-medium">{fact.bold}</b> {fact.text}
                  </span>
                </li>
              ))}
            </ul>

            {/* CALL TO ACTION LINE */}
           
          </div>
        </div>

        {/* SERVICES SECTION */}
        <div className="space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-2xl md:text-4xl font-serif font-normal text-white">
              Palm Jumeirah Penthouse Interior Design  <span className="text-[#B89D6A]">Services We Offer</span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#C8B9A7] font-light">
              Penthouse interior design services in Palm Jumeirah usually span several disciplines at once as part of a turnkey interior fit-out, rather than a single narrow scope. Casa KraftW`1  's work on penthouse briefs typically includes:
            </p>
          </div>

          {/* SERVICES GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((item, i) => (
              <div
                key={i}
                className="bg-[#121312] border border-[#3B382B] p-7 rounded-none hover:border-[#B89D6A]/60 transition duration-300"
              >
                <h3 className="text-[#B89D6A] font-serif font-medium mb-3.5 text-base sm:text-lg">
                  {item.title}
                </h3>
                <div className="text-[#C8B9A7] text-xs sm:text-sm leading-relaxed font-light space-y-2 services-desc">
                  {typeof item.desc === 'string' ? <p>{item.desc}</p> : item.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default PenthouseId;