import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { debug } from "./lib/debug";

debug.log('main.tsx', 'Starting React app...');
debug.log('main.tsx', 'Environment:', import.meta.env.MODE);
debug.log('main.tsx', 'Base URL:', import.meta.env.BASE_URL);

const rootElement = document.getElementById("root");
debug.log('main.tsx', 'Root element found:', !!rootElement);

if (rootElement) {
  debug.log('main.tsx', 'Creating React root and rendering App...');
  createRoot(rootElement).render(<App />);
} else {
  debug.error('main.tsx', 'Root element not found!');
}
