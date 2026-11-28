import Navbar from "../Componenets/Navbar";
import WhatsAppButton from "../Componenets/WhatsAppButton";
import CallButton from "../Componenets/CallButton";
import VHeroSection from "./VHeroSection";
import VPBody from "./VPBody";
import Footer from "../Componenets/Footer";

export default function ProjectsPage() {
  return (
    <main className="relative flex flex-col min-h-screen bg-[#111111]">
      {/* Sticky Top Navbar */}
      <Navbar className="absolute top-0 z-10 w-screen" />
      <WhatsAppButton />
      <CallButton />

      {/* Hero – H1, breadcrumb, key chips */}
      <VHeroSection />

      {/* Project details, overview, materials, gallery, CTA */}
      <VPBody />

      {/* Footer Section */}
      <Footer />
    </main>
  );
}