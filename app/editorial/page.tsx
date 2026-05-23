import Header from "../components/Header"

export default function EditorialPage () {
    const editorials = [
        {
            title: 'Midnight Bloom',
            year: '2026',
            image:
                'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop',
        },
        {
            title: 'The Silent Runway',
            year: '2025',
            image:
                'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop',
        },
    ]

    return (
        <div className="min-h-screen bg-zinc-950 text-white ">
            <Header />
            <div className="w-full md:max-w-11/12 mx-auto space-y-20 px-8 md:px-16 py-10">
                <div className="flex flex-col lg:flex-row justify-between gap-10">
                    <div className="space-y-5 max-w-3xl">
                        <p className="uppercase tracking-[0.4em] text-zinc-500 text-xs">
                            Editorial
                        </p>

                        <h1 className="text-5xl md:text-7xl font-extralight leading-[1]">
                            Stories whispered through fabric and shadow.
                        </h1>
                    </div>

                    <p className="max-w-md text-zinc-400 leading-relaxed text-lg">
                        Every editorial project blends cinematic storytelling, luxury
                        aesthetics, and raw emotional atmosphere inspired by classic fashion
                        magazines.
                    </p>
                </div>

                <div className="space-y-10">
                    {editorials.map((item, index) => (
                        <div
                            key={index}
                            className="grid lg:grid-cols-2 gap-10 items-center border-b border-white/10 pb-10"
                        >
                            <div className="overflow-hidden rounded-[2rem] border border-white/10">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-[26rem] object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>

                            <div className="space-y-5">
                                <p className="uppercase tracking-[0.3em] text-zinc-500 text-xs">
                                    {item.year} Editorial
                                </p>

                                <h2 className="text-4xl md:text-5xl font-extralight leading-tight">
                                    {item.title}
                                </h2>

                                <p className="text-zinc-400 leading-relaxed text-lg max-w-xl">
                                    A visual narrative balancing brutalist fashion photography,
                                    avant-garde composition, and timeless couture elegance.
                                </p>

                                <button className="px-8 py-4 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 transition-colors">
                                    Read Story
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}