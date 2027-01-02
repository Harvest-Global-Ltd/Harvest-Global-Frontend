import Hero from "@/components/Hero";
import Footer from "@/components/footer/Footer";

import Navbar from "@/components/Navbar";
import HeroReveal from "@/components/ui/HeroReveal";
import LazySection from "@/components/ui/LazySection";
import Vision from "@/components/sections/Vision";

export default function Home() {
  return (
    <>
   <div className="main bg-black text-white h-screen mx-auto max-w-2xl flex items-center justify-center text-4xl font-bold">
Due to internal reasons, the website is currently unavailable. We apologize for the inconvenience and appreciate your understanding.
    </div> 
      {/* <Navbar />

      <main className="bg-black text-white">
        <Hero />
        <HeroReveal />
        <LazySection id="partners" />
        <Vision />
        <LazySection id="challenge" />
        <LazySection id="technology" />
        <LazySection id="roadmap" />
        <LazySection id="unified-geo-stack" />
        <LazySection id="applications" />
        <LazySection id="final-cta" />
      </main>

      <Footer /> */}
    </>
  );
}
