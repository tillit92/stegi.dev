import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
// Self-hosted Geist (no request to Google)
import "@fontsource-variable/geist";
import "./index.css";

const root = document.getElementById("root");
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// The build prerenders the home page (scripts/prerender.mjs). Hydrate it only
// when the HTML matches: not on other paths, and not under reduced motion,
// where the first render has no hidden start states.
const canHydrate =
  root.dataset.prerendered === window.location.pathname &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canHydrate) {
  ReactDOM.hydrateRoot(root, app);
} else {
  ReactDOM.createRoot(root).render(app);
}
