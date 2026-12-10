"use client";

import Reveal from "./Reveal";
import { useReading } from "./reading";

// The heavy top rule fills blue while its section is the one being read, in step with the navigation.
export default function SectionHeading({ id, number, title, lead }: { id: string; number: string; title: string; lead: string }) {
    const { section } = useReading();
    const reading = section === id.replace(/-title$/, "");

    return (
        <Reveal className="relative mb-10 border-t-[3px] border-ink pt-1">
            <span
                aria-hidden
                className={`absolute -top-[3px] left-0 h-[3px] w-full origin-left bg-blue motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${reading ? "scale-x-100" : "scale-x-0"}`}
            />
            <div className="grid gap-3 border-t border-ink pt-5 md:grid-cols-[8rem_1fr_18rem] md:items-baseline md:gap-8">
                <p className="font-mono text-sm text-blue">No. {number}</p>
                <h2 id={id} className="font-display text-4xl tracking-tight sm:text-5xl">{title}</h2>
                <p className="text-soft">{lead}</p>
            </div>
        </Reveal>
    );
}
