import { flushSync } from "react-dom";

type ViewTransitionDocument = Document & { startViewTransition?: (update: () => void) => unknown };

// Native View Transitions where supported and motion is allowed, otherwise an instant update.
export function transition(update: () => void) {
    const doc = document as ViewTransitionDocument;
    if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        update();
        return;
    }
    doc.startViewTransition(() => flushSync(update));
}
