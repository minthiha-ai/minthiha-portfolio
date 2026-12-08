import { LuArrowDown, LuDownload } from "react-icons/lu";

import { profile } from "@/data/portfolio";
import CareerChart from "./CareerChart";

const fields = [
    ["Role", profile.title],
    ["Based", profile.location],
    ["Stack", profile.stackLine],
];

export default function Cover() {
    return (
        <section aria-labelledby="cover-title" className="shell grid items-center gap-12 py-10 sm:py-14 lg:py-8 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.15fr_1fr]">
            <div className="rise">
                <p className="label mb-4">An engineer’s index</p>
                <h1 id="cover-title" className="text-balance font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.5rem]">
                    {profile.headline}
                </h1>
                <p className="mt-5 max-w-xl leading-relaxed text-soft sm:text-lg">{profile.intro}</p>
                <dl className="mt-6 border-t border-ink">
                    {fields.map(([term, value]) => (
                        <div key={term} className="grid grid-cols-[5rem_1fr] gap-4 border-b border-rule py-2">
                            <dt className="label pt-0.5">{term}</dt>
                            <dd className="text-sm">{value}</dd>
                        </div>
                    ))}
                </dl>
                <div className="mt-6 flex flex-wrap gap-4">
                    <a href="#work" className="btn-primary">
                        Open the catalog <LuArrowDown aria-hidden />
                    </a>
                    {profile.resumeUrl ? (
                        <a href={profile.resumeUrl} download className="btn-secondary">
                            Resume <LuDownload aria-hidden />
                        </a>
                    ) : (
                        <a href="#contact" className="btn-secondary">Get in touch</a>
                    )}
                </div>
            </div>
            <div className="rise min-w-0 [animation-delay:120ms]">
                <CareerChart />
            </div>
        </section>
    );
}
