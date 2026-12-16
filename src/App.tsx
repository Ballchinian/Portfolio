import { Routes, Route, useNavigate, useHref } from "react-router";
import { RouterProvider } from "react-aria-components";
import Homepage from "./pages/Homepage/Homepage";
import Evidence from "./pages/Evidence/Evidence";
import { useScrollToHash } from "./hooks/useScrollToHash";

const ABSOLUTE_URL = /^[a-z][a-z\d+.-]*:/i;

function useLinkHref(href: string) {
    const routerHref = useHref(href);
    return ABSOLUTE_URL.test(href) ? href : routerHref;
}

export default function App() {
    const navigate = useNavigate();
    useScrollToHash();

    return (
        <RouterProvider navigate={navigate} useHref={useLinkHref}>
            <Routes>
                <Route path="/" element={<Homepage />} />
                <Route path="/evidence" element={<Evidence />} />
            </Routes>
        </RouterProvider>
    );
}
