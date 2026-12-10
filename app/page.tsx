import Contact from "@/components/Contact";
import Cover from "@/components/Cover";
import { ReadingProvider } from "@/components/reading";
import Masthead from "@/components/Masthead";
import Record from "@/components/Record";
import Toolbox from "@/components/Toolbox";
import { TraceBar, TraceProvider } from "@/components/trace";
import Work from "@/components/Work";

export default function Home() {
    return (
        <TraceProvider>
            <ReadingProvider>
            <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-3 focus:text-card">
                Skip to content
            </a>
            <Masthead />
            <main id="main">
                <Cover />
                <Work />
                <Record />
                <Toolbox />
            </main>
            <Contact />
            <TraceBar />
            </ReadingProvider>
        </TraceProvider>
    );
}
