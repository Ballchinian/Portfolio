import styles from "./Navbar.module.css";
import { Link, VisuallyHidden } from "@ui";
import CvLink from "./CvLink";
import MobileMenu from "./MobileMenu";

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
                <div className={styles.cv}>
                    <CvLink />
                </div>
                <MobileMenu items={items} />
            </nav>
        </header>
    );
}
