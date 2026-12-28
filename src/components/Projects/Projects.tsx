import { Link, VisuallyHidden } from "@ui";

export default function Projects({ id }: { id: string }) {
    const projects = [
        {
            title: "Delvefall",
            description:
                "A web app that finds Magic: The Gathering cards that do similar things to the card you search for. Peaked at 25k requests in 6 hours",
            link: "https://delvefall.com/",
            codeLink: "https://github.com/Ballchinian/Delvefall",
            icon: "/icons/delvefall.png",
        },
        {
            title: "TTRPG Calculator",
            full: "Tabletop Role-Playing Game Calculator",
            description:
                "Simulates tabletop role-playing game (TTRPG) combat encounters. Analytical tooling with informative feedback.",
            link: "https://ttrpgcalc.netlify.app/",
            codeLink: "https://github.com/Ballchinian/TTRPGCalc",
            icon: "/icons/ttrpg-calculator.png",
        },
        {
            title: "LoL Matchmaker",
            full: "League of Legends Matchmaker",
            description:
                "Multipurpose matchmaking for League of Legends (LoL) unique per Discord server. Glicko Matchmaking Rating (mmr) system, minimum difference partitioning, and fully scalable",
            link: "https://lolmatchmaker.netlify.app",
            codeLink: "https://github.com/Ballchinian/LoLMatchMaker",
            icon: "/icons/league-matchmaker.png",
        },
        {
            title: "Availability",
            description:
                "Aggregates availability data from multiple people, offering seamless navigation via web and Discord integrations.",
            link: "https://availabilityspreadsheet.netlify.app/",
            codeLink: "https://github.com/Ballchinian/Availability",
            icon: "/icons/availability.png",
        },
    ];

    return (
        <section id={id} aria-labelledby={`${id}-heading`}>
            <h2 id={`${id}-heading`}>Hobby Projects</h2>
            <div>
                {projects.map((project, i) => (
                    <div key={i}>
                        <h3>
                            {project.icon && (
                                <img
                                    src={project.icon}
                                    alt=""
                                    aria-hidden="true"
                                    loading="lazy"
                                    width="24"
                                    height="24"
                                />
                            )}
                            {project.full ? (
                                <abbr title={project.full}>
                                    {project.title}
                                </abbr>
                            ) : (
                                project.title
                            )}
                        </h3>

                        <p>{project.description}</p>

                        <div>
                            <Link
                                href={project.codeLink}
                                variant="plain"
                                external
                            >
                                View Code
                                <VisuallyHidden>
                                    : {project.title}
                                </VisuallyHidden>
                            </Link>

                            {project.link && (
                                <Link
                                    href={project.link}
                                    variant="plain"
                                    external
                                >
                                    View Project
                                    <VisuallyHidden>
                                        : {project.title}
                                    </VisuallyHidden>
                                </Link>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
