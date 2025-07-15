import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Run from "./Run.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Run />
  </StrictMode>
);
