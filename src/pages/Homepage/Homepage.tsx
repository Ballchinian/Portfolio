import { Card } from "@ui";
import Intro from "../../components/Intro/Intro";
import AboutMe from "../../components/AboutMe/AboutMe";
import Skills from "../../components/Skills/Skills";
import Projects from "../../components/Projects/Projects";
import Achievements from "../../components/Achievements/Achievements";

import styles from "./Homepage.module.css";

export const HOME_SECTIONS = [
    { id: "about", label: "About", Section: AboutMe },
    { id: "skills", label: "Skills", Section: Skills },
    { id: "projects", label: "Projects", Section: Projects },
    { id: "achievements", label: "Achievements", Section: Achievements },
];

function Homepage() {
    return (
        <div className={styles.page}>
            <title>Ethan Newiss – Portfolio</title>
            <Card className={`${styles.intro} ${styles.section}`}>
                <Intro id="intro" />
            </Card>
            {HOME_SECTIONS.map(({ id, Section }) => (
                <Card key={id} className={styles.section}>
                    <Section id={id} />
                </Card>
            ))}
        </div>
    );
}

export default Homepage;
