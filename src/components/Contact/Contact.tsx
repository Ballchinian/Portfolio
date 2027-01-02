import { Link } from "@ui";

export default function Contact() {
    return (
        <section>
            <h2>Get In Touch</h2>
            <p>
                If this profile has caught your attention and you think I could
                be a good fit for your team, please don't hesitate to reach out.
                I'm always open to discussing new opportunities and
                collaborations.
            </p>
            <p>
                Email:{" "}
                <Link href="mailto:hello@ethannewiss.com">
                    hello@ethannewiss.com
                </Link>
            </p>
        </section>
    );
}
