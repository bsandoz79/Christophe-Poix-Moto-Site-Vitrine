import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Gallery from "@/components/sections/Gallery";
import ServiceArea from "@/components/sections/ServiceArea";
import Hours from "@/components/sections/Hours";
import Contact from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Gallery />
      <ServiceArea />
      <Hours />
      <Contact />
    </>
  );
}
