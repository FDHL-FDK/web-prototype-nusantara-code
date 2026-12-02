import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./styles/tokens.css";
import "./styles/header.css";
import "./styles/hero.css";
import "./styles/discover.css";
import "./styles/about.css";
import "./styles/services.css";
import "./styles/blog.css";
import "./styles/contact.css";
import "./styles/footer.css";
import "./styles/reveal.css";
import "./styles/roadmap.css";
import "./styles/blog-detail.css";
import "./styles/projects.css";
import "./styles/playground.css";

const container = document.getElementById("root");

if (!container) {
  throw new Error("Elemen #root tidak ditemukan di index.html");
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>
);
