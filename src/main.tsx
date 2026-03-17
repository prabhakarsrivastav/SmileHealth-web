import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { debug } from "./lib/debug";

debug.log('main.tsx', 'Starting React app...');
debug.log('main.tsx', 'Environment:', import.meta.env.MODE);
debug.log('main.tsx', 'Base URL:', import.meta.env.BASE_URL);

// Handle chunk loading errors gracefully
let chunkFailedMessage = false;
window.addEventListener('error', (event) => {
  if (/Loading chunk (\d)+ failed/g.test(event.message)) {
    if (!chunkFailedMessage) {
      // Prevent infinite refresh loops
      chunkFailedMessage = true;
      debug.error('main.tsx', 'Chunk loading failed, attempting to reload:', event.message);
      
      // Show error UI and reload after 2 seconds
      if (typeof window !== 'undefined' && (window as any).showChunkError) {
        (window as any).showChunkError();
      }
      
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    }
  }
});

// Also handle dynamicImport errors
window.addEventListener('unhandledrejection', (event) => {
  if (/Failed to fetch|Loading chunk/i.test(event.reason?.message || String(event.reason))) {
    debug.error('main.tsx', 'Dynamic import failed:', event.reason);
    if (!chunkFailedMessage) {
      chunkFailedMessage = true;
      
      if (typeof window !== 'undefined' && (window as any).showChunkError) {
        (window as any).showChunkError();
      }
      
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    }
  }
});

const rootElement = document.getElementById("root");
debug.log('main.tsx', 'Root element found:', !!rootElement);

if (rootElement) {
  debug.log('main.tsx', 'Creating React root and rendering App...');
  try {
    createRoot(rootElement).render(<App />);
  } catch (error) {
    debug.error('main.tsx', 'Failed to render app:', error);
    if (typeof window !== 'undefined' && (window as any).showChunkError) {
      (window as any).showChunkError();
    }
  }
} else {
  debug.error('main.tsx', 'Root element not found!');
  console.error('Critical error: Root element not found in DOM');
}
