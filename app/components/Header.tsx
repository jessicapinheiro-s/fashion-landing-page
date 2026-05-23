'use client';
import { TextAlignJustify } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
    const [isOpenMenu, setIsOpenMenu] = useState<Boolean>(false);
    const menu = [
        {
            name: "Home",
            url: "/"
        },
        {
            name: "Collections",
            url: "/collections"
        },
        {
            name: "Editorial",
            url: "/editorial"
        },
        {
            name: "Archive",
            url: "/archive"
        },
        {
            name: "Contact",
            url: "/contact"
        }
    ];

    return (
        <>
            <header className="sticky top-0 z-50 backdrop-blur-2xl bg-black/40 border-b border-white/10">
                <div className="w-full md:w-11/12 mx-auto flex items-center justify-between px-8 md:px-16 py-8">

                    <Link
                        href="/"
                        className="tracking-[0.5em] text-sm uppercase font-light hover:opacity-80 transition-opacity"
                    >
                        Atelier Noir
                    </Link>

                    <TextAlignJustify
                        size={25}
                        className="md:hidden"
                        onClick={() => setIsOpenMenu(!isOpenMenu)}
                    />
                    <nav className="hidden md:flex items-center gap-10 text-sm uppercase tracking-[0.2em] text-zinc-300">
                        {
                            menu.map((menuItem, index) => (
                                <Link
                                    key={index.toString().concat(menuItem.name)}
                                    href={menuItem.url}
                                    className="transition-all duration-300 hover:text-white hover:tracking-[0.45em]"
                                >
                                    {menuItem.name}
                                </Link>
                            ))
                        }
                    </nav>


                </div>
            </header>
            {
                isOpenMenu && (
                    <div className="min-h-screen fixed inset-0 z-9999 bg-black/95 backdrop-blur-sm">
                        <div className="flex h-full flex-col items-center justify-center px-8">
                            <nav className="flex flex-col items-center gap-8 text-sm uppercase tracking-[0.35em] text-zinc-300">
                                {
                                    menu.map((menuItem, index) => (
                                        <Link
                                            key={index.toString().concat(menuItem.name)}
                                            href={menuItem.url}
                                            className="transition-all duration-300 hover:text-white hover:tracking-[0.45em]"
                                        >
                                            {menuItem.name}
                                        </Link>
                                    ))
                                }
                            </nav>
                        </div>
                    </div>
                )
            }
        </>
    )
}