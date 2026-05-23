import { Mail } from "lucide-react"
import Header from "../components/Header"
import { FaInstagram } from "react-icons/fa";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-black text-white overflow-hidden">
            <Header />
            <section className="w-full md:max-w-11/12 mx-auto md:space-y-16 px-8 md:px-16 py-10 grid lg:grid-cols-2 gap-10 md:gap-20 items-center">
                <div className="space-y-8">
                    <p className="uppercase tracking-[0.4em] text-zinc-500 text-xs">
                        Contact
                    </p>

                    <h1 className="text-6xl md:text-8xl font-extralight leading-[0.95]">
                        Let’s
                        <br />
                        Create
                        <br />
                        Something
                        <br />
                        Timeless.
                    </h1>

                    <p className="text-zinc-400 text-lg leading-relaxed max-w-xl">
                        For collaborations, campaigns, creative direction,
                        editorials, and luxury fashion partnerships.
                    </p>

                    <div className="space-y-4 text-zinc-300">

                        <div>

                            <p className="uppercase tracking-[0.3em] text-xs text-zinc-500 mb-2">
                                Email
                            </p>

                            <span className="flex flex-row items-start justify-start gap-1">
                                <Mail size={20} />
                                <p><a href="mailto:contato@gmail.com">contact@ateliernoir.com</a></p>
                            </span>

                        </div>

                        <div>
                            <p className="uppercase tracking-[0.3em] text-xs text-zinc-500 mb-2">
                                Instagram
                            </p>
                            <span className="flex flex-row items-start justify-start gap-1">
                                <FaInstagram className="text-xl"/>
                                <p>
                                   <a href="https://www.instagram.com/" >ateliernoir</a>
                                </p>
                            </span>
                        </div>
                    </div>
                </div>

                <div className="border border-white/10 rounded-4xl p-10 bg-white/3 backdrop-blur-2xl">

                    <form className="space-y-6">

                        <div className="space-y-2">
                            <label className="text-sm uppercase tracking-[0.2em] text-zinc-500">
                                Name
                            </label>

                            <input
                                type="text"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-white/30 transition-colors"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm uppercase tracking-[0.2em] text-zinc-500">
                                Email
                            </label>

                            <input
                                type="email"
                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-white/30 transition-colors"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm uppercase tracking-[0.2em] text-zinc-500">
                                Message
                            </label>

                            <textarea
                                rows={6}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none resize-none focus:border-white/30 transition-colors"
                            />
                        </div>

                        <button
                            className="w-full py-4 rounded-full bg-white text-black font-medium hover:scale-[1.02] transition-transform"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </section>
        </main>
    )
}