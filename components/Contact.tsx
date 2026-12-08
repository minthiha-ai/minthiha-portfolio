import { LuArrowUpRight, LuMail } from "react-icons/lu";

import { profile } from "@/data/portfolio";
import CopyEmail from "./CopyEmail";
import Reveal from "./Reveal";

const links = [
    { label: "GitHub", text: profile.githubLabel, href: profile.github },
    { label: "LinkedIn", text: profile.linkedinLabel, href: profile.linkedin },
    { label: "Website", text: profile.siteLabel, href: profile.site },
];

export default function Contact() {
    return (
        <footer className="border-t border-ink">
            <section id="contact" aria-labelledby="contact-title" className="shell py-20 sm:py-28">
                {/* A postcard: message on the left, address lines on the right. */}
                <Reveal className="index-card p-2">
                    <div className="grid border border-dashed border-muted lg:grid-cols-[1.2fr_1fr]">
                        <div className="p-6 sm:p-10">
                            <p className="font-mono text-sm text-blue">No. 04</p>
                            <h2 id="contact-title" className="mt-3 text-balance font-display text-4xl leading-tight sm:text-5xl">
                                Open to full-time roles and freelance projects
                            </h2>
                            <p className="mt-4 text-soft">Write to me from anywhere. I am based in {profile.location}.</p>
                            <div className="mt-8 flex flex-wrap gap-4">
                                <a href={`mailto:${profile.email}`} className="btn-primary max-w-full break-all">
                                    <LuMail aria-hidden className="shrink-0" /> {profile.email}
                                </a>
                                <CopyEmail email={profile.email} />
                            </div>
                        </div>
                        <ul className="border-t border-ink p-6 sm:p-10 lg:border-l lg:border-t-0">
                            {links.map((link) => (
                                <li key={link.label} className="border-b border-ink">
                                    <a href={link.href} target="_blank" rel="noopener noreferrer" className="group flex min-h-20 flex-col justify-center">
                                        <span className="label">{link.label}</span>
                                        <span className="flex items-center justify-between gap-3 font-mono text-sm group-hover:text-blue">
                                            <span className="break-all">{link.text}</span>
                                            <LuArrowUpRight aria-hidden className="shrink-0 transition-transform motion-safe:group-hover:translate-x-1" />
                                        </span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </Reveal>
            </section>
            <div className="shell flex flex-wrap items-center justify-between gap-4 pb-20 font-mono text-xs text-muted">
                <p>© 2026 {profile.name}. Set in Fraunces and IBM Plex.</p>
                <a href="#main" className="flex min-h-11 items-center hover:text-blue">Back to the cover</a>
            </div>
        </footer>
    );
}
