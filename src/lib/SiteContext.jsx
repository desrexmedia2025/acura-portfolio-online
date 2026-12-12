import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_CATEGORIES, DEFAULT_CONTENT, DEFAULT_PROJECTS } from '../data/seed';
import { fetchSite } from './api';

const SiteContext = createContext(null);

const mergeDeep = (base, override) => {
  if (Array.isArray(override)) return override;
  if (override && typeof override === 'object' && !Array.isArray(base)) {
    const out = { ...base };
    for (const key of Object.keys(override)) {
      out[key] = mergeDeep(base?.[key], override[key]);
    }
    return out;
  }
  return override === undefined ? base : override;
};

export function SiteProvider({ children }) {
  const [content, setContent] = useState(DEFAULT_CONTENT);
  const [projects, setProjects] = useState(DEFAULT_PROJECTS);
  const [storage, setStorage] = useState('seed');
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const data = await fetchSite();
      setContent(mergeDeep(DEFAULT_CONTENT, data.content || {}));
      setProjects(Array.isArray(data.projects) && data.projects.length ? data.projects : DEFAULT_PROJECTS);
      setStorage(data.storage || 'seed');
    } catch {
      // Offline / static preview — keep the seeded defaults.
      setContent(DEFAULT_CONTENT);
      setProjects(DEFAULT_PROJECTS);
      setStorage('seed');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // Keep every open tab current. A save on a phone shows up on a laptop (and
  // on other visitors' screens) within a few seconds without a reload.
  // Skipped while the tab is hidden to save quota, and refreshed on return.
  useEffect(() => {
    let cancelled = false;

    const sync = () => {
      if (!cancelled && document.visibilityState === 'visible') refresh();
    };

    const timer = window.setInterval(sync, 20000);

    const onVisible = () => {
      if (document.visibilityState === 'visible') refresh();
    };
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('focus', onVisible);

    return () => {
      cancelled = true;
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('focus', onVisible);
    };
  }, [refresh]);

  useEffect(() => {
    document.title = content?.seo?.title || 'Acurastudio';
    const meta = document.querySelector('meta[name="description"]');
    if (meta && content?.seo?.description) meta.setAttribute('content', content.seo.description);
  }, [content?.seo?.title, content?.seo?.description]);

  const categories = useMemo(() => {
    const used = new Set(projects.map((p) => p.category));
    return DEFAULT_CATEGORIES.filter((c) => used.has(c.id));
  }, [projects]);

  const value = useMemo(
    () => ({ content, projects, categories, storage, loading, refresh, setContent }),
    [content, projects, categories, storage, loading, refresh]
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}

export const categoryLabel = (id) =>
  DEFAULT_CATEGORIES.find((c) => c.id === id)?.label || id;
