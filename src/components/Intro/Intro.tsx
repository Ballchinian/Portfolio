import styles from "./Intro.module.css";
import { Link } from "@ui";

export default function Intro({ id }: { id: string }) {
    return (
        <section
            id={id}
            aria-labelledby={`${id}-heading`}
            className={styles.section}
        >
            <h1 id={`${id}-heading`} className={styles.title}>
                <span className={styles.bracket} aria-hidden="true">
                    &lt;&gt;
                </span>
                Hi, I'm Ethan
                <span className={styles.bracket} aria-hidden="true">
                    &lt;/&gt;
                </span>
            </h1>
            <p className={styles.subtitle}>
                Software Engineer | Web Developer | Problem Solver
            </p>
            <p className={styles.description}>
                I build full-stack web apps and algorithmic tools. From
                matchmaking systems to combat simulators.
            </p>

            <Link
                className={styles.work}
                href="/evidence"
                variant="highlighted"
            >
                View My Work
            </Link>
        </section>
    );
}
