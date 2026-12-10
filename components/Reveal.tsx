"use client";

import { useEffect, useRef, useState } from "react";

// One observer for every reveal on the page.
const waiting = new WeakMap<Element, () => void>();
let observer: IntersectionObserver | null = null;

function watch(node: Element, onReveal: () => void) {
    observer ??= new IntersectionObserver(
        (entries) => {
            for (const entry of entries) {
                if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
                    waiting.get(entry.target)?.();
                    unwatch(entry.target);
                }
            }
        },
        { rootMargin: "0px 0px -8% 0px" },
    );
    waiting.set(node, onReveal);
    observer.observe(node);
}

function unwatch(node: Element) {
    waiting.delete(node);
    observer?.unobserve(node);
}

// Content is visible in the static HTML. Only elements below the fold are hidden, after hydration.
export default function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const [hidden, setHidden] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (!node || node.getBoundingClientRect().top < window.innerHeight) return;
        setHidden(true);
        watch(node, () => setHidden(false));
        return () => unwatch(node);
    }, []);

    return (
        <div ref={ref} data-hidden={hidden} className={`reveal ${className}`}>
            {children}
        </div>
    );
}
