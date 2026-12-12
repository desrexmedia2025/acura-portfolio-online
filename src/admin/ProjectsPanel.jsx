import { useState } from 'react';
import { createProject, deleteProject, updateProject } from '../lib/api';
import { DEFAULT_CATEGORIES } from '../data/seed';
import { categoryLabel } from '../lib/SiteContext';
import { Area, ImageField, Select, Text, Toggle } from './fields';

const BLANK = {
  title: '',
  category: 'web',
  scope: '',
  blurb: '',
  imageUrl: '',
  featured: false,
};

export default function ProjectsPanel({ projects, onChanged, notify }) {
  const [editing, setEditing] = useState(null);
  const [busy, setBusy] = useState(false);
  const [confirmId, setConfirmId] = useState(null);

  const startNew = () => setEditing({ ...BLANK, id: null });
  const startEdit = (project) => setEditing({ ...project });

  const save = async (event) => {
    event.preventDefault();
    if (!editing.title.trim()) return notify('Give the project a title.', 'error');
    setBusy(true);
    try {
      if (editing.id) {
        await updateProject(editing.id, {
          title: editing.title,
          category: editing.category,
          scope: editing.scope,
          blurb: editing.blurb,
          imageUrl: editing.imageUrl,
          featured: editing.featured,
          order: editing.order,
        });
        notify('Project updated.');
      } else {
        await createProject({
          ...editing,
          order: projects.length + 1,
        });
        notify('Project added to the portfolio.');
      }
      setEditing(null);
      await onChanged();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id) => {
    setBusy(true);
    try {
      await deleteProject(id);
      notify('Project removed.');
      setConfirmId(null);
      await onChanged();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setBusy(false);
    }
  };

  const set = (patch) => setEditing((prev) => ({ ...prev, ...patch }));

  return (
    <div className="panel">
      <div className="panel__head">
        <div>
          <h2>Projects</h2>
          <p>Add, edit, feature or remove portfolio work. Changes appear instantly.</p>
        </div>
        <button className="btn btn--solid btn--sm" onClick={startNew}>
          + New project
        </button>
      </div>

      <div className="panel__scroll">
        {editing && (
          <form className="editor" onSubmit={save}>
            <div className="editor__head">
              <h3>{editing.id ? 'Edit project' : 'New project'}</h3>
              <button type="button" className="editor__close" onClick={() => setEditing(null)}>
                ✕
              </button>
            </div>

            <div className="grid-2">
              <Text label="Title *" value={editing.title} onChange={(v) => set({ title: v })} placeholder="Sankofa Pay" />
              <Text label="Scope / type" value={editing.scope} onChange={(v) => set({ scope: v })} placeholder="Fintech platform" />
              <Select
                label="Discipline"
                value={editing.category}
                onChange={(v) => set({ category: v })}
                options={DEFAULT_CATEGORIES.map((c) => ({ value: c.id, label: c.label }))}
              />
              <Text label="Sort order" value={editing.order ?? ''} onChange={(v) => set({ order: Number(v) || 0 })} hint="Lower numbers show first" />
            </div>

            <Area label="Description" rows={3} value={editing.blurb} onChange={(v) => set({ blurb: v })} />

            <ImageField
              label="Project image"
              value={editing.imageUrl}
              onChange={(v) => set({ imageUrl: v })}
              notify={notify}
              hint="Upload a new image, paste a URL, or leave empty for a designed placeholder."
            />

            <Toggle label="Feature this project" checked={editing.featured} onChange={(v) => set({ featured: v })} />

            <div className="editor__actions">
              <button className="btn btn--solid btn--sm" type="submit" disabled={busy}>
                {busy ? 'Saving…' : editing.id ? 'Save project' : 'Add project'}
              </button>
              <button type="button" className="btn btn--sm" onClick={() => setEditing(null)}>
                Cancel
              </button>
            </div>
          </form>
        )}

        <table className="table">
          <thead>
            <tr>
              <th>Project</th>
              <th>Discipline</th>
              <th>Order</th>
              <th>Featured</th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project.id}>
                <td>
                  <div className="table__project">
                    <span className="table__thumb">
                      {project.imageUrl ? <img src={project.imageUrl} alt="" /> : <i>AS</i>}
                    </span>
                    <span>
                      <strong>{project.title}</strong>
                      <small>{project.scope || '—'}</small>
                    </span>
                  </div>
                </td>
                <td>
                  <span className="chip">{categoryLabel(project.category)}</span>
                </td>
                <td>{project.order ?? '—'}</td>
                <td>{project.featured ? '★' : '—'}</td>
                <td className="table__actions">
                  <button type="button" onClick={() => startEdit(project)}>
                    Edit
                  </button>
                  {confirmId === project.id ? (
                    <>
                      <button type="button" className="is-danger" onClick={() => remove(project.id)} disabled={busy}>
                        Confirm
                      </button>
                      <button type="button" onClick={() => setConfirmId(null)}>
                        No
                      </button>
                    </>
                  ) : (
                    <button type="button" className="is-danger" onClick={() => setConfirmId(project.id)}>
                      Delete
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!projects.length && <p className="repeat__empty">No projects yet — add your first one.</p>}
      </div>
    </div>
  );
}
