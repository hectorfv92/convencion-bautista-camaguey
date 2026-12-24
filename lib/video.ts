export function youtubeEmbed(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

export function isDirectVideo(url: string): boolean {
  return /^(\/|https?:\/\/).*\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url.trim());
}
