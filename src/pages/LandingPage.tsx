import HeroSection from "../components/HeroSection"
import FeaturesSection from "../components/FeaturesSection"
import WallpaperPreviewSection from "../components/WallpaperPreviewSection"
import HowItWorksSection from "../components/HowItWorksSection"
import Footer from "../components/Footer"
import DownloadSection from "../components/DownloadSection";

export default function LandingPage() {
    return (
        <div className="bg-black text-white">
            <HeroSection />
            <FeaturesSection />
            <WallpaperPreviewSection />
            <HowItWorksSection />
            <DownloadSection />
            <Footer />
            </div>
    )
}
