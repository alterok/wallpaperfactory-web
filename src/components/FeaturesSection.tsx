const features = [
    {
        title: "AI-Generated Wallpapers",
        description:
            "Fresh, unique wallpapers generated using modern AI pipelines."
    },
    {
        title: "High Resolution",
        description:
            "Optimized for AMOLED and high-density Android displays."
    },
    {
        title: "Minimal & Clean",
        description:
            "No clutter. Just wallpapers that elevate your screen."
    },
    {
        title: "Smart Categories",
        description:
            "Curated collections that update regularly."
    }
]

export default function FeaturesSection() {
    return (
        <section className="py-24 px-6 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-16">
                Why WallpaperFactory?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {features.map((f, i) => (
                    <div
                        key={i}
                        className="p-8 rounded-2xl bg-gray-900 border border-gray-800"
                    >
                        <h3 className="text-xl font-semibold mb-3">
                            {f.title}
                        </h3>
                        <p className="text-gray-400">
                            {f.description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    )
}
