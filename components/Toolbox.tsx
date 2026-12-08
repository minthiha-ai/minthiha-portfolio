"use client";

import { aiWorkflow, education, toolbox } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { countFor, useTrace } from "./trace";

function Tool({ name }: { name: string }) {
    const { trace, setTrace } = useTrace();
    const count = countFor(name);
    const total = count.roles + count.projects;
    const row = "flex min-h-11 w-full items-center gap-2 px-1 text-left";
    const leader = <span aria-hidden className="mx-1 flex-1 border-b border-dotted border-muted/60" />;

    // Only tools that appear in a role or project can be traced.
    if (!total) {
        return <span className={row}>{name}</span>;
    }

    const on = trace === name;
    return (
        <button type="button" aria-pressed={on} onClick={() => setTrace(on ? null : name)} className={`${row} transition-colors ${on ? "bg-blue text-card" : "hover:text-blue"}`}>
            {name}
            {leader}
            <span className="font-mono text-xs">
                {total} <span className="sr-only">entries on this page</span>
            </span>
        </button>
    );
}

export default function Toolbox() {
    return (
        <section id="toolbox" aria-labelledby="toolbox-title" className="shell py-20 sm:py-28">
            <SectionHeading id="toolbox-title" number="03" title="Toolbox" lead="Indexed like the back of a book. A number shows how many entries use it." />

            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                {toolbox.map(({ group, items }) => (
                    <Reveal key={group}>
                        <h3 className="border-b-2 border-ink pb-2 font-display text-xl">{group}</h3>
                        <ul className="text-sm">
                            {items.map((item) => (
                                <li key={item} className="border-b border-rule">
                                    <Tool name={item} />
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                ))}
            </div>

            <Reveal className="index-card mt-16 grid md:grid-cols-2">
                {[
                    { title: "AI in daily practice", items: aiWorkflow.practice },
                    { title: "Exploring next", items: aiWorkflow.exploring },
                ].map((column) => (
                    <div key={column.title} className="border-ink p-5 first:border-b sm:p-7 md:first:border-b-0 md:first:border-r">
                        <h3 className="font-display text-2xl">{column.title}</h3>
                        <ul className="mt-4 border-t border-rule">
                            {column.items.map((item) => (
                                <li key={item} className="border-b border-rule py-3 leading-relaxed text-soft">{item}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </Reveal>

            <Reveal className="mt-16">
                <h3 className="border-b-2 border-ink pb-2 font-display text-2xl">Education and certification</h3>
                <ul>
                    {education.map((item) => (
                        <li key={item.name} className="grid gap-1 border-b border-rule py-4 md:grid-cols-[10rem_1fr] md:gap-8">
                            <p className="label pt-1">{item.when}</p>
                            <div>
                                <p className="font-medium">{item.name}</p>
                                <p className="text-sm text-soft">
                                    {item.place}
                                    {item.note ? ` · ${item.note}` : ""}
                                </p>
                            </div>
                        </li>
                    ))}
                </ul>
            </Reveal>
        </section>
    );
}
