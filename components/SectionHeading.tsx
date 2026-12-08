import Reveal from "./Reveal";

export default function SectionHeading({ id, number, title, lead }: { id: string; number: string; title: string; lead: string }) {
    return (
        <Reveal className="mb-10 border-t-[3px] border-ink pt-1">
            <div className="grid gap-3 border-t border-ink pt-5 md:grid-cols-[8rem_1fr_18rem] md:items-baseline md:gap-8">
                <p className="font-mono text-sm text-blue">No. {number}</p>
                <h2 id={id} className="font-display text-4xl tracking-tight sm:text-5xl">{title}</h2>
                <p className="text-soft">{lead}</p>
            </div>
        </Reveal>
    );
}
