import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { preloadRoute } from "@/app/pages";
import "./styles.css";

const container = document.getElementById("root")!;
const tree = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Pre-rendered pages hydrate; the dev server (empty root) renders from scratch.
if (container.firstElementChild) {
  void preloadRoute(window.location.pathname).finally(() =>
    hydrateRoot(container, tree),
  );
} else {
  createRoot(container).render(tree);
}
