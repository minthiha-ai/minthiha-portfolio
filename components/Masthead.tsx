"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { experience, profile, sections } from "@/data/portfolio";
import { LATEST_YEAR } from "@/lib/timeline";

// Mechanical counter: each digit is a column of 0-9 moved with transform.
function Counter({ value }: { value: number }) {
    return (
        <span aria-hidden className="flex h-[22px] items-start overflow-hidden border border-ink bg-card px-1 font-mono text-sm leading-5 tabular-nums">
            {String(value).split("").map((digit, i) => (
                <span key={i} className="digit flex flex-col" style={{ transform: `translateY(-${Number(digit) * 10}%)` }}>
                    {Array.from({ length: 10 }, (_, n) => (
                        <span key={n}>{n}</span>
                    ))}
                </span>
            ))}
        </span>
    );
}

export default function Masthead() {
    const [active, setActive] = useState("");
    const [year, setYear] = useState(LATEST_YEAR);

    // The section being read, and the year of the record entry being read.
    useEffect(() => {
        let frame = 0;
        const measure = () => {
            frame = 0;
            const line = window.innerHeight * 0.45;
            const passed = (id: string) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line;
            const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
            const current = atEnd ? "contact" : [...sections].reverse().find((section) => passed(section.id))?.id ?? "";
            setActive(current);
            // Entries are listed newest first, so the last one passed is the one being read.
            const reading = current === "record" ? [...experience].reverse().find((role) => passed(role.id)) : undefined;
            setYear(reading ? Number(reading.start.slice(0, 4)) : LATEST_YEAR);
        };
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(measure);
        };
        measure();
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
        };
    }, []);

    return (
        <header className="sticky top-0 z-50 border-b border-ink bg-paper">
            <div className="shell flex flex-wrap items-center justify-between gap-x-4 sm:h-16 sm:flex-nowrap">
                <a href="#main" className="flex min-h-12 items-center gap-3 font-display text-lg">
                    <Image src="/work/logo.webp" alt="" width={37} height={24} />
                    {profile.name}
                </a>

                <p className="flex items-center gap-2 sm:order-last">
                    <span className="label">Year</span>
                    <Counter value={year} />
                </p>

                <nav aria-label="Main" className="-mx-5 w-[calc(100%+2.5rem)] border-t border-rule sm:mx-0 sm:ml-auto sm:w-auto sm:border-0">
                    <ul className="grid grid-cols-4 sm:flex">
                        {sections.map((section) => (
                            <li key={section.id}>
                                <a
                                    href={`#${section.id}`}
                                    aria-current={active === section.id ? "true" : undefined}
                                    className={`flex min-h-11 items-center justify-center gap-1.5 px-3 font-mono text-xs transition-colors sm:text-sm ${active === section.id ? "bg-ink text-card" : "text-soft hover:text-blue"}`}
                                >
                                    <span className={active === section.id ? "" : "text-muted"}>{section.number}</span>
                                    {section.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
            <div aria-hidden className="progress absolute inset-x-0 -bottom-[3px] h-[3px] bg-blue" />
        </header>
    );
}
