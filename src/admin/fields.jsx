import ImagePicker from './ImagePicker';

export { default as ImagePickerBase } from './ImagePicker';

/** Small, dependency-free field primitives shared by every admin panel. */

export function Field({ label, hint, children }) {
  return (
    <label className="field">
      <span className="field__label">{label}</span>
      {children}
      {hint && <span className="field__hint">{hint}</span>}
    </label>
  );
}

export function Text({ label, value, onChange, hint, placeholder }) {
  return (
    <Field label={label} hint={hint}>
      <input
        type="text"
        value={value ?? ''}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </Field>
  );
}

export function Area({ label, value, onChange, hint, rows = 4 }) {
  return (
    <Field label={label} hint={hint}>
      <textarea rows={rows} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
    </Field>
  );
}

export function Select({ label, value, onChange, options, hint }) {
  return (
    <Field label={label} hint={hint}>
      <select value={value ?? ''} onChange={(e) => onChange(e.target.value)}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

export function Toggle({ label, checked, onChange }) {
  return (
    <label className="toggle">
      <input type="checkbox" checked={Boolean(checked)} onChange={(e) => onChange(e.target.checked)} />
      <span>{label}</span>
    </label>
  );
}

export function ImageField({ label, value, onChange, notify, hint }) {
  return (
    <div className="field">
      <span className="field__label">{label}</span>
      <ImagePicker value={value} onChange={onChange} notify={notify} />
      {hint && <span className="field__hint">{hint}</span>}
    </div>
  );
}

/** Repeatable list editor with add / remove / reorder. */
export function Repeatable({ label, items, onChange, blank, render, addLabel }) {
  const list = Array.isArray(items) ? items : [];
  const update = (index, patch) =>
    onChange(list.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  const move = (index, delta) => {
    const next = [...list];
    const target = index + delta;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  return (
    <section className="repeat">
      <div className="repeat__head">
        <h3>{label}</h3>
        <button type="button" className="btn btn--sm" onClick={() => onChange([...list, { ...blank }])}>
          + {addLabel || 'Add'}
        </button>
      </div>
      <div className="repeat__items">
        {list.map((item, index) => (
          <div className="repeat__item" key={index}>
            <div className="repeat__tools">
              <span className="repeat__num">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <button type="button" onClick={() => move(index, -1)} aria-label="Move up" disabled={index === 0}>
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => move(index, 1)}
                  aria-label="Move down"
                  disabled={index === list.length - 1}
                >
                  ↓
                </button>
                <button
                  type="button"
                  className="is-danger"
                  onClick={() => onChange(list.filter((_, i) => i !== index))}
                  aria-label="Remove"
                >
                  ✕
                </button>
              </div>
            </div>
            {render(item, index, (patch) => update(index, patch))}
          </div>
        ))}
        {!list.length && <p className="repeat__empty">Nothing here yet.</p>}
      </div>
    </section>
  );
}

/**
 * Edits a flat list of short strings (feature bullets, tags) as one field per
 * line, which is far faster to use than a repeatable block of single inputs.
 */
export function ListField({ label, value, onChange, hint, rows = 6 }) {
  return (
    <Field label={label} hint={hint}>
      <textarea
        rows={rows}
        value={(Array.isArray(value) ? value : []).join('\n')}
        onChange={(e) =>
          onChange(
            e.target.value
              .split('\n')
              .map((line) => line.trim())
              .filter(Boolean)
          )
        }
        placeholder="One per line"
      />
    </Field>
  );
}
