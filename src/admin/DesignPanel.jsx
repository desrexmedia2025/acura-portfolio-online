import { useState } from 'react';

/**
 * Design controls. Accent colour is applied live to the public page via a CSS
 * variable so the studio can retheme without a rebuild.
 */
const SWATCHES = [
  { name: 'Lime', value: '#c9f04d' },
  { name: 'Citrus', value: '#e9f75b' },
  { name: 'Tangerine', value: '#ff6a3d' },
  { name: 'Clay', value: '#d9694a' },
  { name: 'Sky', value: '#7ec8f2' },
  { name: 'Mint', value: '#8fe3b0' },
  { name: 'Gold', value: '#e8c65a' },
  { name: 'Violet', value: '#b9a4ff' },
];

const KEY = 'acurastudio.accent';

export default function DesignPanel({ notify }) {
  const read = () => {
    try {
      return localStorage.getItem(KEY) || '#c9f04d';
    } catch {
      return '#c9f04d';
    }
  };
  const [accent, setAccent] = useState(read);

  const apply = (value) => {
    setAccent(value);
    try {
      localStorage.setItem(KEY, value);
    } catch {
      /* private mode — preview only */
    }
    document.documentElement.style.setProperty('--lime', value);
    notify('Accent colour updated on this device.');
  };

  return (
    <div className="panel">
      <div className="panel__head">
        <div>
          <h2>Design</h2>
          <p>Quick visual tweaks for the public site.</p>
        </div>
      </div>

      <div className="panel__scroll">
        <section className="group">
          <h3>Accent colour</h3>
          <p className="group__note">
            The accent is used on buttons, tags and highlights. It previews instantly on this device —
            to make it permanent, set the same value in <code>src/styles.css</code>.
          </p>
          <div className="swatches">
            {SWATCHES.map((swatch) => (
              <button
                key={swatch.value}
                type="button"
                className={`swatch ${accent === swatch.value ? 'is-active' : ''}`}
                style={{ background: swatch.value }}
                onClick={() => apply(swatch.value)}
                aria-label={swatch.name}
                title={swatch.name}
              />
            ))}
            <label className="swatch swatch--custom" title="Custom colour">
              <input type="color" value={accent} onChange={(e) => apply(e.target.value)} />
              <span>Custom</span>
            </label>
          </div>
        </section>

        <section className="group">
          <h3>Where to change more</h3>
          <ul className="notes">
            <li>
              <strong>Type</strong> — fonts are set in <code>src/styles.css</code> under{' '}
              <code>--font-display</code> and <code>--font-mono</code>.
            </li>
            <li>
              <strong>Layout</strong> — spacing scale lives in <code>--pad</code> and the grid rules in
              the same file.
            </li>
            <li>
              <strong>Logo</strong> — the mark is text-based; change the logo text under{' '}
              <em>Content → Brand</em>.
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
