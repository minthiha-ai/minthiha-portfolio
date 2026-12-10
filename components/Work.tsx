"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { LuArrowUpRight, LuX } from "react-icons/lu";

import { experience, filters, profile, projects, repositories, type Category, type Project } from "@/data/portfolio";
import { transition } from "@/lib/transition";
import SectionHeading from "./SectionHeading";
import { Tag, traceClass, useTrace } from "./trace";

const numberOf = (project: Project) => String(projects.indexOf(project) + 1).padStart(2, "0");
const roleOf = (project: Project) => experience.find((role) => role.id === project.roleId);
const named = (name: string) => ({ viewTransitionName: name }) as React.CSSProperties;

function SiteLink({ project }: { project: Project }) {
    if (!project.link) return <span className="label">Site currently offline</span>;
    return (
        <a href={project.link} target="_blank" rel="noopener noreferrer" className="relative z-10 inline-flex min-h-11 items-center gap-1 font-mono text-sm text-blue hover:underline">
            Visit site <LuArrowUpRight aria-hidden />
            <span className="sr-only">: {project.name}, opens in a new tab</span>
        </a>
    );
}

export default function Work() {
    const { trace } = useTrace();
    const [filter, setFilter] = useState<Category | "all">("all");
    const [openId, setOpenId] = useState<string | null>(null);
    const dialog = useRef<HTMLDialogElement>(null);

    const shown = projects.filter((project) => filter === "all" || project.categories.includes(filter));
    const open = projects.find((project) => project.id === openId);

    // The card and the sheet share a transition name, so one grows into the other.
    const inspect = (id: string) =>
        transition(() => {
            setOpenId(id);
            dialog.current?.showModal();
        });

    const close = () =>
        transition(() => {
            dialog.current?.close();
            setOpenId(null);
        });

    return (
        <section id="work" aria-labelledby="work-title" className="shell py-20 sm:py-28">
            <SectionHeading id="work-title" number="01" title="Work" lead="A card for each project. Open one to read it, or select a technology to trace it." />

            <div role="group" aria-label="Filter projects" className="flex flex-wrap items-end gap-1 border-b border-ink">
                {filters.map((item) => (
                    <button
                        key={item.id}
                        type="button"
                        aria-pressed={filter === item.id}
                        onClick={() => transition(() => setFilter(item.id))}
                        className={`relative isolate min-h-11 border border-b-0 border-ink px-4 font-mono text-xs transition-colors motion-safe:active:translate-y-px sm:text-sm ${filter === item.id ? "text-card" : "bg-card text-soft hover:text-blue"}`}
                    >
                        {/* One block of ink, shared by name, so the active tab slides from tab to tab. */}
                        {filter === item.id && <span aria-hidden className="ink-in absolute -inset-px -z-10 bg-ink" style={named("filter-ink")} />}
                        {item.label}
                    </button>
                ))}
                <p role="status" className="label ml-auto hidden self-center sm:block">
                    {shown.length} of {projects.length} cards
                </p>
            </div>

            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {shown.map((project) => (
                    <li key={project.id} data-match={trace && project.tags.includes(trace) ? "" : undefined} style={openId === project.id ? undefined : named(`card-${project.id}`)} className={`flex motion-safe:transition-opacity motion-safe:duration-300 ${traceClass(trace, project.tags)}`}>
                        <article className={`index-card group relative flex w-full flex-col transition-[transform,box-shadow] duration-200 ease-out hover:shadow-lift motion-safe:hover:-translate-y-1 motion-safe:active:translate-y-0 ${trace && project.tags.includes(trace) ? "!border-blue ring-1 ring-blue" : ""}`}>
                            <p className="flex justify-between gap-4 border-b border-ink px-4 py-2 font-mono text-xs">
                                <span>No. {numberOf(project)}</span>
                                <span className="truncate text-muted">{project.kind}</span>
                            </p>
                            <Image src={project.image} alt={project.imageAlt} width={1280} height={640} className="proof aspect-[2/1] w-full border-b border-rule object-cover object-top" />
                            <div className="flex flex-1 flex-col p-4">
                                <h3 className="font-display text-2xl leading-tight">
                                    <button type="button" onClick={() => inspect(project.id)} aria-haspopup="dialog" className="text-left after:absolute after:inset-0 group-hover:text-blue">
                                        {project.name}
                                    </button>
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-soft">{project.summary}</p>
                                {project.tags.length > 0 && (
                                    <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-1.5">
                                        {project.tags.map((tag) => (
                                            <li key={tag}>
                                                <Tag tag={tag} />
                                            </li>
                                        ))}
                                    </ul>
                                )}
                                <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                                    <span aria-hidden className="font-mono text-xs text-muted">Open card +</span>
                                    <SiteLink project={project} />
                                </div>
                            </div>
                            {/* Rod hole, as on a library catalog card. */}
                            <span aria-hidden className="mx-auto mb-2 size-3 rounded-full border border-ink bg-paper" />
                        </article>
                    </li>
                ))}
            </ul>

            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="mt-8 flex min-h-16 items-center justify-between gap-4 border-y border-ink py-4 hover:text-blue">
                <span>
                    <span className="block font-display text-xl">GitHub</span>
                    <span className="block text-sm text-soft">{repositories}</span>
                </span>
                <LuArrowUpRight aria-hidden className="shrink-0" />
            </a>

            <dialog
                ref={dialog}
                aria-labelledby="sheet-title"
                onCancel={(event) => {
                    event.preventDefault();
                    close();
                }}
                onClose={() => setOpenId(null)}
                onClick={(event) => event.target === dialog.current && close()}
                onKeyDown={(event) => event.key === "Escape" && event.stopPropagation()}
                style={open ? named(`card-${open.id}`) : undefined}
                className="sheet max-h-[90svh] w-[min(46rem,calc(100%-1.5rem))] overflow-y-auto border border-ink bg-card p-0 text-ink shadow-lift backdrop:bg-ink/60 focus-visible:outline-none"
            >
                {open && (
                    <div>
                        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ink bg-card pl-5">
                            <span className="font-mono text-xs">
                                No. {numberOf(open)} · {open.kind}
                            </span>
                            <button type="button" onClick={close} aria-label="Close card" className="flex size-12 items-center justify-center border-l border-ink hover:bg-ink hover:text-card">
                                <LuX aria-hidden />
                            </button>
                        </div>
                        <Image src={open.image} alt={open.imageAlt} width={1280} height={640} className="w-full border-b border-rule" />
                        <div className="p-5 sm:p-8">
                            <h3 id="sheet-title" className="font-display text-3xl sm:text-4xl">{open.name}</h3>
                            <p className="mt-3 text-lg leading-relaxed text-soft">{open.summary}</p>
                            {open.notes.length > 0 && (
                                <ul className="mt-5 border-t border-ink">
                                    {open.notes.map((note) => (
                                        <li key={note} className="border-b border-rule py-3 leading-relaxed text-soft">{note}</li>
                                    ))}
                                </ul>
                            )}
                            {open.tags.length > 0 && (
                                <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-1.5">
                                    {open.tags.map((tag) => (
                                        <li key={tag}>
                                            <Tag tag={tag} onPick={close} />
                                        </li>
                                    ))}
                                </ul>
                            )}
                            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                                <SiteLink project={open} />
                                {roleOf(open) && (
                                    <a href={`#${open.roleId}`} onClick={() => { dialog.current?.close(); setOpenId(null); }} className="inline-flex min-h-11 items-center font-mono text-sm text-blue hover:underline">
                                        See the role: {roleOf(open)!.company}
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </dialog>
        </section>
    );
}
