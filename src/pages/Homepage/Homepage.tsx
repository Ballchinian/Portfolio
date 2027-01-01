import { Card } from "@ethannewiss/ui-react";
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
            <div className={styles.intro}>
                <Card variant="dark">
                    <div className={styles.section}>
                        <Intro id="intro" />
                    </div>
                </Card>
            </div>
            {HOME_SECTIONS.map(({ id, Section }, index) => (
                <Card key={id} variant={index % 2 === 0 ? "dark" : "light"}>
                    <div className={styles.section}>
                        <Section id={id} />
                    </div>
                </Card>
            ))}
        </div>
    );
}

export default Homepage;
