import type { ReactNode } from "react";
import { VisuallyHidden as AriaVisuallyHidden } from "react-aria-components";

/** Start the text with a space or punctuation, or screen readers run it into the visible words. */
export function VisuallyHidden({ children }: { children: ReactNode }) {
    return (
        <AriaVisuallyHidden elementType="span">{children}</AriaVisuallyHidden>
    );
}
