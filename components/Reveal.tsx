"use client";

import { useEffect, useRef, useState } from "react";

// Content is visible in the static HTML. Only elements below the fold are hidden, after hydration.
export default function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const [hidden, setHidden] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (!node || node.getBoundingClientRect().top < window.innerHeight) return;
        setHidden(true);
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
                    setHidden(false);
                    observer.disconnect();
                }
            },
            { rootMargin: "0px 0px -8% 0px" },
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={ref} data-hidden={hidden} className={`reveal ${className}`}>
            {children}
        </div>
    );
}
