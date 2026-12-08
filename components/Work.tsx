"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { LuArrowUpRight } from "react-icons/lu";

import { filters, projects, repositories, type Category, type Project } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";

const ease = [0.22, 1, 0.36, 1] as const;

function Card({ project }: { project: Project }) {
    const { featured, link } = project;
    return (
        <motion.article
            layout="position"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease }}
            className={`group flex overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-300 hover:border-line-strong ${
                featured ? "flex-col lg:col-span-6 lg:flex-row" : "flex-col lg:col-span-2"
            }`}
        >
            <div className={`overflow-hidden border-line bg-raised ${featured ? "border-b lg:w-[58%] lg:border-b-0 lg:border-r" : "border-b"}`}>
                <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    width={project.image.width}
                    height={project.image.height}
                    className={`h-full w-full object-cover object-top transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.02] ${featured ? "aspect-[2/1] lg:aspect-auto lg:min-h-72" : "aspect-[2/1]"}`}
                />
            </div>
            <div className={`flex flex-1 flex-col ${featured ? "p-6 sm:p-8" : "p-5"}`}>
                <h3 className={`font-medium tracking-tight ${featured ? "text-2xl" : "text-lg"}`}>{project.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-dim">{project.summary}</p>
                {project.notes.length > 0 && (
                    <ul className="mt-4 space-y-2 border-l border-line pl-4 text-sm leading-relaxed text-dim">
                        {project.notes.map((note) => (
                            <li key={note}>{note}</li>
                        ))}
                    </ul>
                )}
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Stack">
                    {project.stack.map((item) => (
                        <li key={item} className="tag">{item}</li>
                    ))}
                </ul>
                <div className="mt-auto pt-3">
                    {link ? (
                        <a href={link} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-accent hover:underline">
                            Visit site <LuArrowUpRight aria-hidden />
                            <span className="sr-only">: {project.name}, opens in a new tab</span>
                        </a>
                    ) : (
                        <span className="inline-flex min-h-11 items-center text-sm text-faint">Site currently offline</span>
                    )}
                </div>
            </div>
        </motion.article>
    );
}

export default function Work() {
    const [filter, setFilter] = useState<Category | "all">("all");
    const shown = projects.filter((project) => filter === "all" || project.categories.includes(filter));

    return (
        <MotionConfig reducedMotion="user">
            <section id="work" aria-labelledby="work-title" className="shell py-24 sm:py-32">
                <SectionHeading id="work-title" title="Selected work" lead="Commerce, video editing and brand sites that I built or worked on" />

                <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
                    {filters.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            aria-pressed={filter === item.id}
                            onClick={() => setFilter(item.id)}
                            className={`relative min-h-11 rounded-lg border px-4 text-sm transition-colors ${filter === item.id ? "border-transparent text-ink" : "border-line text-dim hover:border-line-strong hover:text-fg"}`}
                        >
                            {filter === item.id && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-lg bg-fg" transition={{ duration: 0.3, ease }} />}
                            <span className="relative">{item.label}</span>
                        </button>
                    ))}
                </div>
                <p className="sr-only" role="status">{shown.length} projects shown</p>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
                    <AnimatePresence mode="popLayout" initial={false}>
                        {shown.map((project) => (
                            <Card key={project.id} project={project} />
                        ))}
                    </AnimatePresence>
                </div>

                <a
                    href={repositories.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 flex min-h-16 items-center justify-between gap-4 rounded-2xl border border-line px-6 py-4 transition-colors hover:border-accent hover:bg-surface"
                >
                    <span>
                        <span className="block font-medium">GitHub</span>
                        <span className="block text-sm text-dim">{repositories.summary}</span>
                    </span>
                    <LuArrowUpRight aria-hidden className="shrink-0 text-accent" />
                </a>
            </section>
        </MotionConfig>
    );
}
