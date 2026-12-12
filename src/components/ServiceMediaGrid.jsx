import { videoEmbed } from '../lib/media';
import Icon from './Icon';

/**
 * The media grid under a service. Renders uploaded images, direct video files
 * and YouTube/Vimeo links in one mosaic. Without media it falls back to the
 * large icon panel, so a service never looks unfinished.
 */
export default function ServiceMediaGrid({ service, index }) {
  const media = (service.media || []).filter((m) => m?.url);
  const hasMedia = media.length > 0;

  return (
    <figure className={`svc-grid ${hasMedia ? 'has-media' : 'is-empty'}`}>
      {hasMedia ? (
        <div className={`svc-grid__mosaic n-${Math.min(media.length, 4)}`}>
          {media.map((item, i) => {
            const embed = item.type === 'video' ? videoEmbed(item.url) : null;

            return (
              <div className="svc-grid__cell" key={`${item.url}-${i}`}>
                {embed?.kind === 'iframe' && (
                  <iframe
                    src={embed.src}
                    title={item.caption || `${service.title} video`}
                    loading="lazy"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                )}

                {embed?.kind === 'video' && (
                  <video src={embed.src} controls preload="metadata" playsInline />
                )}

                {!embed && item.type === 'video' && (
                  <span className="svc-grid__broken">
                    <Icon name="video" size={20} />
                    Video link not recognised
                  </span>
                )}

                {item.type !== 'video' && (
                  <img src={item.url} alt={item.caption || `${service.title} work`} loading="lazy" />
                )}

                {item.caption && <figcaption>{item.caption}</figcaption>}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="svc-media">
          <span className="svc-media__num" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="svc-media__icon">
            <Icon name={service.icon} size={40} />
          </span>
          <span className="svc-media__label">{service.title}</span>
        </div>
      )}
    </figure>
  );
}
