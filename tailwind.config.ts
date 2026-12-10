import type { Config } from "tailwindcss";

const config: Config = {
    content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
    theme: {
        extend: {
            colors: {
                paper: "#F1EDE1",
                card: "#FBF9F2",
                ink: "#1C1A16",
                soft: "#46423A",
                muted: "#635D50",
                rule: "#CDC4AF",
                blue: "#0A559C", // deeper step of the logo blue
                red: "#A8341C", // second print ink, only for what is current
            },
            fontFamily: {
                display: ["var(--font-display)", "Georgia", "serif"],
                sans: ["var(--font-sans)", "system-ui", "sans-serif"],
                mono: ["var(--font-mono)", "ui-monospace", "monospace"],
            },
            boxShadow: {
                card: "3px 3px 0 0 rgba(28, 26, 22, 0.12)",
                lift: "6px 6px 0 0 rgba(28, 26, 22, 0.16)",
            },
        },
    },
    // Hover styles only on devices that hover, so touch never gets a stuck hover.
    future: { hoverOnlyWhenSupported: true },
    plugins: [],
};

export default config;
