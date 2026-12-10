"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

import { experience, sections } from "@/data/portfolio";

// One place that knows what is being read, hovered or jumped to.
// The header, the chart, the record and the section headings all read from it,
// so there is a single scroll measurement on the whole page.
type Reading = {
    section: string; // section being read, "" on the cover
    readingId: string | null; // record entry being read
    hoverId: string | null; // record entry pointed at, from the chart or the record
    jumpId: string | null; // record entry being scrolled to
    flashId: string | null; // record entry that was just reached
    link: (id: string) => {
        onPointerEnter: (event: React.PointerEvent) => void;
        onPointerLeave: () => void;
        onFocus: () => void;
        onBlur: () => void;
    };
};

const Context = createContext<Reading>({
    section: "",
    readingId: null,
    hoverId: null,
    jumpId: null,
    flashId: null,
    link: () => ({ onPointerEnter: () => {}, onPointerLeave: () => {}, onFocus: () => {}, onBlur: () => {} }),
});

export const useReading = () => useContext(Context);

export function ReadingProvider({ children }: { children: React.ReactNode }) {
    const [place, setPlace] = useState<{ section: string; readingId: string | null }>({ section: "", readingId: null });
    const [hoverId, setHoverId] = useState<string | null>(null);
    const [jumpId, setJumpId] = useState<string | null>(null);
    const [flashId, setFlashId] = useState<string | null>(null);

    // The one scroll measurement.
    useEffect(() => {
        let frame = 0;
        const measure = () => {
            frame = 0;
            const line = window.innerHeight * 0.45;
            const passed = (id: string) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= line;
            const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
            const section = atEnd ? "contact" : [...sections].reverse().find((item) => passed(item.id))?.id ?? "";
            // Entries are listed newest first, so the last one passed is the one being read.
            const readingId = section === "record" ? [...experience].reverse().find((role) => passed(role.id))?.id ?? null : null;
            setPlace((last) => (last.section === section && last.readingId === readingId ? last : { section, readingId }));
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

    // A link to a record entry sets the year straight away, then marks the entry when the scroll arrives.
    useEffect(() => {
        let timer = 0;
        let flashTimer = 0;
        let finish: (() => void) | null = null;

        const release = () => {
            window.removeEventListener("scrollend", release);
            clearTimeout(timer);
            finish?.();
            finish = null;
        };

        const onClick = (event: MouseEvent) => {
            const id = (event.target as Element).closest?.('a[href^="#"]')?.getAttribute("href")?.slice(1);
            if (!id || !experience.some((role) => role.id === id)) return;
            release();
            clearTimeout(flashTimer);
            setFlashId(null);
            setJumpId(id);
            finish = () => {
                setJumpId(null);
                setFlashId(id);
                flashTimer = window.setTimeout(() => setFlashId(null), 1400);
            };
            window.addEventListener("scrollend", release, { once: true });
            // Browsers without scrollend, or a target already in view.
            timer = window.setTimeout(release, "onscrollend" in window ? 1800 : 1200);
        };

        document.addEventListener("click", onClick);
        return () => {
            document.removeEventListener("click", onClick);
            window.removeEventListener("scrollend", release);
            clearTimeout(timer);
            clearTimeout(flashTimer);
        };
    }, []);

    const value = useMemo<Reading>(
        () => ({
            ...place,
            hoverId,
            jumpId,
            flashId,
            link: (id) => ({
                // Touch has no hover, so only a mouse or pen points at things.
                onPointerEnter: (event) => event.pointerType !== "touch" && setHoverId(id),
                onPointerLeave: () => setHoverId((current) => (current === id ? null : current)),
                onFocus: () => setHoverId(id),
                onBlur: () => setHoverId((current) => (current === id ? null : current)),
            }),
        }),
        [place, hoverId, jumpId, flashId],
    );

    return <Context.Provider value={value}>{children}</Context.Provider>;
}
