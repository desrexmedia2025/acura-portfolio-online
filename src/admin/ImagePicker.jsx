import { useRef, useState } from 'react';
import { uploadImage } from '../lib/api';

/** Choose an image: upload a new file, pick from the library, or paste a URL. */
export default function ImagePicker({ value, onChange, notify }) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState('upload');

  const handleFile = async (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      notify?.('Only image files are supported.', 'error');
      return;
    }
    if (file.size > 4_000_000) {
      notify?.('That image is over 4 MB — please compress it first.', 'error');
      return;
    }
    setBusy(true);
    try {
      const upload = await uploadImage(file);
      onChange(upload.url);
      notify?.('Image uploaded.');
    } catch (err) {
      notify?.(err.message, 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className={`picker ${busy ? 'is-busy' : ''}`}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        handleFile(e.dataTransfer.files?.[0]);
      }}
    >
      <div className="picker__preview">
        {value ? (
          <img src={value} alt="" />
        ) : (
          <span className="picker__empty">No image</span>
        )}
      </div>

      <div className="picker__controls">
        <div className="picker__modes">
          <button type="button" className={mode === 'upload' ? 'is-active' : ''} onClick={() => setMode('upload')}>
            Upload
          </button>
          <button type="button" className={mode === 'url' ? 'is-active' : ''} onClick={() => setMode('url')}>
            URL
          </button>
        </div>

        {mode === 'upload' ? (
          <>
            <button
              type="button"
              className="btn btn--sm btn--solid"
              onClick={() => inputRef.current?.click()}
              disabled={busy}
            >
              {busy ? 'Uploading…' : 'Choose file'}
            </button>
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
            <span className="picker__hint">or drop an image here · max 4 MB</span>
          </>
        ) : (
          <input
            className="picker__url"
            type="url"
            placeholder="https://…"
            value={value?.startsWith('data:') ? '' : value ?? ''}
            onChange={(e) => onChange(e.target.value)}
          />
        )}

        {value && (
          <button type="button" className="picker__clear" onClick={() => onChange('')}>
            Remove image
          </button>
        )}
      </div>
    </div>
  );
}
