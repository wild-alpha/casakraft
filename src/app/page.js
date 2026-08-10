import Navbar from "./Componenets/Navbar";
import WhatsAppButton from "./Componenets/WhatsAppButton";
import CallButton from "./Componenets/CallButton";
import HeroSection from "./Componenets/HeroSection";
import AboutSection from "./Componenets/AboutSection";
import Services from "./Componenets/Services";
import Projects from "./Componenets/Projects";
import Process from "./Componenets/Process";
import CostGuide from "./Componenets/CostGuide";
import Areas from "./Componenets/Areas";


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
      <Projects />
      <Process />
      <CostGuide />
      {/* BODY SECTION */}
      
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