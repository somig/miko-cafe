import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { MenuSection } from "@/components/sections/MenuSection";
import { VideoSection } from "@/components/sections/VideoSection";
import { Locations } from "@/components/sections/Locations";
import { Contact } from "@/components/sections/Contact";
import { FullPageScroll } from "@/components/ui/FullPageScroll";

export default function Home() {
  return (
    <>
      <Navbar />
      <FullPageScroll>
        <Hero />
        <About />
        <VideoSection
          src="/video/kitchen.mp4"
          title="Кухня"
          titleKz="Асхана"
          lead="Каждое блюдо — из свежих продуктов. Готовим сами, каждый день."
          align="left"
        />
        <MenuSection />
        <VideoSection
          src="/video/kids.mp4"
          title="Детская игровая"
          titleKz="Балалар алаңы"
          lead="Пространство, где дети чувствуют себя как дома — пока родители отдыхают."
          align="right"
        />
        <VideoSection
          src="/video/desserts.mp4"
          title="Десерты"
          titleKz="Тәттілер"
          lead="Выпечка и сладкое — собственного производства. Каждый день свежее."
          align="left"
        />
        <Locations />
        <div>
          <Contact />
          <Footer />
        </div>
      </FullPageScroll>
    </>
  );
}
