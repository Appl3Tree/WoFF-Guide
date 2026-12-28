import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/fraunces/600.css';
import '@fontsource/fraunces/700.css';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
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
