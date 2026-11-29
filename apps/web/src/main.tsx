import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./styles/tokens.css";
import "./styles/header.css";
import "./styles/home.css";
import "./styles/roadmap.css";

const container = document.getElementById("root");

if (!container) {
  throw new Error("Elemen #root tidak ditemukan di index.html");
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>
);
