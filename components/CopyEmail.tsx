"use client";

import { useState } from "react";
import { LuCheck, LuCopy } from "react-icons/lu";

export default function CopyEmail({ email }: { email: string }) {
    const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(email);
            setStatus("copied");
        } catch {
            setStatus("failed");
        }
        window.setTimeout(() => setStatus("idle"), 2500);
    };

    return (
        <button type="button" onClick={copy} className="btn-secondary">
            {status === "copied" ? <LuCheck aria-hidden /> : <LuCopy aria-hidden />}
            <span aria-live="polite">
                {status === "copied" ? "Email copied" : status === "failed" ? "Copy failed" : "Copy email"}
            </span>
        </button>
    );
}
