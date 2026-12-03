import Navbar from "../../components/Navbar/Navbar";
import Intro from "../../components/Intro/Intro";
import AboutMe from "../../components/AboutMe/AboutMe";
import Skills from "../../components/Skills/Skills";
import Projects from "../../components/Projects/Projects";
import Achievements from "../../components/Achievements/Achievements";
import Contact from "../../components/Contact/Contact";

import "./homepage.module.css";

import { Card } from "@ui";

function Homepage() {
    return (
        <Card>
            <Navbar />
            <Card>
                <Intro />
            </Card>
            <Card>
                <AboutMe />
            </Card>
            <Card>
                <Skills />
            </Card>
            <Card>
                <Projects />
            </Card>
            <Card>
                <Achievements />
            </Card>
            <Card>
                <Contact />
            </Card>
        </Card>
    );
}

export default Homepage;