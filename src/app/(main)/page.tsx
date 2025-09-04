import HeroSection from "@/components/sections/HeroSection";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import CollectionsGrid from "@/components/sections/CollectionsGrid";
import Testimonials from "@/components/sections/Testimonials";
import Newsletter from "@/components/sections/Newsletter";

export default function Home() {
    return (
        <main className="space-y-20 pb-20">
            <HeroSection />
            <FeaturedProducts />
            <CollectionsGrid />
            <Testimonials />
            <Newsletter />
        </main>
    );
}
