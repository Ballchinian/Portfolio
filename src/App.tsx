import { Routes, Route, useNavigate, useHref, useLocation } from "react-router";
import { RouterProvider } from "react-aria-components";
import { Card } from "@ethannewiss/ui-react";
import Navbar, { type NavItem } from "./components/Navbar/Navbar";
import Contact from "./components/Contact/Contact";
import Homepage, { HOME_SECTIONS } from "./pages/Homepage/Homepage";
import Evidence from "./pages/Evidence/Evidence";
import { useScrollToHash } from "./hooks/useScrollToHash";

const ABSOLUTE_URL = /^[a-z][a-z\d+.-]*:/i;

function useLinkHref(href: string) {
    const routerHref = useHref(href);
    return ABSOLUTE_URL.test(href) ? href : routerHref;
}

const HOME_NAV: NavItem[] = [
    ...HOME_SECTIONS.map(({ id, label }) => ({ label, href: `#${id}` })),
    { label: "Contact", href: "#contact" },
];

const EVIDENCE_NAV: NavItem[] = [
    { label: "Home", href: "/" },
    { label: "Contact", href: "#contact" },
];

export default function App() {
    const navigate = useNavigate();
    const { pathname } = useLocation();
    useScrollToHash();

    return (
        <RouterProvider navigate={navigate} useHref={useLinkHref}>
            <a className="skip-link" href="#main">
                Skip to main content
            </a>
            <Navbar
                items={pathname === "/evidence" ? EVIDENCE_NAV : HOME_NAV}
            />
            <main id="main" tabIndex={-1}>
                <Routes>
                    <Route path="/" element={<Homepage />} />
                    <Route path="/evidence" element={<Evidence />} />
                </Routes>
            </main>
            <footer id="contact">
                <Card variant="dark">
                    <Contact />
                </Card>
            </footer>
        </RouterProvider>
    );
}
