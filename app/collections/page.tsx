import Header from "../components/Header"

export default function CollectionsPage () {
    const collections = [
        {
            title: 'Velvet Reign',
            category: 'Winter Collection',
            image:
                'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
        },
        {
            title: 'Noir Mirage',
            category: 'Luxury Tailoring',
            image:
                'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1200&auto=format&fit=crop',
        },
        {
            title: 'Chrome Hearts',
            category: 'Urban Couture',
            image:
                'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop',
        },
    ]
    return (
        <div className="min-h-screen bg-black text-white ">
            <Header />
            <div className="w-full md:max-w-11/12 mx-auto space-y-16 px-8 md:px-16 py-10">
                <div className="space-y-5">
                    <p className="uppercase tracking-[0.4em] text-zinc-500 text-xs">
                        Collections
                    </p>

                    <h1 className="text-5xl md:text-7xl font-extralight leading-tight max-w-4xl">
                        Luxury silhouettes crafted between darkness and elegance.
                    </h1>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {collections.map((item, index) => (
                        <div
                            key={index}
                            className="group overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-900"
                        >
                            <div className="h-[32rem] overflow-hidden">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                            </div>

                            <div className="p-8 space-y-3">
                                <p className="uppercase tracking-[0.3em] text-zinc-500 text-xs">
                                    {item.category}
                                </p>

                                <div className="flex items-center justify-between">
                                    <h2 className="text-3xl font-light">{item.title}</h2>

                                    <span className="text-2xl opacity-0 group-hover:opacity-100 transition-opacity">
                                        ↗
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

