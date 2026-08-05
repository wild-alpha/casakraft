import Navbar from "./Componenets/Navbar";
import WhatsAppButton from "./Componenets/WhatsAppButton";
import CallButton from "./Componenets/CallButton";
import HeroSection from "./Componenets/HeroSection";
import AboutSection from "./Componenets/AboutSection";
import Services from "./Componenets/Services";
import WhatWeDo from "./Componenets/WhatWeDo";
import Areas from "./Componenets/Areas";

import BodySection from "./Componenets/BodySection";
import GetInTouch from "./Componenets/GetinTouch";
import Blogs from "./Componenets/Blogs";
import OurAuthorities from "./Componenets/OurAuthorities";
import TestimonialsWidget from "./Componenets/Testimonials";
import LocationMap from "./Componenets/LocationMap";
import Footer from "./Componenets/Footer";

export default function Home() {
  return (
    <main className="relative flex flex-col min-h-screen bg-black text-white">

      {/* NAV + FLOATING BUTTONS */}
      <Navbar className="absolute top-0 z-10 w-screen" />
      <WhatsAppButton />
      <CallButton />

      {/* HERO */}
      <HeroSection />

      {/* ABOUT */}
      <AboutSection />
      {/* ✅ NEW SERVICES SECTION */}
      <Services />
      {/* BODY SECTION */}
<BodySection />
      <WhatWeDo />
      {/* AREAS */}
      <Areas />


     

      
      

      

      {/* CTA */}
      <GetInTouch />

      {/* BLOGS */}
      <Blogs />

      {/* AUTHORITIES */}
      <OurAuthorities />

      {/* TESTIMONIALS */}
      <TestimonialsWidget />

      {/* FOOTER WRAP */}
      <div className="bg-black">
        <LocationMap />
        <Footer />
      </div>

    </main>
  );
}