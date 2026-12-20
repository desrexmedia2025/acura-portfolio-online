import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_CATEGORIES, DEFAULT_CONTENT, DEFAULT_PROJECTS } from '../data/seed';
import { fetchRevision, fetchSite } from './api';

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
  const [liveDraft, setLiveDraft] = useState(false);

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

  // The admin is the master copy. Every open screen watches a tiny revision
  // endpoint and refetches only when the stamp moves, so an edit made on a
  // phone reaches a laptop (and any visitor's browser) within a few seconds.
  // While the admin editor is open it keeps its own draft, so we stop pushing
  // updates into it — otherwise someone's half-finished edit would be wiped.
  useEffect(() => {
    let cancelled = false;
    let stamp = null;
    let inFlight = false;

    const editing = () => {
      try {
        return window.location.pathname.startsWith('/admin');
      } catch {
        return false;
      }
    };

    const check = async ({ force = false } = {}) => {
      if (cancelled || inFlight) return;
      if (document.visibilityState !== 'visible') return;
      if (editing()) return;
      inFlight = true;
      try {
        const next = await fetchRevision();
        if (cancelled) return;
        if (stamp === null) {
          stamp = next;
          // First probe after mount: content is already loaded, nothing to do.
          return;
        }
        if (next !== stamp || force) {
          stamp = next;
          await refresh();
          setLiveDraft(true);
          window.setTimeout(() => setLiveDraft(false), 2400);
        }
      } catch {
        /* offline or transient — try again on the next tick */
      } finally {
        inFlight = false;
      }
    };

    check();
    const timer = window.setInterval(check, 10000);

    const onVisible = () => {
      if (document.visibilityState === 'visible') check({ force: true });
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
    const list = Array.isArray(content?.categories) ? content.categories : DEFAULT_CATEGORIES;
    return list.filter((c) => used.has(c.id));
  }, [projects, content?.categories]);

  const value = useMemo(
    () => ({ content, projects, categories, storage, loading, liveDraft, refresh, setContent }),
    [content, projects, categories, storage, loading, liveDraft, refresh]
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}

export const categoryLabel = (id, categories = DEFAULT_CATEGORIES) =>
  categories.find((category) => category.id === id)?.label || id;
