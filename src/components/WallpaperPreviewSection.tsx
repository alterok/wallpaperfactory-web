const placeholders = Array.from({ length: 8 })

export default function WallpaperPreviewSection() {
    return (
        <section className="py-24 px-6 bg-gray-950">
            <h2 className="text-3xl font-bold text-center mb-16">
                Preview Wallpapers
            </h2>

            <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
                {placeholders.map((_, i) => (
                    <div
                        key={i}
                        className="aspect-[9/16] rounded-xl bg-gradient-to-br from-gray-800 to-gray-700"
                    />
                ))}
            </div>
        </section>
    )
}
