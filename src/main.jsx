import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import '@fontsource/anton';
import '@fontsource-variable/manrope';
import 'bootstrap-icons/font/bootstrap-icons.min.css';
import './styles/index.css';

import { App } from './App';
import { TrayProvider } from './context/TrayContext';
import { LanguageProvider } from './i18n/LanguageContext';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LanguageProvider>
      <TrayProvider>
        <App />
      </TrayProvider>
    </LanguageProvider>
  </StrictMode>,
);
