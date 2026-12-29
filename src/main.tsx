import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/fredoka/500.css';
import '@fontsource/fredoka/600.css';
import '@fontsource/fredoka/700.css';
import '@fontsource/nunito/400.css';
import '@fontsource/nunito/600.css';
import '@fontsource/nunito/700.css';
import '@fontsource/fira-code/400.css';
import '@fontsource/fira-code/500.css';
import './index.css';
import App from './App';
import { GuideProgressProvider } from './hooks/useGuideProgress';
import { THEME_MIRROR_KEY } from './lib/storage';

// Synchronize saved Twilight Dark class prior to initial render without touching inline style attributes.
try {
  if (window.localStorage.getItem(THEME_MIRROR_KEY) === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
} catch {
  // Ignore storage restrictions
}

const rootEl = document.getElementById('root');
if (!rootEl) {
  throw new Error('Root mount element not found.');
}

createRoot(rootEl).render(
  <StrictMode>
    <GuideProgressProvider>
      <App />
    </GuideProgressProvider>
  </StrictMode>,
);
