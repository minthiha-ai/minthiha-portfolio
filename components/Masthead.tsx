"use client";

import Image from "next/image";

import { experience, profile, sections } from "@/data/portfolio";
import { LATEST_YEAR } from "@/lib/timeline";
import { useReading } from "./reading";

// Mechanical counter: each digit is a column of 0-9 moved with transform.
function Counter({ value, preview }: { value: number; preview: boolean }) {
    return (
        <span aria-hidden className={`flex h-[22px] items-start overflow-hidden border bg-card px-1 font-mono text-sm leading-5 tabular-nums transition-colors duration-200 ${preview ? "border-blue text-blue" : "border-ink"}`}>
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
    const { section, readingId, hoverId, jumpId } = useReading();

    // The year follows what is pointed at, then what is being scrolled to, then what is being read.
    const pointed = hoverId ?? jumpId;
    const role = experience.find((item) => item.id === (pointed ?? readingId));
    const year = role ? Number(role.start.slice(0, 4)) : LATEST_YEAR;
    const active = section;

    return (
        <header className="sticky top-0 z-50 border-b border-ink bg-paper">
            <div className="shell flex flex-wrap items-center justify-between gap-x-4 sm:h-16 sm:flex-nowrap">
                <a href="#main" className="flex min-h-12 items-center gap-3 font-display text-lg">
                    <Image src="/work/logo.webp" alt="" width={37} height={24} />
                    {profile.name}
                </a>

                <p className="flex items-center gap-2 sm:order-last">
                    <span className="label">Year</span>
                    <Counter value={year} preview={Boolean(pointed)} />
                </p>

                <nav aria-label="Main" className="-mx-5 w-[calc(100%+2.5rem)] border-t border-rule sm:mx-0 sm:ml-auto sm:w-auto sm:border-0">
                    <ul className="grid grid-cols-4 sm:flex">
                        {sections.map((section) => (
                            <li key={section.id}>
                                <a
                                    href={`#${section.id}`}
                                    aria-current={active === section.id ? "true" : undefined}
                                    className={`flex min-h-11 items-center justify-center gap-1.5 px-3 font-mono text-xs transition-colors active:bg-rule sm:text-sm ${active === section.id ? "bg-ink text-card active:bg-ink" : "text-soft hover:text-blue"}`}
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
