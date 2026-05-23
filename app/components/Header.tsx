import Link from "next/link";

export default function Header() {
    return (
        <header className="sticky top-0 z-50 backdrop-blur-2xl bg-black/40 border-b border-white/10">
            <div className="w-11/12 mx-auto flex items-center justify-between px-8 md:px-16 py-8">

                <Link
                    href="/"
                    className="tracking-[0.5em] text-sm uppercase font-light hover:opacity-80 transition-opacity"
                >
                    Atelier Noir
                </Link>

                <nav className="hidden md:flex items-center gap-10 text-sm uppercase tracking-[0.2em] text-zinc-300">

                    <Link
                        href="/"
                        className="hover:text-white transition-colors duration-300"
                    >
                        Home
                    </Link>

                    <Link
                        href="/collections"
                        className="hover:text-white transition-colors duration-300"
                    >
                        Collections
                    </Link>

                    <Link
                        href="/editorial"
                        className="hover:text-white transition-colors duration-300"
                    >
                        Editorial
                    </Link>

                    <Link
                        href="/archive"
                        className="hover:text-white transition-colors duration-300"
                    >
                        Archive
                    </Link>

                    <Link
                        href="/contact"
                        className="hover:text-white transition-colors duration-300"
                    >
                        Contact
                    </Link>
                </nav>
            </div>
        </header>
    )
}