import { isDirectVideoUrl, videoEmbed, type VideoEmbed } from "@/lib/media";

export function youtubeEmbed(url: string): string | null {
  const embed = videoEmbed(url);
  return embed && embed.kind === "youtube" ? embed.src : null;
}

export function isDirectVideo(url: string): boolean {
  return isDirectVideoUrl(url);
}

/** YouTube, Vimeo or direct video embed for server components. */
export function externalVideoEmbed(url: string): VideoEmbed {
  return videoEmbed(url);
}
