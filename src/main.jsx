import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import '@fontsource-variable/inter-tight';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import './styles.css';
import { SiteProvider } from './lib/SiteContext';
import Site from './Site';
import Admin from './admin/Admin';

// Restore a locally chosen accent colour before first paint.
try {
  const savedAccent = localStorage.getItem('acurastudio.accent');
  if (savedAccent) document.documentElement.style.setProperty('--lime', savedAccent);
} catch {
  /* storage unavailable */
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <SiteProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Site />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Site />} />
        </Routes>
      </BrowserRouter>
    </SiteProvider>
  </React.StrictMode>
);
