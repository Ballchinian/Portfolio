import { Card } from "@ethannewiss/ui-react";
import { Link, VisuallyHidden } from "@ui";

export default function Skills({ id }: { id: string }) {
    const skills = [
        {
            name: "Python",
            link: "https://www.codecademy.com/profiles/JetFusion10/certificates/6c152bd262967f8c941c9707ed636bda",
        },
        {
            name: "JavaScript",
            link: "https://www.codecademy.com/profiles/JetFusion10/certificates/ffd0f42cce1a44e9a0108b365047a0a6",
        },
        {
            name: "PHP",
            full: "Hypertext Preprocessor",
            link: "https://www.codecademy.com/profiles/JetFusion10/certificates/9b7bcc38d0ed49f593228763cbfd51e3",
        },
        {
            name: "jQuery",
            link: "https://www.codecademy.com/profiles/JetFusion10/certificates/0becf7c1cd2bd715f24331dddd23425a",
        },
        {
            name: "Bootstrap",
            link: "https://www.codecademy.com/profiles/JetFusion10/certificates/0595479d03627a8cb816b069000e4d06",
        },
        {
            name: "C#",
            link: "https://www.codecademy.com/profiles/JetFusion10/certificates/65f0ff88f4fc58e0536b3b51648dff24",
        },
        {
            name: "Java",
            link: "https://www.codecademy.com/profiles/JetFusion10/certificates/d3f89367b558583e361640f778191345",
        },
        { name: "SQL", full: "Structured Query Language" },
    ];

    return (
        <section id={id} aria-labelledby={`${id}-heading`}>
            <h2 id={`${id}-heading`}>Skills</h2>
            <ul role="list">
                {skills.map((skill) => (
                    <li key={skill.name}>
                        <Card>
                            <p>
                                {skill.full ? (
                                    <abbr title={skill.full}>{skill.name}</abbr>
                                ) : (
                                    skill.name
                                )}
                            </p>

                            {skill.link && (
                                <Link
                                    href={skill.link}
                                    variant="plain"
                                    external
                                >
                                    Certificate
                                    <VisuallyHidden>
                                        : {skill.name}
                                    </VisuallyHidden>
                                </Link>
                            )}
                            {skill.link === undefined && (
                                <p>Project experience</p>
                            )}
                        </Card>
                    </li>
                ))}
            </ul>
        </section>
    );
}
