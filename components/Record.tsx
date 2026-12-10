"use client";

import { experience, projects } from "@/data/portfolio";
import { formatRange } from "@/lib/timeline";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { useReading } from "./reading";
import { Tag, traceClass, useTrace } from "./trace";

export default function Record() {
    const { trace } = useTrace();
    const { hoverId, flashId, link } = useReading();

    return (
        <section id="record" aria-labelledby="record-title" className="shell py-20 sm:py-28">
            <SectionHeading id="record-title" number="02" title="Record" lead="Seven entries since 2017, newest first. The year above follows your reading." />
            <ol>
                {experience.map((role) => {
                    const related = projects.filter((project) => project.roleId === role.id);
                    return (
                        <li key={role.id} id={role.id} {...link(role.id)} data-match={trace && role.tags.includes(trace) ? "" : undefined} className={`grid gap-4 py-6 motion-safe:transition-opacity motion-safe:duration-300 md:grid-cols-[8rem_1fr] md:gap-8 ${traceClass(trace, role.tags)}`}>
                            <div className="md:sticky md:top-24 md:self-start">
                                <p className="font-display text-4xl leading-none">{role.start.slice(0, 4)}</p>
                                <p className="label mt-2">{formatRange(role)}</p>
                                {!role.end && (
                                    <p className="mt-3 inline-block -rotate-3 border-2 border-red px-2 py-0.5 font-mono text-xs font-medium text-red">Current</p>
                                )}
                            </div>
                            <Reveal>
                                <div data-flash={flashId === role.id ? "" : undefined} className={`record-body index-card p-5 motion-safe:transition-[box-shadow,border-color] motion-safe:duration-300 sm:p-7 ${hoverId === role.id ? "!border-blue shadow-lift" : ""} ${trace && role.tags.includes(trace) ? "!border-blue ring-1 ring-blue" : ""}`}>
                                    <h3 className="font-display text-2xl leading-tight sm:text-3xl">{role.role}</h3>
                                    <p className="mt-1 font-mono text-sm text-muted">
                                        {role.company}
                                        {role.place ? ` · ${role.place}` : ""}
                                    </p>
                                    <ul className="mt-4 border-t border-rule">
                                        {role.points.map((point) => (
                                            <li key={point} className="border-b border-rule py-3 leading-relaxed text-soft">{point}</li>
                                        ))}
                                    </ul>
                                    <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                                        <ul aria-label="Technologies" className="flex flex-wrap gap-1.5">
                                            {role.tags.map((tag) => (
                                                <li key={tag}>
                                                    <Tag tag={tag} />
                                                </li>
                                            ))}
                                        </ul>
                                        {related.map((project) => (
                                            <a key={project.id} href="#work" className="inline-flex min-h-11 items-center font-mono text-sm text-blue hover:underline">
                                                Project card: {project.name}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </Reveal>
                        </li>
                    );
                })}
            </ol>
        </section>
    );
}
