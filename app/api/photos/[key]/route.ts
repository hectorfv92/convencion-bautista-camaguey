import { getEnv } from "@/lib/data";

const KEY_PATTERN = /^cover-[a-f0-9-]{36}\.(jpg|png|webp|gif|avif)$/;
const TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  avif: "image/avif",
};

export async function GET(_request: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  if (!KEY_PATTERN.test(key)) return new Response("No encontrado", { status: 404 });

  try {
    const env = await getEnv();
    if (!env.FILES) return new Response("No encontrado", { status: 404 });
    const object = await env.FILES.get(key);
    if (!object) return new Response("No encontrado", { status: 404 });
    const ext = key.split(".").pop() ?? "jpg";
    const contentType = object.httpMetadata?.contentType || TYPES[ext] || "application/octet-stream";
    return new Response(object.body, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("No encontrado", { status: 404 });
  }
}
