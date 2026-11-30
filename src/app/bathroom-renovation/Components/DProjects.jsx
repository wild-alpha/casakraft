'use client';

import React, { useState } from 'react';
import Image from 'next/image';


const textImage = {
  src: '/images/damac-9.png',
  link: '/villa-damac-hills-5-bedroom',
  title: 'Damac Hills Villa'
};
const TestimonialCarousel = () => {
 const testimonials = [
{
quote:
"Casa Kraft transformed our office into a sophisticated and highly functional workspace. Their attention to detail and professionalism made the entire renovation process seamless.",
author: "Mohammed Al Mansoori, Business Bay",
},
{
quote:
"From concept to completion, the team delivered exceptional quality and stayed on schedule. Our renovated office now perfectly reflects our brand and culture.",
author: "Daniel George, DIFC",
},
{
quote:
"We wanted a modern and inspiring workplace, and Casa Kraft exceeded our expectations. The craftsmanship and finishes are truly outstanding.",
author: "Rania Khoury, Dubai Media City",
},
];


  const [idx, setIdx] = React.useState(0);
  const [animate, setAnimate] = React.useState(true);

  const change = (i) => {
    setAnimate(false);
    setTimeout(() => {
      setIdx((i + testimonials.length) % testimonials.length);
      setAnimate(true);
    }, 250);
  };

  React.useEffect(() => {
    const t = setInterval(() => change(idx + 1), 6000);
    return () => clearInterval(t);
  }, [idx]);

  return (
    <div className="relative max-w-4xl mx-auto my-16 px-6">
      
      {/* Glow background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#4eb5a9]/20 via-transparent to-[#4eb5a9]/20 blur-3xl rounded-3xl"></div>

      {/* Main card */}
      <div className="relative bg-zinc-950/80 backdrop-blur-xl border border-zinc-800 p-8 md:p-5 shadow-2xl">
        
        {/* Title */}
       <h2 className="text-3xl md:text-4xl font-semibold text-white text-center mb-10">
          WHAT OUR CLIENTS SAY
        </h2>

        {/* Quote */}
        <div
          style={{
            opacity: animate ? 1 : 0,
            transform: animate ? "translateY(0px)" : "translateY(10px)",
            transition: "all 0.3s ease",
            minHeight: "140px",
          }}
          className="text-center"
        >
          <p className="text-white/80 text-sm md:text-lg leading-relaxed italic font-play">
            “{testimonials[idx].quote}”
          </p>

          <div className="mt-6 text-[#743e38] font-semibold text-sm md:text-base">
            — {testimonials[idx].author}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6">
          
          <button
            onClick={() => change(idx - 1)}
            className="w-10 h-10 rounded-full border border-[#4eb5a9] text-[#743e38] hover:bg-[#4eb5a9] hover:text-black transition"
          >
            ‹
          </button>

          {/* dots */}
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => change(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === idx
                    ? "w-6 h-2 bg-[#4eb5a9]"
                    : "w-2 h-2 bg-zinc-600"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => change(idx + 1)}
            className="w-10 h-10 rounded-full border border-[#4eb5a9] text-[#743e38] hover:bg-[#4eb5a9] hover:text-black transition"
          >
            ›
          </button>

        </div>
      </div>
    </div>
  );
};

const bathroomGallery = [
  "/images/br1.png",
  "/images/br2.png",
  "/images/br3.png",
  "/images/br4.png",
  "/images/br5.png",
  "/images/br6.jpeg",
  "/images/br7.jpeg",
  "/images/br8.jpeg",
  "/images/br9.jpeg",
  "/images/br10.jpeg",
  "/images/br11.jpeg",
  "/images/br12.jpeg",
   "/images/br13.jpeg",
   "/images/br14.jpeg",
   "/images/br15.jpeg",
   "/images/br16.jpeg",
   "/images/br17.jpeg",
];

const krSteps = [
  {
    id: '01',
    title: 'Consultation & Assessment',
    desc: 'Evaluate the needs and conduct site assessment regarding Dubai bathroom renovation.',
    img: '/images/our-mission.png',
  },
  {
    id: '02',
    title: 'Design Concept & 3D Visualization',
    desc: 'Develop complete layouts for your bathroom design and construction.',
    img: '/images/material high quality.png',
  },
  {
    id: '03',
    title: 'Material Selection and Budget Planning',
    desc: 'Choose the highest quality tiles, fittings and premium materials for renovation.',
    img: '/images/best-customized-services.png',
  },
  {
    id: '04',
    title: 'Approval & Permits',
    desc: 'Manage approvals, as in bathroom renovation in Dubai villa and apartment approvals.',
    img: '/images/our-mission.png',
  },
  {
    id: '05',
    title: 'Demolition and Waterproofing',
    desc: 'Provide long lasting, leak tight finishes for all projects undertaken by bathroom renovation specialists.',
    img: '/images/material high quality.png',
  },
  {
    id: '06',
    title: 'Construction & Installation',
    desc: 'Undertake the installation of fixtures, vanities, cabinets, as well as bathroom fit out contractors in Dubai solutions.',
    img: '/images/best-customized-services.png',
  },

  {
    id: '07',
    title: 'Quality Inspection & Handover',
    desc: 'Final checks will be done to ensure your high quality bathroom renovation and remodeling meets our standards.',
    img: '/images/best-customized-services.png',
  },
];

const serviceAreas = [
  {
    title: "Palm Jumeirah",
    desc: "Interior projects in Palm Jumeirah",
  },
  {
    title: "Atlantis The Royal",
    desc: "Interior projects in Atlantis The Royal",
  },
  {
    title: "Dubai Marina",
    desc: "Interior projects in Dubai Marina",
  },
  {
    title: "Business Bay",
    desc: "Interior projects in Business Bay",
  },
  {
    title: "Downtown Dubai",
    desc: "Interior projects in Downtown Dubai",
  },
  {
    title: "Damac Hills",
    desc: "Interior projects in Damac Hills",
  },
  {
    title: "Bluewaters Dubai",
    desc: "Interior projects in Bluewaters Dubai",
  },
  {
    title: "Dubai Creek Harbour",
    desc: "Interior projects in Dubai Creek Harbour",
  },
];

const faqs = [
  {
    question: 'How much does it cost to renovate a bathroom in Dubai?',
    answer:
      'The bathroom renovation cost in Dubai depends on size, materials, fixtures, and type of service you choose, a standard or luxury bathroom renovation Dubai project.',
  },
  {
    question: 'What are the most important factors to consider when planning a bathroom renovation?',
    answer:
      'The most important factors to consider are budget, layout, plumbing condition, bathroom waterproofing Dubai, ventilation, material quality, and required approvals.',
  },
  {
    question: 'How do you choose the right flooring for a bathroom renovation?',
    answer:
      'Choose water-resistant, anti-slip bathroom flooring such as porcelain tiles, ceramic tiles, or sealed natural stone for durability and safety',
  },
  {
    question: 'What are the stages of bathroom renovation?',
    answer:
      'The stages of a bathroom renovation in Dubai include consultation, design, material selection, approvals, demolition, waterproofing, installation, and handover.',
  },

  {
    question: 'How long does a bathroom renovation take?',
    answer:
      'A typical bathroom renovation Dubai project takes around 2 to 4 weeks, depending on the scope, approvals, and material availability.',
  },
 
];

const DProjects = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  return (
    <section className="px-6 text-white/80 bg-black">
      
      {/* Top Content Block */}
      <div className="lg:max-w-[80%] text-white mx-auto bg-black p-6 sm:p-10 rounded shadow text-center space-y-6">
             <h2 className="text-3xl md:text-4xl font-semibold text-white text-center mb-10">
          Why Choose Casa Kraft for Your Bathroom Renovation in Dubai?
        </h2>
        <div className="space-y-4 text-white/80 text-sm sm:text-base font-play text-left">
        <p>
      Casa Kraft Interiors is the best bathroom renovation Dubai company offering comprehensive bathroom renovation services in Dubai, with unparalleled quality, meticulous attention to detail and commitment to excellence. We are specialists in providing tailored bathroom renovation solutions for all residences, guaranteeing that every project embodies the client’s preferences and practical requirements.Our team of experienced bathroom renovation specialists and contractors deliver high quality finishes, premium materials and expert bathroom waterproofing services in Dubai.</p>

        <p>Our company is known for its fair and clear pricing, on time completion of projects and smart and environmentally friendly bathroom renovation. This makes us the perfect partner for those seeking a stress free bathroom renovation experience. As a reliable and professional firm, Casa Kraft Interiors is proud to cater to the entire Dubai area, including smaller and bigger projects of luxury bathroom renovation Dubai.
       </p>
  
        </div>

        </div>

     
     
     {/* Portfolio Section */}
<div className="max-w-7xl mx-auto overflow-hidden">

  <div className="text-center mb-12">
    <h2 className="text-3xl text-white md:text-4xl font-semibold mb-4">
      Our Bathroom Renovation Portfolio
    </h2>

    <p className="max-w-3xl mx-auto text-white/80">
      Explore a selection of beautifully designed Bathrooms showcasing our
      craftsmanship, premium finishes, and attention to detail.
    </p>
  </div>

  <div className="relative overflow-hidden">
    <div className="flex animate-marquee gap-5 w-max">

      {[...bathroomGallery, ...bathroomGallery].map((image, index) => (
        <div
          key={index}
          className="group relative flex-shrink-0 overflow-hidden  cursor-pointer"
          onClick={() => setSelectedImage(image)}
        >
          <Image
            src={image}
            alt={`Bathroom Project ${index + 1}`}
            width={600}
            height={450}
            className="w-[320px] sm:w-[380px] md:w-[350px] h-[240px] sm:h-[280px] md:h-[250px] object-cover transition duration-500 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
            <span className="text-white/80text-lg font-medium">
              View Design
            </span>
          </div>
        </div>
      ))}

    </div>
  </div>
</div>

     
    
      {/* Process Section (REDESIGNED - Compact Timeline) */}
<div className="bg-black text-white/80py-14">
  <div className="max-w-6xl mx-auto px-4">

          <h2 className="text-3xl md:text-4xl font-semibold text-white text-center mb-10 mt-10">
    Our Bathroom Renovation Process in Dubai
    </h2>

    <p className="text-center text-sm md:text-base text-white/80 mb-10 font-play">
      A structured journey from consultation to handover.
    </p>

    {/* First 6 steps */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

      {krSteps.slice(0, 6).map((step) => (
        <div
          key={step.id}
          className="bg-white/5 hover:bg-white/10 transition rounded-xl p-6 border border-white/10"
        >

          {/* Step number */}
          <div className="text-[#743e38] font-bold text-sm mb-2">
            {step.id}
          </div>

          {/* Title */}
          <h3 className="font-conthrax text-sm md:text-base mb-3">
            {step.title}
          </h3>

          {/* Description */}
          <p className="text-xs md:text-sm text-white/80 leading-relaxed">
            {step.desc}
          </p>

        </div>
      ))}

    </div>

    {/* 7th centered step */}
    <div className="flex justify-center mt-8">
      <div className="bg-white/5 hover:bg-white/10 transition rounded-xl p-6 border border-white/10 w-full max-w-md text-center">

        <div className="text-[#743e38] font-bold text-sm mb-2">
          {krSteps[6].id}
        </div>

        <h3 className="font-conthrax text-sm md:text-base mb-3">
          {krSteps[6].title}
        </h3>

        <p className="text-xs md:text-sm text-white/80 leading-relaxed">
          {krSteps[6].desc}
        </p>

      </div>
    </div>

  </div>
</div>


   
 {/* CTA SECTION */}
<div className="w-screen ml-[calc(50%-50vw)] bg-[#111111] mt-10 py-10">
  <div className="max-w-4xl mx-auto px-4 text-center">

    <h2 className="text-2xl md:text-3xl font-semibold text-white uppercase mb-2">
      Get In Touch With Casa Kraft
    </h2>

    <p className="text-white/80 text-sm md:text-base mb-8">
      Bathroom Interior design & Renovation Company in Dubai
    </p>

    <div className="flex flex-col sm:flex-row justify-center gap-4">

      <a
        href="/gallery"
        className="bg-[#1f5a53] hover:bg-[#276d64] text-white px-6 py-3 text-base transition min-w-[220px]"
      >
        See Our Projects
      </a>

      <a
        href="https://wa.me/971586023677"
        target="_blank"
        rel="noopener noreferrer"
        className="border border-[#4eb5a9] text-white hover:bg-[#4eb5a9] hover:text-black px-6 py-3 text-base transition min-w-[220px]"
      >
        WhatsApp Us
      </a>

      <a
        href="/contact-us"
        className="bg-white text-black hover:bg-gray-200 px-6 py-3 text-base transition min-w-[220px]"
      >
        Request Quote
      </a>

    </div>

  </div>
</div>

{/* Areas We Serve */}
<div className="bg-black py-10">
  <div className="max-w-7xl mx-auto px-4">

    <div className="text-center mb-12">
    <h2 className="text-3xl md:text-4xl font-semibold text-white text-center mb-10">
        Areas We Serve
      </h2>

      <p className="text-zinc-400 max-w-2xl mx-auto">
        Delivering luxury Bathroom interior design and renovation projects
        across Dubai's most prestigious communities.
      </p>
    </div>

<div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {serviceAreas.map((area, index) => (
        <div
          key={index}
          className="group bg-zinc-900 border border-zinc-800  p-4 hover:border-[#4eb5a9] hover:-translate-y-1 transition-all duration-300"
        >
          <div className="w-12 h-12 rounded-xl bg-[#4eb5a9]/20 flex items-center justify-center mb-5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 text-[#743e38]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </div>

          <h3 className="text-xl font-semibold text-white/80 mb-2">
            {area.title}
          </h3>

          <p className="text-zinc-400 text-sm">
            {area.desc}
          </p>
        </div>
      ))}

    </div>
  </div>
</div>
<div className="max-w-4xl mx-auto my-12">
  <TestimonialCarousel />
</div>
      

      {/* FAQ Section */}
      <div className=" text-white/80 max-w-4xl mx-auto bg-black rounded-lg text-white/80  shadow p-6 sm:p-10">
        <h2 className="text-3xl md:text-4xl font-semibold text-white text-center mb-10">
         Bathroom Renovation in Dubai – FAQs
        </h2>
        <p className="text-white/80 font-play text-sm sm:text-base text-white/80 mb-6 text-center">
          Find quick answers to common questions about our Bathroom Renovation services in Dubai.
        </p>

        <div className="space-y-3">
          {faqs.map((item, index) => (
            <details
              key={index}
              className="group border-b border-gray-200 py-3"
            >
              <summary className="flex items-center justify-between cursor-pointer list-none">
                <span className="font-play font-semibold text-sm sm:text-base text-white/80 text-left">
                  {item.question}
                </span>
                <span className="ml-3 text-white/80 text-xl transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-2 text-sm sm:text-base font-play text-white/80">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
{/* Lightbox Modal */}
{selectedImage && (
  <div
    className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
    onClick={() => setSelectedImage(null)}
  >
    <div className="relative max-w-5xl w-full p-4">
      
      {/* Close Button */}
      <button
        className="absolute top-2 right-2 text-white/80 text-2xl"
        onClick={() => setSelectedImage(null)}
      >
        ✕
      </button>

      <Image
        src={selectedImage}
        alt="Preview"
        width={1200}
        height={800}
        className="w-full h-auto object-contain rounded-lg"
      />
    </div>
  </div>
)}
    </section>
  );
};

export default DProjects;
