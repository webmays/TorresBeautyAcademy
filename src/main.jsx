import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router";
import { SmoothScrollProvider } from "./context/SmoothScrollContext";
import { App } from "./App";
import "./styles/index.css";

if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

const navigationEntry = performance.getEntriesByType("navigation")[0];
if (navigationEntry?.type === "reload" && window.location.hash) {
  window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
}

window.scrollTo(0, 0);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <SmoothScrollProvider>
        <App />
      </SmoothScrollProvider>
    </BrowserRouter>
  </React.StrictMode>
);
