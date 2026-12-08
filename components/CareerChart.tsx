"use client";

import { bars, formatRange, years } from "@/lib/timeline";
import { traceClass, useTrace } from "./trace";

export default function CareerChart() {
    const { trace } = useTrace();

    return (
        <figure className="index-card">
            <figcaption className="flex items-baseline justify-between gap-4 border-b border-ink px-4 py-2">
                <span className="font-mono text-xs">Fig. 1: Career, 2017 – 2026</span>
                <span className="label shrink-0">Select a bar</span>
            </figcaption>
            <div className="graph px-4 py-3">
                <ul>
                    {bars.map(({ role, left, width }, i) => (
                        <li key={role.id} className={`transition-opacity ${traceClass(trace, role.tags)}`}>
                            <a href={`#${role.id}`} className="group grid min-h-11 grid-cols-[6.5rem_1fr] items-center gap-2">
                                <span className="truncate font-mono text-xs group-hover:text-blue">{role.short}</span>
                                <span className="relative block h-4">
                                    <span
                                        className={`draw absolute inset-y-0 border border-ink ${role.end ? "bg-blue" : "bg-red"} transition-transform group-hover:-translate-y-0.5`}
                                        style={{ left: `${left * 100}%`, width: `${width * 100}%`, animationDelay: `${250 + i * 110}ms` }}
                                    />
                                </span>
                                <span className="sr-only">
                                    {role.role}, {role.company}, {formatRange(role)}
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
                <div aria-hidden className="grid grid-cols-[6.5rem_1fr] gap-2">
                    <span />
                    <span className="grid grid-cols-10 border-t border-ink pt-1 font-mono text-[10px] text-muted">
                        {years.map((year, i) => (
                            <span key={year} className="border-l border-rule pl-0.5">
                                <span className={i % 2 ? "hidden sm:inline" : ""}>’{String(year).slice(2)}</span>
                            </span>
                        ))}
                    </span>
                </div>
            </div>
        </figure>
    );
}
