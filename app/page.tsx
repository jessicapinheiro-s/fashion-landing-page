import Image from "next/image";
import Header from "./components/Header";


export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden font-sans">
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10rem] left-[-10rem] w-[30rem] h-[30rem] bg-white/10 blur-3xl rounded-full" />
        <div className="absolute bottom-[-12rem] right-[-8rem] w-[35rem] h-[35rem] bg-zinc-500/10 blur-3xl rounded-full" />
      </div>

      <Header />

      {/* Hero */}
      <div className="md:max-w-11/12 w-full mx-auto space-y-16 px-8 md:px-0 py-0">
        <section className="relative z-10 grid lg:grid-cols-2 min-h-[90vh] items-center px-0 md:px-16 md:py-16 py-10 gap-16">
          <div className="space-y-10 max-w-2xl">
            <div className="inline-flex items-center gap-3 border border-white/10 rounded-full px-5 py-2 text-xs uppercase tracking-[0.3em] text-zinc-400 bg-white/5 backdrop-blur-xl">
              New Season — 2026
            </div>

            <div className="space-y-6">
              <h1 className="text-6xl md:text-8xl leading-[0.9] font-extralight tracking-tight">
                Fashion
                <br />
                Beyond
                <br />
                The Noise.
              </h1>

              <p className="text-zinc-400 text-lg leading-relaxed max-w-xl">
                A cinematic portfolio experience inspired by luxury editorials,
                brutalist layouts, and timeless haute couture aesthetics.
              </p>
            </div>

            <div className="flex flex-wrap gap-5 pt-4">
              <button className="px-8 py-4 rounded-full bg-white text-black font-medium hover:scale-105 transition-transform duration-300">
                Explore Collection
              </button>

              <button className="px-8 py-4 rounded-full border border-white/15 bg-white/5 backdrop-blur-xl hover:bg-white/10 transition-colors duration-300">
                Watch Campaign
              </button>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full md:w-[32rem] h-[34rem] md:h-[46rem] rounded-[3rem] overflow-hidden border border-white/10 bg-zinc-900 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1400&auto=format&fit=crop"
                alt="Fashion model"
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-8 flex items-end justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-zinc-400">
                    Editorial
                  </p>
                  <h2 className="text-3xl font-light mt-2">Midnight Echo</h2>
                </div>

                <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-xl bg-white/5 hover:rotate-45 transition-transform duration-300 cursor-pointer">
                  ↗
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Cards */}
        <section className="relative z-10 px-0 md:px-16 md:pb-28">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Runway Stories',
                image:
                  'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop',
              },
              {
                title: 'Luxury Minimalism',
                image:
                  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
              },
              {
                title: 'Dark Romance',
                image:
                  'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-900/60 backdrop-blur-xl"
              >
                <div className="h-[28rem] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-8 flex items-center justify-between">
                  <h3 className="text-2xl font-light">{item.title}</h3>

                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-2xl">
                    →
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quote Section */}
        <section className="relative z-10 px-0 md:px-16 py-28 border-y border-white/10 bg-white/2 backdrop-blur-xl">
          <div className="max-w-5xl mx-auto text-center space-y-10">
            <p className="uppercase tracking-[0.4em] text-zinc-500 text-xs">
              Manifesto
            </p>

            <h2 className="text-4xl md:text-6xl font-extralight leading-tight">
              “Style fades into trends.
              <br />
              Elegance survives the century.”
            </h2>

            <p className="text-zinc-500 uppercase tracking-[0.3em] text-sm">
              — Creative Direction Studio
            </p>
          </div>
        </section>

      </div>
      {/* Footer */}
      <footer className="relative z-10 px-0 md:px-16 py-10 flex flex-col md:flex-row gap-6 items-center justify-between text-zinc-500 text-sm uppercase tracking-[0.2em]">
        <p>© 2026 Atelier Noir</p>

        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">
            Instagram
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Behance
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Dribbble
          </a>
        </div>
      </footer>
    </div>
  )




}
