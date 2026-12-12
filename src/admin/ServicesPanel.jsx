import { useEffect, useState } from 'react';
import { saveContent } from '../lib/api';
import { Field } from './fields';
import ImagePicker from './ImagePicker';
import Icon from '../components/Icon';
import { mediaLabel, videoEmbed } from '../lib/media';

/**
 * Service grids — one block per discipline. Each block controls the media that
 * sits opposite the copy on /services: uploaded images, plus video links for
 * YouTube, Vimeo or a hosted MP4.
 */
export default function ServicesPanel({ content, onSaved, notify }) {
  const [draft, setDraft] = useState(content);
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [open, setOpen] = useState(0);

  useEffect(() => {
    setDraft(content);
    setDirty(false);
  }, [content]);

  const services = draft.services || [];

  const patch = (index, next) => {
    setDirty(true);
    setDraft((prev) => ({
      ...prev,
      services: prev.services.map((s, i) => (i === index ? { ...s, ...next } : s)),
    }));
  };

  const setMedia = (index, media) => patch(index, { media });

  const addImage = (index, url) => {
    if (!url) return;
    const current = services[index].media || [];
    setMedia(index, [...current, { type: 'image', url, caption: '' }]);
  };

  const addVideo = (index, url) => {
    if (!url) return;
    if (!videoEmbed(url)) {
      const ok = window.confirm(
        'That link is not a YouTube, Vimeo or direct .mp4/.webm URL. The embed may not play.\n\nAdd it anyway?'
      );
      if (!ok) return;
    }
    const current = services[index].media || [];
    setMedia(index, [...current, { type: 'video', url, caption: '' }]);
  };

  const updateItem = (index, itemIndex, next) => {
    const current = services[index].media || [];
    setMedia(
      index,
      current.map((m, i) => (i === itemIndex ? { ...m, ...next } : m))
    );
  };

  const removeItem = (index, itemIndex) => {
    const current = services[index].media || [];
    setMedia(
      index,
      current.filter((_, i) => i !== itemIndex)
    );
  };

  const moveItem = (index, itemIndex, delta) => {
    const current = [...(services[index].media || [])];
    const target = itemIndex + delta;
    if (target < 0 || target >= current.length) return;
    [current[itemIndex], current[target]] = [current[target], current[itemIndex]];
    setMedia(index, current);
  };

  const save = async () => {
    setSaving(true);
    try {
      await saveContent(draft);
      await onSaved();
      setDirty(false);
      notify('Service grids saved — the live page is updated.');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="panel">
      <div className="panel__head">
        <div>
          <h2>Service grids</h2>
          <p>The images and videos shown beside each service on the services page.</p>
        </div>
        <button className="btn btn--solid btn--sm" onClick={save} disabled={saving || !dirty}>
          {saving ? 'Saving…' : dirty ? 'Save changes' : 'Saved'}
        </button>
      </div>

      <div className="panel__scroll">
        <p className="grid-note">
          Images upload straight to your library (4&nbsp;MB each). Videos are linked, not uploaded —
          paste a YouTube, Vimeo or <code>.mp4</code> URL.
        </p>

        {services.map((service, index) => {
          const media = service.media || [];
          const isOpen = open === index;

          return (
            <section className={`grid-block ${isOpen ? 'is-open' : ''}`} key={service.title}>
              <button
                type="button"
                className="grid-block__head"
                onClick={() => setOpen(isOpen ? -1 : index)}
                aria-expanded={isOpen}
              >
                <span className="grid-block__icon">
                  <Icon name={service.icon} size={18} />
                </span>
                <span className="grid-block__title">
                  <strong>{service.title}</strong>
                  <span>
                    {media.length
                      ? `${media.length} item${media.length === 1 ? '' : 's'}`
                      : 'No media — showing the icon panel'}
                  </span>
                </span>
                <span className="grid-block__chev" aria-hidden="true" />
              </button>

              {isOpen && (
                <div className="grid-block__body">
                  <div className="grid-block__toolbar">
                    <div className="grid-block__picker">
                      <span className="field__label">Add an image</span>
                      <ImagePicker
                        value={media[0]?.type === 'image' ? media[0].url : ''}
                        onChange={(url) => addImage(index, url)}
                        notify={notify}
                      />
                    </div>

                    <form
                      className="grid-block__video"
                      onSubmit={(e) => {
                        e.preventDefault();
                        const input = e.currentTarget.elements.videoUrl;
                        addVideo(index, input.value.trim());
                        input.value = '';
                      }}
                    >
                      <Field label="Add a video by link" hint="YouTube, Vimeo, or a hosted .mp4 / .webm">
                        <input name="videoUrl" type="url" placeholder="https://youtube.com/watch?v=…" />
                      </Field>
                      <button type="submit" className="btn btn--sm btn--solid">
                        Add video
                      </button>
                    </form>
                  </div>

                  {media.length === 0 ? (
                    <p className="repeat__empty">
                      Nothing yet. Add an image or a video link and it appears in the grid beside this
                      service.
                    </p>
                  ) : (
                    <ul className="media-list">
                      {media.map((item, i) => {
                        const isVid = item.type === 'video';
                        return (
                          <li className="media-item" key={`${item.url}-${i}`}>
                            <span className="media-item__thumb">
                              {isVid ? (
                                <span className="media-item__play">
                                  <Icon name="video" size={18} />
                                </span>
                              ) : (
                                <img src={item.url} alt="" />
                              )}
                            </span>

                            <span className="media-item__meta">
                              <strong>{mediaLabel(item)}</strong>
                              <span className="media-item__url">{item.url.slice(0, 58)}…</span>
                              <input
                                type="text"
                                className="media-item__caption"
                                placeholder="Caption (optional)"
                                value={item.caption || ''}
                                onChange={(e) => updateItem(index, i, { caption: e.target.value })}
                              />
                            </span>

                            <span className="media-item__tools">
                              <button type="button" onClick={() => moveItem(index, i, -1)} disabled={i === 0} aria-label="Move up">
                                ↑
                              </button>
                              <button
                                type="button"
                                onClick={() => moveItem(index, i, 1)}
                                disabled={i === media.length - 1}
                                aria-label="Move down"
                              >
                                ↓
                              </button>
                              <button
                                type="button"
                                className="is-danger"
                                onClick={() => removeItem(index, i)}
                                aria-label="Remove"
                              >
                                ✕
                              </button>
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
