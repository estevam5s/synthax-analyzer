import { createRoot } from "react-dom/client";
import { ScrollFX } from "./ScrollFX";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(<><ScrollFX />
<App /></>);
