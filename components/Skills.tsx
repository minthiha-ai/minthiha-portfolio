import { aiWorkflow, education, skills } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <Reveal className="grid gap-4 border-t border-line py-8 md:grid-cols-[13rem_1fr] md:gap-10">
            <h3 className="font-medium">{label}</h3>
            <div>{children}</div>
        </Reveal>
    );
}

export default function Skills() {
    return (
        <section id="skills" aria-labelledby="skills-title" className="shell py-24 sm:py-32">
            <SectionHeading id="skills-title" title="Skills and AI workflow" lead="What I work with, and what I am learning next" />

            {skills.map(({ group, items }) => (
                <Row key={group} label={group}>
                    <ul className="flex flex-wrap gap-2">
                        {items.map((item) => (
                            <li key={item} className="tag text-sm">{item}</li>
                        ))}
                    </ul>
                </Row>
            ))}

            <Row label="AI-assisted engineering">
                <div className="grid gap-8 lg:grid-cols-2">
                    {[
                        { title: "In practice", items: aiWorkflow.practice },
                        { title: "Exploring", items: aiWorkflow.exploring },
                    ].map((column) => (
                        <div key={column.title}>
                            <h4 className="font-mono text-sm text-accent">{column.title}</h4>
                            <ul className="mt-3 space-y-3 leading-relaxed text-dim">
                                {column.items.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </Row>

            <Row label="Education">
                <ul className="space-y-6">
                    {education.map((item) => (
                        <li key={item.name} className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-8">
                            <div>
                                <p>{item.name}</p>
                                <p className="text-sm text-dim">
                                    {item.place}
                                    {item.note ? ` · ${item.note}` : ""}
                                </p>
                            </div>
                            <p className="shrink-0 font-mono text-sm tabular-nums text-faint">{item.when}</p>
                        </li>
                    ))}
                </ul>
            </Row>
        </section>
    );
}
