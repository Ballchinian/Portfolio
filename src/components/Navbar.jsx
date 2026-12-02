import { useState } from "react";

export default function Navbar() {
    const [open, setOpen] = useState(false);

    const menuItems = ["About", "Skills", "Projects", "Achievements", "Contact"];

    return (
        <nav>
            <div>
                <a href="#">
                    Ethan Newiss
                </a>

                <button onClick={() => setOpen(!open)}> {open ? "✕" : "☰"}</button>

                <ul>
                    {menuItems.map((item, index) => (
                        <li key={index}>
                            <a href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)}>
                                {item}
                            </a>
                        </li>
                    ))}
                </ul>

                <a
                    href="https://docs.google.com/document/d/1CQp5CApyHOTp70NrTtgSeIAvOunVLe-k_ZdpfKZP-qo/edit?tab=t.0"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    aria-label="View Ethan's CV (opens in a new tab)"
                >
                    CV
                </a>
            </div>
        </nav>
    );
}
