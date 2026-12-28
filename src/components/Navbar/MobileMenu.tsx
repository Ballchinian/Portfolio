import { DialogTrigger, Popover, Dialog } from "react-aria-components";
import { Button, Link } from "@ui";
import { Menu, X } from "lucide-react";

import styles from "./Navbar.module.css";
import type { NavItem } from "./Navbar";

interface MobileMenuProps {
    items: NavItem[];
    cvUrl: string;
}

export default function MobileMenu({ items, cvUrl }: MobileMenuProps) {
    return (
        <DialogTrigger>
            <Button className={styles.toggle} aria-label="Menu">
                <Menu className={styles.menu} aria-hidden="true" />
                <X className={styles.x} aria-hidden="true" />
            </Button>
            <Popover
                className={styles.mobileMenu}
                placement="bottom end"
                offset={40}
                crossOffset={32}
            >
                <Dialog aria-label="Site navigation">
                    {({ close }) => (
                        <ul className={styles.mobileList}>
                            {items.map(({ label, href }) => (
                                <li key={href}>
                                    <Link
                                        href={href}
                                        variant="plain"
                                        onPress={close}
                                    >
                                        {label}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link
                                    href={cvUrl}
                                    variant="highlighted"
                                    external
                                >
                                    CV
                                </Link>
                            </li>
                        </ul>
                    )}
                </Dialog>
            </Popover>
        </DialogTrigger>
    );
}
