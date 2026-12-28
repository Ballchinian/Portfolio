export default function About({ id }: { id: string }) {
    return (
        <section id={id} aria-labelledby={`${id}-heading`}>
            <h2 id={`${id}-heading`}>About Me</h2>
            <p>
                I’m a software engineer with experience in web development,
                backend systems, and data analysis. Skilled in Python,
                JavaScript, and modern frameworks, I enjoy creating practical
                tools that solve real world problems.
            </p>
        </section>
    );
}
