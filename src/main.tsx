import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { ThemeProvider } from "@mui/material";
import { defaultTheme } from "./themes/defaultTheme.ts";
import { AppWrapper } from "./context/index.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppWrapper>
      <ThemeProvider theme={defaultTheme}>
        <App />
      </ThemeProvider>
    </AppWrapper>
  </StrictMode>
);
