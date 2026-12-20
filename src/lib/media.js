/**
 * Shared media helpers for the services grid.
 *
 * Images are uploaded to the library and stored as data URLs. Videos are
 * referenced by URL — Vercel caps serverless request bodies at 4.5 MB, which
 * is far too small to hold a usable clip in the database.
 */

const YT =
  /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/i;
const VIMEO = /vimeo\.com\/(?:video\/)?(\d+)/i;

/** Turns a YouTube/Vimeo/direct URL into something an <iframe> or <video> can use. */
export function videoEmbed(url = '') {
  if (!url) return null;

  const yt = YT.exec(url);
  if (yt) {
    return {
      kind: 'iframe',
      src: `https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0&modestbranding=1`,
      label: 'YouTube',
    };
  }

  const vimeo = VIMEO.exec(url);
  if (vimeo) {
    return {
      kind: 'iframe',
      src: `https://player.vimeo.com/video/${vimeo[1]}?dnt=1`,
      label: 'Vimeo',
    };
  }

  if (/\.(mp4|webm|ogg|mov)(\?|#|$)/i.test(url) || url.startsWith('data:video/')) {
    return { kind: 'video', src: url, label: 'Video file' };
  }

  return null;
}

export const isVideo = (item) => item?.type === 'video';

/** A readable guess at what a media item is, for the admin list. */
export function mediaLabel(item) {
  if (!item?.url) return 'Empty';
  if (isVideo(item)) {
    const embed = videoEmbed(item.url);
    return embed?.label || 'Video link';
  }
  if (item.url.startsWith('data:')) return 'Uploaded image';
  return 'Image link';
}
