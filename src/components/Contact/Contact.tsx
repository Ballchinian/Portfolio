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
                <Link href="mailto:ethantnewiss@hotmail.co.uk">
                    ethantnewiss@hotmail.co.uk
                </Link>
            </p>
            <p>
                Phone: <Link href="tel:+447397651227">+44 7397 651227</Link>
            </p>
        </section>
    );
}
