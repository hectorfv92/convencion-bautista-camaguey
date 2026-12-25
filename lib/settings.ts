import { getEnv } from "@/lib/data";
import { isSafeUrl } from "@/lib/format";

/** Default site texts and contact data (the old hard-coded demo values). */
export const DEFAULT_SETTINGS = {
  contactEmail: "info@distritobautista.org",
  contactPhone: "+53 32 000 0000",
  contactAddress: "Camagüey, Cuba",
  contactSchedule: "Domingos 9:00 a. m.",
  facebookUrl: "https://facebook.com",
  youtubeUrl: "https://youtube.com",
  instagramUrl: "https://instagram.com",
  footerText:
    "Un distrito de iglesias bautistas comprometidas con la predicación del evangelio, la formación de discípulos y el servicio a la ciudad de Camagüey.",
  heroTitleBefore: "Un distrito de iglesias que proclama",
  heroTitleAccent: "esperanza",
  heroTitleAfter: "en Camagüey.",
  heroLead:
    "Proclamamos el evangelio de Jesucristo, formamos discípulos y servimos a nuestra ciudad. Aquí encontrarás artículos, predicaciones, eventos y la memoria visual de lo que Dios está haciendo entre nosotros.",
  heroVerse: "«Esfuérzate y sé valiente; no temas ni desmayes, porque Jehová tu Dios estará contigo.»",
  heroVerseCite: "Josué 1:9",
  serviceName: "Culto de adoración · Templo Central",
  heroCard2Title: "Una familia de iglesias",
  heroCard2Text: "Crecemos y servimos juntos en toda la ciudad",
  contactHeading: "Ven a visitarnos",
  contactLead:
    "Nos encantará conocerte. Puedes escribirnos o acompañarnos en nuestro culto dominical en el Templo Central.",
  contactCardText:
    "Somos un distrito de iglesias bautistas al servicio de Camagüey. Si buscas una iglesia, tienes una petición de oración o quieres conocer más, escríbenos.",
  aboutIntro:
    "Somos el distrito misionero Camagüey de la Convención Bautista de Cuba Oriental (CBCOr): un distrito de iglesias comprometidas con la predicación del evangelio, la formación de discípulos y el servicio a la ciudad.",
  aboutHistory:
    "Desde sus inicios, el distrito ha sido un espacio de comunión entre iglesias bautistas de Camagüey. Compartimos la misma fe, el mismo Señor y la misma misión: que cada persona en nuestra ciudad pueda conocer el amor de Dios.\n\nHoy trabajamos juntos en áreas de enseñanza, misiones, jóvenes, familia y acción social. Cada iglesia conserva su identidad y sus dones, y al mismo tiempo camina unida a las demás para fortalecerse.\n\nEste portal nació para compartir lo que Dios hace entre nosotros: artículos, predicaciones, eventos y la vida de nuestras congregaciones en fotos, videos y audios.",
  aboutMission:
    "Proclamar el evangelio de Jesucristo, formar discípulos maduros en la fe y servir a la comunidad de Camagüey con amor y esperanza.",
  aboutVision:
    "Ser un distrito de iglesias saludables y fructíferas, unidas en comunión, presentes en cada barrio y comprometidas con la transformación de su ciudad.",
  aboutValues:
    "La Palabra | Creemos en la Biblia como la Palabra de Dios, fundamento de nuestra fe y de nuestra enseñanza.\nEl evangelio | Proclamamos a Jesucristo como Salvador y Señor, y llevamos su mensaje a cada hogar de Camagüey.\nLa comunidad | Caminamos juntos como una familia de iglesias que se cuida, se anima y sirve a su ciudad.\nEl servicio | Servimos a los más necesitados con amor práctico, en el nombre de Cristo y por el bien de todos.",
  teamMembers:
    "Pastor Daniel Rivas | Pastor principal del distrito\nPastora Ana Rodríguez | Liderazgo de enseñanza y formación\nEquipo distrital | Comunicaciones y vida de iglesia",
};

export type SiteSettingKey = keyof typeof DEFAULT_SETTINGS;
export type SiteSettings = Record<SiteSettingKey, string>;

const KEYS = Object.keys(DEFAULT_SETTINGS) as SiteSettingKey[];

const URL_KEYS: SiteSettingKey[] = ["facebookUrl", "youtubeUrl", "instagramUrl"];
const CLEARABLE_KEYS: SiteSettingKey[] = [...URL_KEYS, "aboutValues", "teamMembers"];

function sanitize(input: unknown): SiteSettings {
  const source = input && typeof input === "object" ? (input as Record<string, unknown>) : {};
  const out = { ...DEFAULT_SETTINGS } as SiteSettings;
  for (const key of KEYS) {
    const raw = source[key];
    if (typeof raw !== "string") continue;
    let value = raw.trim().slice(0, 4000);
    if (URL_KEYS.includes(key)) {
      value = value && isSafeUrl(value) && !value.startsWith("/") ? value : "";
    }
    if (value) out[key] = value;
    else if (CLEARABLE_KEYS.includes(key)) (out as Record<string, string>)[key] = "";
  }
  return out;
}

/** Reads the editable site settings from D1. Falls back to defaults. */
export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const env = await getEnv();
    if (!env.DB) return { ...DEFAULT_SETTINGS };
    await env.DB.prepare(
      `CREATE TABLE IF NOT EXISTS site_settings (id TEXT PRIMARY KEY, value TEXT NOT NULL, updated_at TEXT NOT NULL DEFAULT '')`,
    ).run();
    const row = await env.DB.prepare(`SELECT value FROM site_settings WHERE id = 'site'`).first();
    if (!row) return { ...DEFAULT_SETTINGS };
    return sanitize(JSON.parse(String(row.value || "{}")));
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export async function saveSiteSettings(input: Record<string, unknown>): Promise<SiteSettings> {
  const settings = sanitize(input);
  const env = await getEnv();
  if (!env.DB) throw new Error("Base de datos no disponible.");
  await env.DB.prepare(
    `CREATE TABLE IF NOT EXISTS site_settings (id TEXT PRIMARY KEY, value TEXT NOT NULL, updated_at TEXT NOT NULL DEFAULT '')`,
  ).run();
  await env.DB.prepare(
    `INSERT INTO site_settings (id, value, updated_at) VALUES ('site', ?, ?)
     ON CONFLICT(id) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`,
  )
    .bind(JSON.stringify(settings), new Date().toISOString())
    .run();
  return settings;
}

/** "Título | Texto" lines → list of pairs, used for values and team members. */
export function splitPairs(text: string): { title: string; text: string }[] {
  return (text || "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const index = line.indexOf("|");
      if (index === -1) return { title: line, text: "" };
      return { title: line.slice(0, index).trim(), text: line.slice(index + 1).trim() };
    })
    .filter((pair) => pair.title);
}

export function telHref(phone: string): string {
  return `tel:${(phone || "").replace(/[^\d+]/g, "")}`;
}
