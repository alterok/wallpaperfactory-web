const steps = [
    "Install the WallpaperFactory app",
    "Browse curated AI wallpapers",
    "Apply instantly to your screen"
]

export default function HowItWorksSection() {
    return (
        <section className="py-24 px-6 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-16">
                How It Works
            </h2>

            <div className="space-y-8">
                {steps.map((step, i) => (
                    <div
                        key={i}
                        className="flex items-start gap-4"
                    >
                        <div className="w-8 h-8 flex items-center justify-center rounded-full bg-white text-black font-bold">
                            {i + 1}
                        </div>
                        <p className="text-lg text-gray-300">
                            {step}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    )
}
