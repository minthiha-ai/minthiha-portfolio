import type { Config } from "tailwindcss";

const config: Config = {
    content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
    theme: {
        extend: {
            colors: {
                ink: "#0B0D10",
                surface: "#111419",
                raised: "#181C23",
                line: "rgba(237, 240, 243, 0.09)",
                "line-strong": "rgba(237, 240, 243, 0.18)",
                fg: "#EDF0F3",
                dim: "#A9B1BC",
                faint: "#838D9A",
                accent: "#4DA3F0", // lighter step of the logo blue, for contrast on dark
            },
            fontFamily: {
                sans: ["var(--font-sans)", "system-ui", "sans-serif"],
                mono: ["var(--font-mono)", "ui-monospace", "monospace"],
            },
            transitionTimingFunction: {
                out: "cubic-bezier(0.22, 1, 0.36, 1)",
            },
        },
    },
    plugins: [],
};

export default config;
