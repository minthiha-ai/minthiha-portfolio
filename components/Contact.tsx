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
        <footer className="border-t border-line">
            <section id="contact" aria-labelledby="contact-title" className="shell py-24 sm:py-32">
                <Reveal>
                    <h2 id="contact-title" className="max-w-2xl text-balance text-3xl font-medium tracking-tight sm:text-5xl">
                        Open to full-time roles and freelance projects
                    </h2>
                    <p className="mt-4 text-dim">Based in {profile.location}</p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <a href={`mailto:${profile.email}`} className="btn-primary">
                            <LuMail aria-hidden /> {profile.email}
                        </a>
                        <CopyEmail email={profile.email} />
                    </div>
                </Reveal>
                <ul className="mt-16 border-t border-line">
                    {links.map((link) => (
                        <li key={link.label} className="border-b border-line">
                            <a href={link.href} target="_blank" rel="noopener noreferrer" className="group flex min-h-16 items-center justify-between gap-4">
                                <span className="font-medium">{link.label}</span>
                                <span className="flex min-w-0 items-center gap-3 font-mono text-sm text-dim transition-colors group-hover:text-accent">
                                    <span className="truncate">{link.text}</span>
                                    <LuArrowUpRight aria-hidden className="shrink-0 transition-transform motion-safe:group-hover:translate-x-1" />
                                </span>
                            </a>
                        </li>
                    ))}
                </ul>
            </section>
            <div className="shell flex flex-wrap items-center justify-between gap-4 pb-8 text-sm text-faint">
                <p>© 2026 {profile.name}</p>
                <a href="#main" className="flex min-h-11 items-center hover:text-fg">Back to top</a>
            </div>
        </footer>
    );
}
