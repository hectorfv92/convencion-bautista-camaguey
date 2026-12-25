/** Client-safe helpers for previews of external video and photo links. */

const YOUTUBE_PATTERN =
  /(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{6,})/i;
const VIMEO_PATTERN = /vimeo\.com\/(?:video\/)?(\d{6,})/i;
const IMAGE_EXT = /\.(jpe?g|png|webp|gif|avif|svg|bmp)(?:[?#].*)?$/i;
const DIRECT_VIDEO = /^(?:\/|https?:\/\/).*\.(mp4|webm|ogg|mov)(?:[?#].*)?$/i;

export function youtubeId(url: string): string | null {
  const match = String(url || "").match(YOUTUBE_PATTERN);
  return match ? match[1] : null;
}

export function vimeoId(url: string): string | null {
  const match = String(url || "").match(VIMEO_PATTERN);
  return match ? match[1] : null;
}

export function isDirectVideoUrl(url: string): boolean {
  return DIRECT_VIDEO.test(String(url || "").trim());
}

/** True when the URL is likely to be an image file or a known image host. */
export function looksLikeImage(url: string): boolean {
  const value = String(url || "").trim();
  if (!value) return false;
  if (/^\/(?!\/)/.test(value)) return true;
  if (IMAGE_EXT.test(value)) return true;
  return /^https?:\/\/(?:i\.ytimg\.com|img\.youtube\.com|vumbnail\.com|i\.vimeocdn\.com)\//i.test(value);
}

export type VideoPreview =
  | { kind: "image"; src: string }
  | { kind: "video"; src: string }
  | { kind: "none"; src: "" };

/**
 * Preview for an external video link. Uses the stored thumbnail only when it
 * is an image; otherwise derives one from YouTube or Vimeo, or plays the
 * direct video file inline.
 */
export function videoPreview(input: { url: string; thumb_url?: string }): VideoPreview {
  const url = String(input.url || "").trim();
  const thumb = String(input.thumb_url || "").trim();
  const thumbIsImage = looksLikeImage(thumb) && !youtubeId(thumb) && !vimeoId(thumb);

  if (thumbIsImage) return { kind: "image", src: thumb };
  const yt = youtubeId(url);
  if (yt) return { kind: "image", src: `https://i.ytimg.com/vi/${yt}/hqdefault.jpg` };
  const vimeo = vimeoId(url);
  if (vimeo) return { kind: "image", src: `https://vumbnail.com/${vimeo}.jpg` };
  if (isDirectVideoUrl(url)) return { kind: "video", src: url };
  return { kind: "none", src: "" };
}

export type VideoEmbed = { kind: "youtube" | "vimeo" | "direct"; src: string } | null;

/** Embeddable player URL for YouTube, Vimeo and direct video links. */
export function videoEmbed(url: string, autoplay = false): VideoEmbed {
  const value = String(url || "").trim();
  const yt = youtubeId(value);
  if (yt) {
    return {
      kind: "youtube",
      src: `https://www.youtube-nocookie.com/embed/${yt}${autoplay ? "?autoplay=1&rel=0" : "?rel=0"}`,
    };
  }
  const vimeo = vimeoId(value);
  if (vimeo) {
    return {
      kind: "vimeo",
      src: `https://player.vimeo.com/video/${vimeo}${autoplay ? "?autoplay=1" : ""}`,
    };
  }
  if (isDirectVideoUrl(value)) return { kind: "direct", src: value };
  return null;
}
