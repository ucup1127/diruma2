import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { MenuCatalog } from "@/components/MenuCatalog";
import { LivingStories } from "@/components/LivingStories";
import { MerchandiseSplit } from "@/components/MerchandiseSplit";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#1E4D3B]">
      <Navbar />
      <main className="flex-1 w-full">
        {/* SECTION 1: Full-Bleed Mixed-Media Hero & Interactive Barista */}
        <HeroSection />
        {/* SECTION 2: 50:50 Split-Screen Lini Produk & Menu Interaktif */}
        <MenuCatalog />
        {/* SECTION 3: Carousel Cerita Pengunjung (Gaya Feed Instagram) */}
        <LivingStories />
        {/* SECTION 4: 50:50 Split-Screen Lini Merchandise & Etalase Kedai */}
        <MerchandiseSplit />
      </main>
      {/* SECTION 5: Lokasi Purwokerto & Footer Bersih */}
      <Footer />
    </div>
  );
}
