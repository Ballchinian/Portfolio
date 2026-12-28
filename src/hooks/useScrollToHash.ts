import { useEffect } from "react";
import { useLocation } from "react-router";

/**
 * React Router navigates with history.pushState, which never triggers the
 * browser's native scroll-to-anchor. This restores it: whenever the location
 * changes and has a hash, scroll the matching element into view.
 * `key` changes on every navigation, so clicking the same link twice still scrolls.
 */
export function useScrollToHash() {
    const { hash, key } = useLocation();

    useEffect(() => {
        if (!hash) return;

        const behaviorType = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches
            ? "auto"
            : "smooth";

        const id = decodeURIComponent(hash.slice(1));
        const target = document.getElementById(id);

        if (target) {
            target.scrollIntoView({ behavior: behaviorType });
        } else if (id === "top") {
            window.scrollTo({ top: 0, behavior: behaviorType });
        }
    }, [hash, key]);
}
