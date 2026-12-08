"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import { LuMinus, LuPlus } from "react-icons/lu";

import { experience, type Role } from "@/data/portfolio";
import { formatRange } from "@/lib/timeline";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function Entry({ role }: { role: Role }) {
    const [open, setOpen] = useState(false);
    const [first, ...rest] = role.points;
    const moreId = `${role.id}-more`;

    return (
        <li id={role.id} className="relative scroll-mt-24 pb-12 pl-8 last:pb-0 md:grid md:grid-cols-[13rem_1fr] md:gap-10 md:pl-10">
            <span aria-hidden className={`absolute left-0 top-1.5 size-[9px] rounded-full border ${role.end ? "border-line-strong bg-ink" : "border-accent bg-accent"}`} />
            <p className="font-mono text-sm tabular-nums text-faint md:pt-0.5">{formatRange(role)}</p>
            <Reveal className="mt-2 md:mt-0">
                <h3 className="text-xl font-medium tracking-tight">{role.role}</h3>
                <p className="mt-1 text-sm text-dim">
                    {role.company}
                    {role.place ? ` · ${role.place}` : ""}
                </p>
                <p className="mt-4 max-w-2xl leading-relaxed text-dim">{first}</p>
                {rest.length > 0 && (
                    <>
                        <ul id={moreId} hidden={!open} className="mt-3 max-w-2xl space-y-3">
                            {rest.map((point) => (
                                <li key={point} className="leading-relaxed text-dim">{point}</li>
                            ))}
                        </ul>
                        <button
                            type="button"
                            aria-expanded={open}
                            aria-controls={moreId}
                            onClick={() => setOpen(!open)}
                            className="mt-1 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent hover:underline"
                        >
                            {open ? <LuMinus aria-hidden /> : <LuPlus aria-hidden />}
                            {open ? "Show less" : `${rest.length} more`}
                            <span className="sr-only"> about {role.company}</span>
                        </button>
                    </>
                )}
                <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technologies">
                    {role.stack.map((item) => (
                        <li key={item} className="tag">{item}</li>
                    ))}
                </ul>
            </Reveal>
        </li>
    );
}

export default function Experience() {
    const list = useRef<HTMLDivElement>(null);
    const reduced = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: list, offset: ["start 70%", "end 70%"] });

    return (
        <section id="experience" aria-labelledby="experience-title" className="border-y border-line bg-surface/40">
            <div className="shell py-24 sm:py-32">
                <SectionHeading id="experience-title" title="Experience" lead="Seven roles since 2017, newest first" />
                <div ref={list} className="relative">
                    <div aria-hidden className="absolute bottom-0 left-1 top-2 w-px bg-line" />
                    <motion.div aria-hidden className="absolute bottom-0 left-1 top-2 w-px origin-top bg-accent" style={{ scaleY: reduced ? 0 : scrollYProgress }} />
                    <ol>
                        {experience.map((role) => (
                            <Entry key={role.id} role={role} />
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}
