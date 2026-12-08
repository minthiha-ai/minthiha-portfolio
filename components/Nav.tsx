"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { LuMenu, LuX } from "react-icons/lu";

import { navItems, profile } from "@/data/portfolio";

export default function Nav() {
    const [active, setActive] = useState("");
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const update = () => {
            const line = window.innerHeight * 0.4;
            const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
            let current = "";
            for (const { id } of navItems) {
                const node = document.getElementById(id);
                if (node && node.getBoundingClientRect().top <= line) current = id;
            }
            setActive(atEnd ? navItems[navItems.length - 1].id : current);
        };
        update();
        window.addEventListener("scroll", update, { passive: true });
        return () => window.removeEventListener("scroll", update);
    }, []);

    useEffect(() => {
        if (!open) return;
        const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", close);
        return () => window.removeEventListener("keydown", close);
    }, [open]);

    return (
        <MotionConfig reducedMotion="user">
            <header className="sticky top-0 z-50 border-b border-line bg-ink/90 backdrop-blur">
                <nav className="shell flex h-16 items-center justify-between" aria-label="Main">
                    <a href="#main" className="flex min-h-11 items-center gap-3 font-medium">
                        <Image src="/work/logo.webp" alt="" width={43} height={28} />
                        {profile.name}
                    </a>

                    <ul className="hidden gap-1 sm:flex">
                        {navItems.map((item) => (
                            <li key={item.id}>
                                <a
                                    href={`#${item.id}`}
                                    aria-current={active === item.id ? "true" : undefined}
                                    className={`relative flex min-h-11 items-center px-3 text-sm transition-colors ${active === item.id ? "text-fg" : "text-dim hover:text-fg"}`}
                                >
                                    {item.label}
                                    {active === item.id && (
                                        <motion.span layoutId="nav-marker" className="absolute inset-x-3 bottom-1 h-px bg-accent" />
                                    )}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <button
                        type="button"
                        className="-mr-2 flex size-11 items-center justify-center sm:hidden"
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        aria-label={open ? "Close menu" : "Open menu"}
                        onClick={() => setOpen(!open)}
                    >
                        {open ? <LuX size={20} aria-hidden /> : <LuMenu size={20} aria-hidden />}
                    </button>
                </nav>

                {open && (
                    <ul id="mobile-menu" className="shell border-t border-line py-2 sm:hidden">
                        {navItems.map((item) => (
                            <li key={item.id}>
                                <a href={`#${item.id}`} onClick={() => setOpen(false)} className="flex min-h-12 items-center text-dim">
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                )}
            </header>
        </MotionConfig>
    );
}
