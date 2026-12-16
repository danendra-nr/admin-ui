import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import PageDashboard from "./latihan/pages/PageDashboard.jsx";
import Parent from "./latihan/Parent.jsx";
import { ThemeContextProvider } from "./context/themeContext.jsx";
import Form from "./latihan/Form.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeContextProvider>
      {/* <App /> */}
      <Form />
    </ThemeContextProvider>
  </StrictMode>,
);
