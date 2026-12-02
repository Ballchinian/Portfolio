import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import Homepage from "./pages/Homepage/Homepage";
import Evidence from "./pages/Evidence/Evidence";

import "./portfolio.css";


createRoot(document.getElementById("root")).render(
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/evidence" element={<Evidence />} />
        </Routes>
    </BrowserRouter>
);
