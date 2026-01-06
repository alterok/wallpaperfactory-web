export default function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center justify-center text-center px-6">
            {/* Background Placeholder */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black" />

            <div className="relative z-10 max-w-3xl">
                <h1 className="text-5xl md:text-6xl font-bold mb-6">
                    WallpaperFactory
                </h1>

                <p className="text-lg md:text-xl text-gray-300 mb-8">
                    Premium AI-generated wallpapers crafted for a clean,
                    modern Android experience.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="bg-white text-black px-6 py-3 rounded-lg font-medium">
                        Download on Play Store
                    </button>
                    <button className="border border-white px-6 py-3 rounded-lg">
                        Explore Features
                    </button>
                </div>
            </div>
        </section>
    )
}
