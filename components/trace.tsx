"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { LuArrowDown, LuX } from "react-icons/lu";

import { experience, projects } from "@/data/portfolio";

// "Tracing": pick a technology anywhere and every related entry on the page is marked.
type Trace = { trace: string | null; setTrace: (tag: string | null) => void };

const Context = createContext<Trace>({ trace: null, setTrace: () => {} });

export const useTrace = () => useContext(Context);

export const countFor = (tag: string) => ({
    roles: experience.filter((role) => role.tags.includes(tag)).length,
    projects: projects.filter((project) => project.tags.includes(tag)).length,
});

export const traceClass = (trace: string | null, tags: string[]) =>
    trace && !tags.includes(trace) ? "opacity-60" : "";

export function TraceProvider({ children }: { children: React.ReactNode }) {
    const [trace, setTrace] = useState<string | null>(null);

    useEffect(() => {
        const clear = (event: KeyboardEvent) => event.key === "Escape" && setTrace(null);
        window.addEventListener("keydown", clear);
        return () => window.removeEventListener("keydown", clear);
    }, []);

    return <Context.Provider value={{ trace, setTrace }}>{children}</Context.Provider>;
}

export function Tag({ tag, onPick }: { tag: string; onPick?: () => void }) {
    const { trace, setTrace } = useTrace();
    const on = trace === tag;
    return (
        <button
            type="button"
            aria-pressed={on}
            title={on ? "Stop tracing" : `Trace ${tag} across the page`}
            onClick={() => {
                setTrace(on ? null : tag);
                onPick?.();
            }}
            className={`relative z-10 min-h-8 border px-2.5 font-mono text-xs transition-colors motion-safe:active:translate-y-px ${on ? "border-blue bg-blue text-card" : "border-rule bg-card text-soft hover:border-blue hover:text-blue"}`}
        >
            {tag}
        </button>
    );
}

export function TraceBar() {
    const { trace, setTrace } = useTrace();
    const count = trace ? countFor(trace) : null;
    const total = count ? count.roles + count.projects : 0;
    const [index, setIndex] = useState(-1);

    useEffect(() => setIndex(-1), [trace]);

    // Walk through the matches in page order: project cards first, then the record.
    const next = () => {
        const hits = document.querySelectorAll<HTMLElement>("[data-match]");
        if (!hits.length) return;
        const at = (index + 1) % hits.length;
        const hit = hits[at];
        setIndex(at);
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        hit.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
        hit.removeAttribute("data-hit");
        void hit.offsetWidth;
        hit.setAttribute("data-hit", "");
        setTimeout(() => hit.removeAttribute("data-hit"), 1400);
    };

    return (
        <div role="status" className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4">
            {trace && count && (
                <div className="rise pointer-events-auto flex items-center gap-3 border border-ink bg-ink py-1 pl-4 pr-1 font-mono text-xs text-card shadow-lift">
                    <span>
                        Tracing <strong className="font-medium">{trace}</strong>
                        <span className="sm:hidden"> · {total} {total === 1 ? "match" : "matches"}</span>
                        <span className="hidden sm:inline">
                            : {count.roles} {count.roles === 1 ? "role" : "roles"}, {count.projects} {count.projects === 1 ? "project" : "projects"}
                        </span>
                    </span>
                    <button type="button" onClick={next} className="flex min-h-11 items-center gap-1.5 border-l border-card/30 px-3 hover:text-paper motion-safe:active:translate-y-px">
                        {index < 0 ? "Next match" : `${index + 1}/${total}`}
                        <LuArrowDown aria-hidden />
                    </button>
                    <button type="button" onClick={() => setTrace(null)} aria-label="Stop tracing" className="flex size-11 shrink-0 items-center justify-center">
                        <LuX aria-hidden />
                    </button>
                </div>
            )}
        </div>
    );
}
