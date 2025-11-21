import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Manager, initState } from "./components/Context/MainContext.jsx";

createRoot(document.getElementById("root")).render(
  <Manager initState={initState}>
    <App />
  </Manager>
);
