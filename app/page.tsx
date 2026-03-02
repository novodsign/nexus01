import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/ui/marquee";
import { About } from "@/components/sections/about";
import { Spaces } from "@/components/sections/spaces";
import { TechEquipment } from "@/components/sections/tech-equipment";
import { Formats } from "@/components/sections/formats";
import { Services } from "@/components/sections/services";
import { GalleryPreview } from "@/components/sections/gallery-preview";
import { Location } from "@/components/sections/location";
import { ContactForm } from "@/components/sections/contact-form";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee text="NEXUS EVENT SPACE • САНКТ-ПЕТЕРБУРГ • АРЕНДА ПРОСТРАНСТВА • 800 М² • ПРОФЕССИОНАЛЬНОЕ ОСНАЩЕНИЕ" />
      <About />
      <Spaces />
      <TechEquipment />
      <Formats />
      <Services />
      <GalleryPreview />
      <Location />
      <ContactForm />
    </>
  );
}
