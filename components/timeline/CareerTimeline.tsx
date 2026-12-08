"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { LuPause, LuPlay } from "react-icons/lu";

import { tracks } from "@/data/portfolio";
import { formatIndex, formatRange, rolesAt, totalMonths, yearMarks } from "@/lib/timeline";
import TimelineFlat from "./TimelineFlat";

// three.js is only downloaded on screens that will actually draw it.
const TimelineScene = dynamic(() => import("./TimelineScene"), { ssr: false });

const last = totalMonths - 1;

function supportsWebGL() {
    try {
        return Boolean(document.createElement("canvas").getContext("webgl2"));
    } catch {
        return false;
    }
}

export default function CareerTimeline() {
    const ref = useRef<HTMLElement>(null);
    const [month, setMonth] = useState(last);
    const [playing, setPlaying] = useState(false);
    const [visible, setVisible] = useState(true);
    const [use3d, setUse3d] = useState(false);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const wide = window.matchMedia("(min-width: 768px)");
        const webgl = supportsWebGL();
        const update = () => {
            setUse3d(webgl && wide.matches && !motion.matches);
            setPlaying(!motion.matches);
        };
        update();
        motion.addEventListener("change", update);
        wide.addEventListener("change", update);
        return () => {
            motion.removeEventListener("change", update);
            wide.removeEventListener("change", update);
        };
    }, []);

    useEffect(() => {
        const node = ref.current;
        if (!node) return;
        let onScreen = true;
        const update = () => setVisible(onScreen && !document.hidden);
        const observer = new IntersectionObserver(([entry]) => {
            onScreen = entry.isIntersecting;
            update();
        });
        observer.observe(node);
        document.addEventListener("visibilitychange", update);
        return () => {
            observer.disconnect();
            document.removeEventListener("visibilitychange", update);
        };
    }, []);

    useEffect(() => {
        if (!playing || !visible) return;
        const timer = window.setInterval(() => setMonth((value) => (value >= last ? 0 : value + 1)), 160);
        return () => window.clearInterval(timer);
    }, [playing, visible]);

    const scrub = useCallback((value: number) => {
        setPlaying(false);
        setMonth(Math.min(last, Math.max(0, Math.round(value))));
    }, []);

    const handleReady = useCallback(() => setReady(true), []);

    const current = rolesAt(month);

    return (
        <figure ref={ref} className="overflow-hidden rounded-2xl border border-line bg-surface">
            <figcaption className="flex items-center justify-between border-b border-line px-4 py-2">
                <span className="truncate font-mono text-xs text-faint">career · 2017 – 2026</span>
                <span className="flex shrink-0 items-center gap-2">
                    <span className="font-mono text-xs tabular-nums text-accent">{formatIndex(month)}</span>
                    <button
                        type="button"
                        onClick={() => setPlaying(!playing)}
                        aria-label={playing ? "Pause timeline" : "Play timeline"}
                        className="flex size-11 items-center justify-center text-dim transition-colors hover:text-fg"
                    >
                        {playing ? <LuPause aria-hidden /> : <LuPlay aria-hidden />}
                    </button>
                </span>
            </figcaption>

            <div className="relative h-56 sm:h-72" aria-hidden>
                {(!use3d || !ready) && <TimelineFlat month={month} onScrub={scrub} />}
                {use3d && ready && (
                    <p className="absolute bottom-2 left-4 font-mono text-[11px] text-faint">Back to front: {tracks.map((track) => track.label).join(" · ")}</p>
                )}
                {use3d && (
                    <div className={`absolute inset-0 transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}>
                        <TimelineScene month={month} active={visible} onScrub={scrub} onReady={handleReady} />
                    </div>
                )}
            </div>

            <div className="border-t border-line px-4 pb-3 pt-1">
                <input
                    type="range"
                    min={0}
                    max={last}
                    value={month}
                    onChange={(event) => scrub(Number(event.target.value))}
                    aria-label="Scrub career timeline"
                    aria-valuetext={`${formatIndex(month)}: ${current.map((clip) => `${clip.role.role}, ${clip.role.company}`).join("; ") || "no role in this period"}`}
                    className="h-11 w-full cursor-ew-resize accent-accent"
                />
                <div className="relative h-4 font-mono text-[11px] text-faint" aria-hidden>
                    {yearMarks.map(({ year, at }, i) => (
                        <span key={year} className={`absolute -translate-x-1/2 ${i % 2 ? "hidden sm:inline" : ""}`} style={{ left: `${at * 100}%` }}>
                            {year}
                        </span>
                    ))}
                </div>
                <ul className="mt-3 min-h-[9.5rem] space-y-1 border-t border-line pt-2 sm:min-h-[7.25rem]">
                    {current.length === 0 && <li className="text-sm text-faint">No role in this period</li>}
                    {current.map(({ role }) => (
                        <li key={role.id} className="text-sm">
                            <a href={`#${role.id}`} className="flex min-h-11 flex-col justify-center font-medium hover:text-accent">
                                <span>{role.role}, {role.company}</span>
                                <span className="font-mono text-xs font-normal text-faint">{formatRange(role)}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </figure>
    );
}
