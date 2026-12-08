import Reveal from "./Reveal";

export default function SectionHeading({ id, title, lead }: { id: string; title: string; lead: string }) {
    return (
        <Reveal className="mb-12 max-w-2xl">
            <h2 id={id} className="text-3xl font-medium tracking-tight sm:text-4xl">{title}</h2>
            <p className="mt-3 text-dim">{lead}</p>
        </Reveal>
    );
}
