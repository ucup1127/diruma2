import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { MenuCatalog } from "@/components/MenuCatalog";
import { LivingStories } from "@/components/LivingStories";
import { MerchandiseSplit } from "@/components/MerchandiseSplit";
import { Footer } from "@/components/Footer";
import { OrganicSectionTransition } from "@/components/illustrations/OrganicTransitions";
import { EcoIdleOverlay } from "@/components/EcoIdleOverlay";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#1E4D3B]">
      <EcoIdleOverlay />
      <Navbar />
      <main className="flex-1 w-full">
        {/* SECTION 1: Full-Bleed Illustrated Bar & Interactive Barista */}
        <HeroSection />

        {/* Organic Melt Drip (Desktop) / Torn Paper (Mobile) from Hero -> Menu */}
        <OrganicSectionTransition
          topColor="#1E4D3B"
          bottomColor="#FAFAF8"
          variant="melt-drip"
          className="hidden md:block"
        />
        <OrganicSectionTransition
          topColor="#E6EFEA"
          bottomColor="#FAFAF8"
          variant="torn-paper"
          className="block md:hidden"
        />

        {/* SECTION 2: Interactive Menu & Real-Pict Showcase */}
        <MenuCatalog />

        {/* Torn-Paper Edge from Menu -> Cerita Tetangga */}
        <OrganicSectionTransition
          topColor="#FAFAF8"
          bottomColor="#E6EFEA"
          variant="torn-paper"
        />

        {/* SECTION 3: Panoramic Memory Collage Carousel */}
        <LivingStories />

        {/* Creamy Melt Drip from Cerita Tetangga -> Merchandise */}
        <OrganicSectionTransition
          topColor="#E6EFEA"
          bottomColor="#2D6A4F"
          variant="melt-drip"
        />

        {/* SECTION 4: Merchandise & Storefront Split */}
        <MerchandiseSplit />

        {/* Soft Wave / Melt from Merchandise -> White Footer */}
        <OrganicSectionTransition
          topColor="#2D6A4F"
          bottomColor="#FFFFFF"
          variant="soft-wave"
        />
      </main>

      {/* SECTION 5: Lokasi Purwokerto & Footer Bersih */}
      <Footer />
    </div>
  );
}
