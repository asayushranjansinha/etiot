import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import { App, AppProviders } from "@/app";
import "./index.css";
import { AppProviders } from "./app";
import { App } from "./app/App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppProviders>
      <App />
    </AppProviders>
  </StrictMode>
);
