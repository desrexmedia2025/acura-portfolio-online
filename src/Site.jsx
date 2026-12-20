import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Topbar from './components/Topbar';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import { useScrollProgress, useParallax } from './lib/useMotion';
import { useReveal } from './lib/useReveal';

/**
 * Shared shell for every public page: skip link, glass navbar, routed
 * content, footer. Scroll position resets on navigation.
 */
export default function Site() {
  const { pathname, hash } = useLocation();

  useScrollProgress();
  useParallax();
  // Runs on every route. Individual pages used to call this themselves, which
  // meant any page that forgot left its content stuck at opacity 0.
  useReveal([pathname]);

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="page">
      <a className="skip" href="#top">
        Skip to content
      </a>

      <Topbar />

      <main id="top">
        <Outlet />
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}
