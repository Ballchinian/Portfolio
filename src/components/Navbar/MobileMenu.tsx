import { DialogTrigger, Popover, Dialog } from "react-aria-components";
import { Button } from "@ethannewiss/ui-react";
import { Link } from "@ui";
import { Menu, X } from "lucide-react";

import CvLink from "./CvLink";
import styles from "./Navbar.module.css";
import type { NavItem } from "./Navbar";

export default function MobileMenu({ items }: { items: NavItem[] }) {
    return (
        <DialogTrigger>
            <div className={styles.toggle}>
                <Button variant="quiet" aria-label="Menu">
                    <Menu className={styles.menu} aria-hidden="true" />
                    <X className={styles.x} aria-hidden="true" />
                </Button>
            </div>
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
                                <CvLink />
                            </li>
                        </ul>
                    )}
                </Dialog>
            </Popover>
        </DialogTrigger>
    );
}
