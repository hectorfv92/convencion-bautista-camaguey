import { getCloudflareContext } from "@opennextjs/cloudflare";

type Env = {
  DB: any;
  FILES: any;
};

export async function getEnv(): Promise<Env> {
  const { env } = await getCloudflareContext({ async: true });
  return env as unknown as Env;
}

export type Activity = {
  id: string;
  title: string;
  church: string;
  category: string;
  event_date: string;
  summary: string;
  body: string;
  cover_url: string;
  author_name: string;
  created_at: string;
  photo_count?: number;
};

export type Photo = {
  id: string;
  activity_id: string;
  url: string;
  caption: string;
  sort: number;
  title?: string;
  church?: string;
  category?: string;
  event_date?: string;
};

export const CATEGORIES = ["Culto", "Jóvenes", "Comunidad", "Bautismos", "Música"] as const;

const SEED_ACTIVITIES: Activity[] = [
  {
    id: "culto-de-adoracion",
    title: "Una noche de adoración y gratitud",
    church: "Iglesia Bautista Monte Sion",
    category: "Culto",
    event_date: "2026-12-14",
    summary:
      "Familias de tres congregaciones se reunieron para cerrar el año con cánticos, oración y un mensaje de esperanza.",
    body: "La noche comenzó con un tiempo de alabanza dirigido por el coro juvenil. Muchos hermanos compartieron testimonios de cómo Dios los acompañó durante el año.\n\nEl pastor principal recordó que la iglesia se reúne para servir y para llevar consuelo a los vecinos. Al final, los asistentes compartieron pan dulce y café caliente en el patio.",
    cover_url: "/fotos/culto.jpg",
    author_name: "Equipo Tengo Fotos",
    created_at: "2026-12-15T10:00:00Z",
  },
  {
    id: "bautismos-en-el-rio",
    title: "Bautismos en el río: nueva vida en comunidad",
    church: "Iglesia Bautista Betel",
    category: "Bautismos",
    event_date: "2026-12-06",
    summary: "Cinco jóvenes dieron un paso público de fe acompañados por sus familias y por toda la congregación.",
    body: "La jornada empezó temprano, con un desayuno compartido en la ribera. Después de un breve mensaje, cinco jóvenes confesaron su fe y fueron bautizados.\n\nLas familias celebraron con abrazos, fotos y oración. La iglesia agradece a los voluntarios que prepararon el lugar y la logística.",
    cover_url: "/fotos/bautismo.jpg",
    author_name: "Equipo Tengo Fotos",
    created_at: "2026-12-07T09:00:00Z",
  },
  {
    id: "campaña-de-alimentos",
    title: "Canastas de alimentos para nuestros vecinos",
    church: "Iglesia Bautista Emanuel",
    category: "Comunidad",
    event_date: "2026-11-28",
    summary: "Voluntarios de todas las edades llenaron 120 canastas para familias del barrio.",
    body: "Durante dos semanas, la congregación reunió alimentos, arroz, frijol, aceite y productos de primera necesidad. El sábado por la mañana, más de cuarenta voluntarios organizaron la entrega.\n\nCada canasta incluyó una tarjeta escrita a mano con un versículo de ánimo. Los líderes del barrio agradecieron el apoyo constante de la iglesia.",
    cover_url: "/fotos/obra.jpg",
    author_name: "Equipo Tengo Fotos",
    created_at: "2026-11-29T12:00:00Z",
  },
  {
    id: "campamento-de-jovenes",
    title: "Campamento de jóvenes junto al fuego",
    church: "Red de Jóvenes Bautistas",
    category: "Jóvenes",
    event_date: "2026-11-21",
    summary: "Un fin de semana de fogata, estudio bíblico y amistad para más de 80 jóvenes.",
    body: "El campamento reunió a jóvenes de seis iglesias. Hubo dinámicas, deportes y un taller sobre propósito y servicio.\n\nLa última noche, alrededor de la fogata, los jóvenes compartieron oración y cantaron con guitarras. Varios pidieron información para sumarse a los grupos de estudio semanales.",
    cover_url: "/fotos/campamento.jpg",
    author_name: "Equipo Tengo Fotos",
    created_at: "2026-11-22T18:30:00Z",
  },
  {
    id: "concierto-de-alabanza",
    title: "Coro y banda: alabanza que une iglesias",
    church: "Primera Iglesia Bautista de la Colina",
    category: "Música",
    event_date: "2026-11-08",
    summary: "El coro y la banda juvenil presentaron un concierto con himnos clásicos y cánticos nuevos.",
    body: "El concierto abrió con un coro de niños y continuó con la banda juvenil. Asistieron hermanos de varias congregaciones de la zona.\n\nLa ofrenda recogida se destinó al fondo de becas para el campamento infantil del próximo verano.",
    cover_url: "/fotos/coro.jpg",
    author_name: "Equipo Tengo Fotos",
    created_at: "2026-11-09T20:00:00Z",
  },
];

const SEED_PHOTOS: Photo[] = [
  { id: "p-culto-1", activity_id: "culto-de-adoracion", url: "/fotos/culto.jpg", caption: "La congregación durante la alabanza", sort: 1 },
  { id: "p-culto-2", activity_id: "culto-de-adoracion", url: "/fotos/coro.jpg", caption: "El coro juvenil dirigió los cánticos", sort: 2 },
  { id: "p-culto-3", activity_id: "culto-de-adoracion", url: "/fotos/obra.jpg", caption: "Voluntarios que prepararon el café", sort: 3 },
  { id: "p-bautismo-1", activity_id: "bautismos-en-el-rio", url: "/fotos/bautismo.jpg", caption: "Bautismos en el río al amanecer", sort: 1 },
  { id: "p-bautismo-2", activity_id: "bautismos-en-el-rio", url: "/fotos/culto.jpg", caption: "Familias acompañando a los bautizados", sort: 2 },
  { id: "p-obra-1", activity_id: "campaña-de-alimentos", url: "/fotos/obra.jpg", caption: "Voluntarios empacando las canastas", sort: 1 },
  { id: "p-obra-2", activity_id: "campaña-de-alimentos", url: "/fotos/campamento.jpg", caption: "Entrega de alimentos en el barrio", sort: 2 },
  { id: "p-campamento-1", activity_id: "campamento-de-jovenes", url: "/fotos/campamento.jpg", caption: "Fogata y cánticos la última noche", sort: 1 },
  { id: "p-campamento-2", activity_id: "campamento-de-jovenes", url: "/fotos/obra.jpg", caption: "Equipo de cocina del campamento", sort: 2 },
  { id: "p-coro-1", activity_id: "concierto-de-alabanza", url: "/fotos/coro.jpg", caption: "Coro y banda en el escenario", sort: 1 },
  { id: "p-coro-2", activity_id: "concierto-de-alabanza", url: "/fotos/bautismo.jpg", caption: "Coro de niños abriendo el concierto", sort: 2 },
];

let schemaReady = false;

async function ensureSchema(env: Env) {
  const db = env.DB;
  await db.batch([
    db
      .prepare(
        `CREATE TABLE IF NOT EXISTS activities (
          id TEXT PRIMARY KEY,
          title TEXT NOT NULL,
          church TEXT NOT NULL,
          category TEXT NOT NULL,
          event_date TEXT NOT NULL,
          summary TEXT NOT NULL DEFAULT '',
          body TEXT NOT NULL DEFAULT '',
          cover_url TEXT NOT NULL DEFAULT '',
          author_name TEXT NOT NULL DEFAULT '',
          author_sub TEXT NOT NULL DEFAULT '',
          created_at TEXT NOT NULL
        )`,
      )
      .bind(),
    db
      .prepare(
        `CREATE TABLE IF NOT EXISTS photos (
          id TEXT PRIMARY KEY,
          activity_id TEXT NOT NULL,
          url TEXT NOT NULL,
          caption TEXT NOT NULL DEFAULT '',
          sort INTEGER NOT NULL DEFAULT 0,
          FOREIGN KEY (activity_id) REFERENCES activities(id) ON DELETE CASCADE
        )`,
      )
      .bind(),
    db.prepare(`CREATE INDEX IF NOT EXISTS idx_photos_activity ON photos(activity_id)`).bind(),
  ]);

  const row = await db.prepare(`SELECT COUNT(*) AS n FROM activities`).first();
  if (row && Number(row.n) === 0) {
    const statements = [
      ...SEED_ACTIVITIES.map((a) =>
        db
          .prepare(
            `INSERT OR IGNORE INTO activities (id, title, church, category, event_date, summary, body, cover_url, author_name, author_sub, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          )
          .bind(a.id, a.title, a.church, a.category, a.event_date, a.summary, a.body, a.cover_url, a.author_name, "seed", a.created_at),
      ),
      ...SEED_PHOTOS.map((p) =>
        db
          .prepare(`INSERT OR IGNORE INTO photos (id, activity_id, url, caption, sort) VALUES (?, ?, ?, ?, ?)`)
          .bind(p.id, p.activity_id, p.url, p.caption, p.sort),
      ),
    ];
    await db.batch(statements);
  }

  // One-time migration for sample rows seeded before the images became .jpg
  const sample = await db.prepare(`SELECT cover_url FROM activities WHERE id = ?`).bind("culto-de-adoracion").first();
  if (sample && String(sample.cover_url).endsWith(".png")) {
    await db.batch([
      db.prepare(`UPDATE activities SET cover_url = REPLACE(cover_url, '.png', '.jpg') WHERE author_sub = 'seed'`).bind(),
      db.prepare(`UPDATE photos SET url = REPLACE(url, '.png', '.jpg') WHERE id LIKE 'p-%'`).bind(),
    ]);
  }
}

async function getDb() {
  const env = await getEnv();
  if (!schemaReady) {
    await ensureSchema(env);
    schemaReady = true;
  }
  return env.DB;
}

export async function listActivities(category?: string): Promise<Activity[]> {
  const db = await getDb();
  const base = `SELECT a.*, (SELECT COUNT(*) FROM photos p WHERE p.activity_id = a.id) AS photo_count
    FROM activities a`;
  const stmt = category
    ? db.prepare(`${base} WHERE a.category = ? ORDER BY a.event_date DESC, a.created_at DESC`).bind(category)
    : db.prepare(`${base} ORDER BY a.event_date DESC, a.created_at DESC`);
  const { results } = await stmt.all();
  return (results ?? []) as Activity[];
}

export async function listPhotos(category?: string): Promise<Photo[]> {
  const db = await getDb();
  const base = `SELECT p.*, a.title, a.church, a.category, a.event_date
    FROM photos p JOIN activities a ON a.id = p.activity_id`;
  const stmt = category
    ? db.prepare(`${base} WHERE a.category = ? ORDER BY a.event_date DESC, p.sort ASC`).bind(category)
    : db.prepare(`${base} ORDER BY a.event_date DESC, p.sort ASC`);
  const { results } = await stmt.all();
  return (results ?? []) as Photo[];
}

export async function getActivity(id: string): Promise<{ activity: Activity; photos: Photo[] } | null> {
  const db = await getDb();
  const activity = (await db.prepare(`SELECT * FROM activities WHERE id = ?`).bind(id).first()) as Activity | null;
  if (!activity) return null;
  const { results } = await db
    .prepare(`SELECT * FROM photos WHERE activity_id = ? ORDER BY sort ASC`)
    .bind(id)
    .all();
  return { activity, photos: (results ?? []) as Photo[] };
}

export async function getStats(): Promise<{ activities: number; photos: number; churches: number }> {
  const db = await getDb();
  const a = await db.prepare(`SELECT COUNT(*) AS n FROM activities`).first();
  const p = await db.prepare(`SELECT COUNT(*) AS n FROM photos`).first();
  const c = await db.prepare(`SELECT COUNT(DISTINCT church) AS n FROM activities`).first();
  return {
    activities: Number(a?.n ?? 0),
    photos: Number(p?.n ?? 0),
    churches: Number(c?.n ?? 0),
  };
}
