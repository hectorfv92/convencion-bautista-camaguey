import { getCloudflareContext } from "@opennextjs/cloudflare";

/** Reads a string variable from the Worker env or from process.env. Server only. */
export async function envValue(name: string): Promise<string> {
  if (typeof window !== "undefined") throw new Error("envValue solo se usa en el servidor.");
  try {
    const { env } = await getCloudflareContext({ async: true });
    const value = (env as unknown as Record<string, unknown> | undefined)?.[name];
    if (typeof value === "string" && value.trim()) return value;
  } catch {
    // Not running inside the Worker (for example, during a local build).
  }
  return String(process.env[name] ?? "");
}
