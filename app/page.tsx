import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Skills from "@/components/Skills";
import Work from "@/components/Work";

export default function Home() {
    return (
        <>
            <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-fg focus:px-4 focus:py-3 focus:text-ink">
                Skip to content
            </a>
            <Nav />
            <main id="main">
                <Hero />
                <Work />
                <Experience />
                <Skills />
            </main>
            <Contact />
        </>
    );
}
