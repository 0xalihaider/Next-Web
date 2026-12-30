import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Self-hosted fonts: bundled with the app, no third-party font requests.
import '@fontsource-variable/funnel-display/wght.css';
import '@fontsource-variable/funnel-sans/wght.css';
import './styles/globals.css';
import { App } from './showcase/App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
