import type { ReactNode } from "react";
import {
    Link as AriaLink,
    type LinkProps as AriaLinkProps,
} from "react-aria-components";
import { cx } from "../cx";
import { NewTabMark } from "../NewTabMark/NewTabMark";
import styles from "./Link.module.css";

export interface LinkProps
    extends Omit<AriaLinkProps, "className" | "children"> {
    /** `inline` for links inside a sentence, `plain` for standalone links. */
    variant?: "inline" | "plain";
    external?: boolean;
    className?: string;
    children: ReactNode;
}

export function Link({
    variant = "inline",
    external = false,
    className,
    children,
    ...props
}: LinkProps) {
    return (
        <AriaLink
            {...props}
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
            data-variant={variant}
            className={cx(styles.link, className)}
        >
            {children}
            {external && <NewTabMark />}
        </AriaLink>
    );
}
