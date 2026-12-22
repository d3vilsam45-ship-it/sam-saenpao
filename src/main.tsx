import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import AdminApp from './admin/AdminApp.tsx';
import './index.css';

// The Services page (src/ServicesPage.tsx) is kept in the code but hidden while the site is a portfolio.
// Old /services links go to the home page.
if (window.location.pathname.startsWith('/services')) {
  window.history.replaceState(null, '', '/');
}

const isAdmin = window.location.pathname.startsWith('/admin');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isAdmin ? <AdminApp /> : <App />}
  </StrictMode>,
);
