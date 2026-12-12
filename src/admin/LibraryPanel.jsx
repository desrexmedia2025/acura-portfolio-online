import { useEffect, useRef, useState } from 'react';
import { deleteUpload, fetchLibrary, uploadImage } from '../lib/api';

const formatBytes = (bytes = 0) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1_048_576) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1_048_576).toFixed(1)} MB`;
};

export default function LibraryPanel({ notify, onChanged }) {
  const [uploads, setUploads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [confirmId, setConfirmId] = useState(null);
  const inputRef = useRef(null);

  const load = async () => {
    try {
      const data = await fetchLibrary();
      setUploads(data.uploads || []);
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFiles = async (files) => {
    const list = Array.from(files || []);
    if (!list.length) return;
    setBusy(true);
    let done = 0;
    for (const file of list) {
      if (!file.type.startsWith('image/')) {
        notify(`${file.name} is not an image.`, 'error');
        continue;
      }
      if (file.size > 4_000_000) {
        notify(`${file.name} is over 4 MB.`, 'error');
        continue;
      }
      try {
        await uploadImage(file);
        done += 1;
      } catch (err) {
        notify(err.message, 'error');
      }
    }
    setBusy(false);
    if (done) notify(`${done} image${done > 1 ? 's' : ''} uploaded.`);
    await load();
    onChanged?.();
  };

  const remove = async (id) => {
    setBusy(true);
    try {
      await deleteUpload(id);
      notify('Upload deleted.');
      setConfirmId(null);
      await load();
      onChanged?.();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="panel">
      <div className="panel__head">
        <div>
          <h2>Uploads</h2>
          <p>Every image uploaded through the admin. Deleting one also clears it from projects using it.</p>
        </div>
        <button className="btn btn--solid btn--sm" onClick={() => inputRef.current?.click()} disabled={busy}>
          {busy ? 'Working…' : 'Upload images'}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      <div
        className="panel__scroll"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFiles(e.dataTransfer.files);
        }}
      >
        {loading && <p className="repeat__empty">Loading uploads…</p>}

        {!loading && !uploads.length && (
          <div
            className="dropzone"
            onClick={() => inputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
          >
            <strong>Drop images here</strong>
            <span>or click to choose files · PNG, JPG, WEBP, SVG · max 4 MB each</span>
          </div>
        )}

        <div className="library">
          {uploads.map((upload) => (
            <figure className="library__item" key={upload.id}>
              <img src={upload.url} alt={upload.name} loading="lazy" />
              <figcaption>
                <strong title={upload.name}>{upload.name}</strong>
                <small>{formatBytes(upload.bytes)}</small>
              </figcaption>
              <div className="library__actions">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(upload.url);
                    notify('Image URL copied — paste it into any image field.');
                  }}
                >
                  Copy URL
                </button>
                {confirmId === upload.id ? (
                  <button type="button" className="is-danger" onClick={() => remove(upload.id)}>
                    Confirm delete
                  </button>
                ) : (
                  <button type="button" className="is-danger" onClick={() => setConfirmId(upload.id)}>
                    Delete
                  </button>
                )}
              </div>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
