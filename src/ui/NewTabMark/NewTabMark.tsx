import { ExternalLink } from "lucide-react";
import { VisuallyHidden } from "../VisuallyHidden/VisuallyHidden";
import styles from "./NewTabMark.module.css";

export function NewTabMark() {
    return (
        <>
            <ExternalLink
                className={styles.icon}
                size="1em"
                aria-hidden="true"
            />
            <VisuallyHidden> (opens in a new tab)</VisuallyHidden>
        </>
    );
}
