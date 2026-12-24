const pad = (n: number) => String(n).padStart(2, "0");

/** Accepts "YYYY-MM-DD" or "DD/MM/YYYY" and returns "YYYY-MM-DD" (or ""). */
export function toIsoDate(input: string): string {
  const value = (input || "").trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const [y, m, d] = value.split("-").map(Number);
    const date = new Date(Date.UTC(y, m - 1, d));
    if (date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d) return value;
    return "";
  }
  const match = value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (match) {
    const d = Number(match[1]);
    const m = Number(match[2]);
    const y = Number(match[3]);
    return toIsoDate(`${y}-${pad(m)}-${pad(d)}`);
  }
  return "";
}

/** "DD/MM/YYYY" */
export function formatShortDate(dateStr: string): string {
  const iso = toIsoDate(dateStr || "");
  if (!iso) return dateStr || "";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

/** "19 de enero de 2026" */
export function formatLongDate(dateStr: string): string {
  const iso = toIsoDate(dateStr || "");
  if (!iso) return dateStr || "";
  const date = new Date(`${iso}T12:00:00Z`);
  return new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

/** Day and month parts for date blocks, e.g. { day: "27", month: "DIC" } */
export function dateParts(dateStr: string): { day: string; month: string; year: string } {
  const iso = toIsoDate(dateStr || "");
  if (!iso) return { day: "", month: "", year: "" };
  const [y, m, d] = iso.split("-");
  const month = new Intl.DateTimeFormat("es-ES", { month: "short", timeZone: "UTC" })
    .format(new Date(`${iso}T12:00:00Z`))
    .replace(".", "")
    .toUpperCase();
  return { day: d, month, year: y };
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export function excerpt(text: string, max = 150): string {
  const clean = (text || "").replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max).replace(/\s+\S*$/, "")}…`;
}

export function isSafeUrl(url: string): boolean {
  const value = (url || "").trim();
  if (!value || value.length > 600) return false;
  // Reject whitespace, control characters and backslashes.
  if (/[\s\\\u0000-\u001f\u007f]/.test(value)) return false;
  return /^(https?:\/\/|\/(?!\/))/.test(value);
}
