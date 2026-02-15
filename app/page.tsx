// app/page.tsx (updated with dynamic routing)
import Link from "next/link";
import HeroSection from "./components/HeroSection";
import TrustBadges from "./components/TrustBadges";
import FeaturedCategories from "./components/FeaturedCategories";
import NewArrivals from "./components/NewArrivals";
import PromotionalBanner from "./components/PromotionalBanner";
import NewsletterSection from "./components/NewsletterSection";

export default function Home() {
  return (
    <>
      <main className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-4 sm:py-5 md:py-6 space-y-8 sm:space-y-10 md:space-y-12">
        <HeroSection />
        <TrustBadges />
        <FeaturedCategories />
        <NewArrivals />
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
          <PromotionalBanner variant="gaming" />
          <PromotionalBanner variant="audio" />
        </section>
        <NewsletterSection />
      </main>
    </>
  );
}
