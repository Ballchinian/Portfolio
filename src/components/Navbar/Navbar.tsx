import styles from "./Navbar.module.css";
import { Link, VisuallyHidden } from "@ui";
import MobileMenu from "./MobileMenu";

const CV_URL =
    "https://docs.google.com/document/d/1CQp5CApyHOTp70NrTtgSeIAvOunVLe-k_ZdpfKZP-qo/edit?tab=t.0";

export interface NavItem {
    label: string;
    href: string;
}

export default function Navbar({ items }: { items: NavItem[] }) {
    return (
        <header className={styles.header}>
            <nav className={styles.navbar}>
                <Link href="#top" variant="plain" className={styles.name}>
                    Ethan Newiss<VisuallyHidden>, back to top</VisuallyHidden>
                </Link>
                <ul className={styles.list}>
                    {items.map(({ label, href }) => (
                        <li key={href}>
                            <Link href={href} variant="plain">
                                {label}
                            </Link>
                        </li>
                    ))}
                </ul>
                <Link
                    className={styles.cv}
                    href={CV_URL}
                    variant="highlighted"
                    external
                >
                    CV
                </Link>
                <MobileMenu items={items} cvUrl={CV_URL} />
            </nav>
        </header>
    );
}
