import { useCallback, useEffect, useState } from 'react';
import { useSite } from '../lib/SiteContext';
import { checkLogin, clearPass, getPass, setPass } from '../lib/api';
import ContentPanel from './ContentPanel';
import HomePanel from './HomePanel';
import ServicesPanel from './ServicesPanel';
import ProjectsPanel from './ProjectsPanel';
import LibraryPanel from './LibraryPanel';
import DesignPanel from './DesignPanel';

const TABS = [
  { id: 'home', label: 'Home page' },
  { id: 'services', label: 'Services' },
  { id: 'content', label: 'Content' },
  { id: 'projects', label: 'Projects' },
  { id: 'library', label: 'Uploads' },
  { id: 'design', label: 'Design' },
];

export default function Admin() {
  const { content, projects, storage, refresh } = useSite();
  const [authed, setAuthed] = useState(false);
  const [checking, setChecking] = useState(true);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [tab, setTab] = useState('content');
  const [toast, setToast] = useState(null);

  const notify = useCallback((message, tone = 'ok') => {
    setToast({ message, tone });
    window.setTimeout(() => setToast(null), 3200);
  }, []);

  // Restore an existing session on load.
  useEffect(() => {
    if (!getPass()) {
      setChecking(false);
      return;
    }
    checkLogin()
      .then(() => setAuthed(true))
      .catch(() => clearPass())
      .finally(() => setChecking(false));
  }, []);

  const signIn = async (event) => {
    event.preventDefault();
    setError('');
    setChecking(true);
    try {
      setPass(password);
      await checkLogin();
      setAuthed(true);
      setPassword('');
      await refresh();
    } catch (err) {
      clearPass();
      setError(err.message);
    } finally {
      setChecking(false);
    }
  };

  if (checking && !authed) {
    return (
      <div className="admin admin--gate">
        <div className="admin-gate">
          <span className="eyebrow">Acurastudio</span>
          <h1>Signing in…</h1>
        </div>
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="admin admin--gate">
        <form className="admin-gate" onSubmit={signIn}>
          <span className="eyebrow">Acurastudio · Admin</span>
          <h1>Sign in</h1>
          <p className="admin-gate__note">
            Enter the studio password to manage the website.
          </p>
          <label className="field">
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus
              autoComplete="current-password"
              required
            />
          </label>
          {error && <p className="admin-gate__error" role="alert">{error}</p>}
          <button className="btn btn--solid admin-gate__btn" type="submit" disabled={checking}>
            {checking ? 'Checking…' : 'Enter admin'}
          </button>
          <a className="admin-gate__back" href="/">
            ← Back to the site
          </a>
        </form>
      </div>
    );
  }

  return (
    <div className="admin">
      <header className="admin__bar">
        <a className="admin__brand" href="/">
          <span className="admin__mark">A</span>
          <span>
            <strong>ACURASTUDIO</strong>
            <small>Admin</small>
          </span>
        </a>
        <div className="admin__status">
          <span className={`pill pill--${storage}`}>
            {storage === 'database' ? 'Database connected' : 'Preview data'}
          </span>
          <a className="admin__link" href="/" target="_blank" rel="noreferrer">
            View site ↗
          </a>
          <button
            type="button"
            className="admin__link"
            onClick={() => {
              clearPass();
              setAuthed(false);
            }}
          >
            Sign out
          </button>
        </div>
      </header>

      <nav className="admin__tabs" aria-label="Admin sections">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={tab === item.id ? 'is-active' : ''}
            onClick={() => setTab(item.id)}
            aria-current={tab === item.id ? 'page' : undefined}
          >
            {item.label}
            {item.id === 'projects' && <span>{projects.length}</span>}
          </button>
        ))}
      </nav>

      <main className="admin__main">
        {tab === 'home' && <HomePanel content={content} onSaved={refresh} notify={notify} />}
        {tab === 'services' && <ServicesPanel content={content} onSaved={refresh} notify={notify} />}
        {tab === 'content' && <ContentPanel content={content} onSaved={refresh} notify={notify} />}
        {tab === 'projects' && <ProjectsPanel projects={projects} onChanged={refresh} notify={notify} />}
        {tab === 'library' && <LibraryPanel notify={notify} onChanged={refresh} />}
        {tab === 'design' && <DesignPanel content={content} onSaved={refresh} notify={notify} />}
      </main>

      {toast && (
        <div className={`toast toast--${toast.tone === 'error' ? 'error' : 'ok'}`} role="status">
          {toast.message}
        </div>
      )}
    </div>
  );
}
