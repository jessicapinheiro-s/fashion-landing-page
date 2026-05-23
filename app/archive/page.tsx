import Link from "next/link"
import Header from "../components/Header"

const archiveItems = [
    {
        title: "Obsidian Dreams",
        year: "2026",
        image:
            "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1400&auto=format&fit=crop",
    },
    {
        title: "Velvet Saints",
        year: "2025",
        image:
            "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1400&auto=format&fit=crop",
    },
    {
        title: "Chrome Ritual",
        year: "2025",
        image:
            "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1400&auto=format&fit=crop",
    },
    {
        title: "Noir Eclipse",
        year: "2024",
        image:
            "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1400&auto=format&fit=crop",
    },
]

export default function ArchivePage() {
    return (
        <main className="min-h-screen bg-black text-white overflow-hidden">
            <Header/>
            <section className="max-w-11/12 mx-auto space-y-16 px-8 md:px-0wvq py-0 space-y-20">

                <div className=" space-y-6">

                    <p className="uppercase tracking-[0.4em] text-zinc-500 text-xs">
                        Archive
                    </p>

                    <h1 className="text-6xl md:text-8xl font-extralight leading-[0.95]">
                        Fragments
                        <br />
                        Of Fashion
                        <br />
                        History.
                    </h1>

                    <p className="text-zinc-400 text-lg leading-relaxed max-w-2xl">
                        A curated selection of past editorials, runway concepts,
                        luxury campaigns, and timeless visual experiments.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">

                    {archiveItems.map((item, index) => (
                        <div
                            key={index}
                            className="group relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-zinc-900"
                        >

                            <div className="h-[42rem] overflow-hidden">

                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                            </div>

                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

                            <div className="absolute bottom-0 left-0 right-0 p-10">

                                <p className="uppercase tracking-[0.3em] text-zinc-400 text-xs mb-4">
                                    {item.year}
                                </p>

                                <div className="flex items-center justify-between">

                                    <h2 className="text-4xl md:text-5xl font-extralight">
                                        {item.title}
                                    </h2>

                                    <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-xl bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                        ↗
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    )
}