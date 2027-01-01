import { Card } from "@ethannewiss/ui-react";
import { Link, VisuallyHidden } from "@ui";

export default function Achievements({ id }: { id: string }) {
    const achievements = [
        {
            desc: "Top 10% on Codewars",
            link: "https://www.codewars.com/users/Ballchinian",
        },
        {
            desc: "Codecademy Full-stack Engineer certified",
            link: "https://www.codecademy.com/profiles/JetFusion10/certificates/ffd0f42cce1a44e9a0108b365047a0a6",
        },
        {
            desc: "3 Years of coding experience",
            link: "https://github.com/Ballchinian",
        },
        { desc: "Higher diploma in mathematics", link: null },
    ];

    return (
        <section id={id} aria-labelledby={`${id}-heading`}>
            <h2 id={`${id}-heading`}>Achievements</h2>

            <div>
                {achievements.map((achi, index) => (
                    <Card key={index}>
                        {achi.desc && <p>{achi.desc}</p>}
                        {achi.link && (
                            <Link href={achi.link} variant="plain" external>
                                View
                                <VisuallyHidden>: {achi.desc}</VisuallyHidden>
                            </Link>
                        )}
                    </Card>
                ))}
            </div>
        </section>
    );
}
