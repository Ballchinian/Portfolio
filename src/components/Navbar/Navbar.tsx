import { Link } from "react-router";
import { VisuallyHidden } from "react-aria-components";
import styles from "./Navbar.module.css";

const CV_URL = "https://docs.google.com/document/d/1CQp5CApyHOTp70NrTtgSeIAvOunVLe-k_ZdpfKZP-qo/edit?tab=t.0";

const menuItems = [
    { label: "About", id: "about" },
    { label: "Skills", id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Achievements", id: "achievements" },
    { label: "Contact", id: "contact" },
];

export default function Navbar() {
    return (
        <nav aria-label="Main" className={styles.navbar}>
            <ul className={styles.list}>
                <li><Link to="/">Ethan Newiss</Link></li>
                {menuItems.map(({ label, id }) => (
                    <li key={id}><Link to={`/#${id}`}>{label}</Link></li>
                ))}
                <li>
                    <a href={CV_URL} target="_blank" rel="noopener noreferrer">
                        CV <VisuallyHidden>(opens in a new tab)</VisuallyHidden>
                    </a>
                </li>
            </ul>
        </nav>
    );
}