import { LuArrowDown, LuDownload } from "react-icons/lu";

import { profile } from "@/data/portfolio";
import CareerTimeline from "./timeline/CareerTimeline";

export default function Hero() {
    return (
        <section className="relative border-b border-line">
            {/* Quiet engineering grid, fading out toward the content. */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(237,240,243,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(237,240,243,0.04)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
            />
            <div className="shell relative grid items-center gap-12 py-16 sm:py-24 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.05fr_1fr] lg:py-16">
                <div className="rise">
                    <p className="font-mono text-sm text-accent">
                        {profile.title} · {profile.location}
                    </p>
                    <h1 className="mt-5 text-balance text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.5rem]">
                        {profile.headline}
                    </h1>
                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-dim">{profile.intro}</p>
                    <p className="mt-4 font-mono text-sm text-faint">{profile.stackLine}</p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <a href="#work" className="btn-primary">
                            View selected work <LuArrowDown aria-hidden />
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
                    <CareerTimeline />
                </div>
            </div>
        </section>
    );
}
