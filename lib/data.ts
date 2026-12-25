import { getCloudflareContext } from "@opennextjs/cloudflare";
import { excerpt } from "@/lib/format";
import { LOCAL_ADMIN_EMAIL, LOCAL_ADMIN_INITIAL_HASH, LOCAL_ADMIN_NAME } from "@/lib/local-admin";

type Env = {
  DB: any;
  FILES: any;
};

export async function getEnv(): Promise<Env> {
  try {
    const { env } = await getCloudflareContext({ async: true });
    return (env as unknown as Env) ?? { DB: null, FILES: null };
  } catch {
    return { DB: null, FILES: null };
  }
}

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type Article = {
  id: string;
  title: string;
  category: string;
  author: string;
  published_date: string;
  video_url: string;
  summary: string;
  content: string;
  cover_url: string;
  gallery: string[];
  author_email: string;
  status: string;
  created_at: string;
};

export type Sermon = {
  id: string;
  series: string;
  title: string;
  description: string;
  author: string;
  date: string;
  video_url: string;
  thumb_url: string;
};

export type EventItem = {
  id: string;
  title: string;
  description: string;
  location: string;
  date: string;
  time: string;
};

export type MediaType = "foto" | "video" | "audio";

export type MediaItem = {
  id: string;
  type: MediaType;
  title: string;
  description: string;
  date: string;
  url: string;
  thumb_url: string;
  duration: number;
  author_email: string;
};

export type Client = {
  id: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  modules: string[];
  active: number;
  created_at: string;
};

export type Author = {
  email: string;
  name: string;
  role: "author" | "reviewer" | "admin";
  created_at: string;
};

export type SearchResult = {
  id: string;
  type: "article" | "sermon" | "event" | "media";
  badge: string;
  title: string;
  excerpt: string;
  date: string;
  href: string;
};

export const ARTICLE_CATEGORIES = [
  "Testimonios",
  "Misiones",
  "Jóvenes",
  "Oración",
  "Devocional",
  "Noticias",
] as const;

export const CLIENT_MODULES = ["Artículos", "Predicaciones", "Eventos", "Multimedia", "Miembros"] as const;

/* ------------------------------------------------------------------ */
/* Seed data                                                           */
/* ------------------------------------------------------------------ */

const SEED_ARTICLES: Omit<Article, "created_at" | "status">[] = [
  {
    id: "testimonio-dios-me-sostuvo-en-el-hospital",
    title: "Testimonio: Dios me sostuvo en el hospital",
    category: "Testimonios",
    author: "María Fernández",
    published_date: "2026-12-10",
    video_url: "",
    summary:
      "Durante tres semanas en el hospital, la oración de mi iglesia fue mi fortaleza. Hoy cuento lo que Dios hizo.",
    content:
      "Cuando los médicos me dijeron que debía quedarme internada, sentí miedo. Mi familia estaba lejos y no sabía cuánto tiempo pasaría allí. Esa primera noche, lo único que pude hacer fue orar.\n\nA la mañana siguiente, el pastor llamó. Me dijo que toda la iglesia estaba orando por mí. Desde ese momento, cada día recibí mensajes, visitas y oraciones. Una hermana me llevó una Biblia con notas escritas a mano en los salmos que ella había leído durante su propia enfermedad.\n\nDios no me quitó la prueba, pero me dio paz. Me dio personas que me acompañaron y me enseñó que la iglesia es una familia. Salí del hospital más agradecida y con el deseo de servir a otros que también están pasando por momentos difíciles.",
    cover_url: "/fotos/oracion.webp",
    gallery: ["/fotos/oracion.webp", "/fotos/culto.avif", "/fotos/coro.avif"],
    author_email: "maria.fernandez@distritobautista.org",
  },
  {
    id: "misiones-llevamos-esperanza-a-la-comunidad",
    title: "Misiones: llevamos esperanza a la comunidad",
    category: "Misiones",
    author: "Pastor Daniel Rivas",
    published_date: "2026-12-02",
    video_url: "",
    summary:
      "Jóvenes y familias de varias iglesias visitaron barrios de Camagüey con alimentos, Biblias y mucha oración.",
    content:
      "El pasado sábado, más de sesenta voluntarios de nuestro distrito se repartieron en cuatro equipos para visitar familias en distintos barrios de la ciudad. Llevamos canastas con alimentos, Biblias y, sobre todo, tiempo para escuchar.\n\nEn cada casa oramos con las familias. Muchas nos contaron sus luchas y sus esperanzas. Una señora nos dijo que hacía meses que no recibía una visita. Antes de despedirnos, nos pidió que volviéramos.\n\nLas misiones no terminan con una actividad. Seguimos acompañando a estas familias y oramos para que conozcan el amor de Dios. Si quieres sumarte al próximo equipo, acércate a tu iglesia local.",
    cover_url: "/fotos/misiones.webp",
    gallery: ["/fotos/misiones.webp", "/fotos/obra.avif", "/fotos/campamento.avif"],
    author_email: "daniel.rivas@distritobautista.org",
  },
  {
    id: "jovenes-una-generacion-que-ora",
    title: "Jóvenes: una generación que ora",
    category: "Jóvenes",
    author: "Ana Rodríguez",
    published_date: "2026-11-24",
    video_url: "",
    summary:
      "Los jóvenes del distrito se reúnen cada semana para orar, estudiar la Biblia y servir juntos.",
    content:
      "Cada viernes por la tarde, el salón de la Iglesia Bautista Betel se llena de jóvenes. Se reúnen para orar por la ciudad, por sus estudios, por sus familias y por sus amigos que aún no conocen a Jesús.\n\nEste año, el grupo creció. Llegaron jóvenes de otras iglesias y comenzaron a organizarse en pequeños grupos de estudio. Muchos han descubierto que tienen dones para servir: algunos lideran la alabanza, otros enseñan a los niños, otros visitan a los enfermos.\n\nNuestro deseo es que esta generación crezca firme en la fe y que aprenda a vivir la esperanza en cada área de su vida.",
    cover_url: "/fotos/campamento.avif",
    gallery: ["/fotos/campamento.avif", "/fotos/coro.avif", "/fotos/misiones.webp"],
    author_email: "ana.rodriguez@distritobautista.org",
  },
  {
    id: "la-esperanza-que-no-defrauda",
    title: "La esperanza que no defrauda",
    category: "Devocional",
    author: "Pastor Daniel Rivas",
    published_date: "2026-11-15",
    video_url: "",
    summary:
      "La esperanza cristiana no depende de las circunstancias. Se sostiene en las promesas de Dios.",
    content:
      "Todos enfrentamos días en los que las noticias pesan. La enfermedad, la falta de trabajo o los problemas familiares pueden quitarnos el ánimo. Pero el cristiano tiene una esperanza que no depende de lo que pasa a su alrededor.\n\nEl apóstol Pablo escribió que la esperanza no nos defrauda, porque el amor de Dios ha sido derramado en nuestros corazones. Esa esperanza nace de la cruz y se confirma en la resurrección.\n\nCuando la esperanza está puesta en Dios, podemos caminar con paz incluso en medio de la tormenta. Hoy te invito a recordar una promesa de Dios y a repetirla durante todo el día.",
    cover_url: "/fotos/esperanza.webp",
    gallery: ["/fotos/esperanza.webp", "/fotos/culto.avif"],
    author_email: "daniel.rivas@distritobautista.org",
  },
  {
    id: "oracion-el-motor-de-la-iglesia",
    title: "Oración: el motor de la iglesia",
    category: "Oración",
    author: "Pastora Ana Rodríguez",
    published_date: "2026-11-05",
    video_url: "",
    summary:
      "Las iglesias del distrito se reunieron para orar por Camagüey, por las familias y por las nuevas generaciones.",
    content:
      "Una iglesia que no ora es una iglesia que camina con sus propias fuerzas. Por eso, cada mes las iglesias del distrito se reúnen para orar juntas. Nos dividimos en grupos y oramos por la ciudad, por los enfermos, por las familias, por los gobernantes y por las nuevas generaciones.\n\nEn el último encuentro, varias personas compartieron respuestas a oraciones que llevaban años esperando. Hubo lágrimas, pero también mucha alegría.\n\nTe animamos a apartar un tiempo diario para la oración. Puede ser en la mañana, antes de comenzar el día, o en la noche. Lo importante es hacerlo con constancia y con fe.",
    cover_url: "/fotos/culto.avif",
    gallery: ["/fotos/culto.avif", "/fotos/oracion.webp"],
    author_email: "ana.rodriguez@distritobautista.org",
  },
  {
    id: "noticias-nuevo-espacio-para-familias",
    title: "Noticias: un nuevo espacio para las familias",
    category: "Noticias",
    author: "Equipo Distrital",
    published_date: "2026-10-28",
    video_url: "",
    summary:
      "El distrito abre un espacio de orientación y acompañamiento para familias en el templo central.",
    content:
      "A partir del próximo mes, el templo central abrirá un espacio de acompañamiento para familias. Un equipo de hermanos capacitados ofrecerá orientación bíblica y apoyo práctico a matrimonios, padres y jóvenes.\n\nEl espacio funcionará los sábados por la mañana y la atención será gratuita. También se organizarán talleres sobre comunicación en el hogar, crianza y vida de oración en familia.\n\nDamos gracias a Dios por este nuevo servicio y oramos para que muchas familias encuentren ayuda y esperanza.",
    cover_url: "/fotos/obra.avif",
    gallery: ["/fotos/obra.avif", "/fotos/misiones.webp"],
    author_email: "equipo@distritobautista.org",
  },
];

const SEED_SERMONS: Sermon[] = [
  {
    id: "esperanza-en-tiempos-dificiles",
    series: "FIRMES EN LA FE",
    title: "Esperanza en tiempos difíciles",
    description: "La esperanza cristiana se sostiene en las promesas de Dios.",
    author: "Pastor Daniel Rivas",
    date: "2026-01-19",
    video_url: "",
    thumb_url: "/fotos/esperanza.webp",
  },
  {
    id: "la-oracion-que-transforma",
    series: "FIRMES EN LA FE",
    title: "La oración que transforma",
    description: "Orar no cambia a Dios; nos cambia a nosotros y nos une a su voluntad.",
    author: "Pastor Daniel Rivas",
    date: "2026-01-26",
    video_url: "",
    thumb_url: "/fotos/oracion.webp",
  },
  {
    id: "un-cuerpo-muchos-dones",
    series: "CAMINANDO EN COMUNIDAD",
    title: "Un cuerpo, muchos dones",
    description: "Cada creyente tiene un lugar y un servicio que aportar a la iglesia.",
    author: "Pastora Ana Rodríguez",
    date: "2026-02-02",
    video_url: "",
    thumb_url: "/fotos/culto.avif",
  },
  {
    id: "llevar-el-evangelio-a-la-ciudad",
    series: "MISIONEROS DE ESPERANZA",
    title: "Llevar el evangelio a la ciudad",
    description: "La misión comienza donde vivimos: en nuestro barrio y con nuestra gente.",
    author: "Pastor Daniel Rivas",
    date: "2026-02-09",
    video_url: "",
    thumb_url: "/fotos/misiones.webp",
  },
];

const SEED_EVENTS: EventItem[] = [
  {
    id: "culto-de-adoracion-dominical",
    title: "Culto de adoración dominical",
    description:
      "Únete a nuestra reunión semanal de alabanza, oración y predicación de la Palabra. Hay un espacio especial para los niños.",
    location: "Templo Central, Camagüey",
    date: "2026-12-27",
    time: "9:00 a. m.",
  },
  {
    id: "vigilia-de-oracion-y-gratitud",
    title: "Vigilia de oración y gratitud",
    description:
      "Cerramos el año juntos con una noche de oración, cánticos y acción de gracias por la fidelidad de Dios.",
    location: "Templo Central, Camagüey",
    date: "2026-12-31",
    time: "9:00 p. m.",
  },
  {
    id: "campamento-de-jovenes-2027",
    title: "Campamento de jóvenes 2027",
    description:
      "Un fin de semana de estudio bíblico, fogata, deportes y amistad para jóvenes de todas las iglesias del distrito.",
    location: "Finca El Mirador, Camagüey",
    date: "2027-01-16",
    time: "8:00 a. m.",
  },
  {
    id: "conferencia-distrital-2027",
    title: "Conferencia distrital 2027",
    description:
      "Dos días de enseñanza, talleres y comunión para líderes y miembros de las iglesias bautistas del distrito.",
    location: "Teatro Principal, Camagüey",
    date: "2027-02-20",
    time: "9:00 a. m.",
  },
];

const AUDIO_URL = "https://himnosdegracia.com/wp-content/uploads/2020/07/Grande-es-Tu-fidelidad.mp3";

const SEED_MEDIA: Omit<MediaItem, "author_email">[] = [
  {
    id: "conferencia-distrital-2026",
    type: "video",
    title: "Conferencia distrital 2026",
    description: "Resumen de la conferencia anual del distrito: alabanza, enseñanza y comunión.",
    date: "2026-11-15",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    thumb_url: "/fotos/culto.avif",
    duration: 186,
  },
  {
    id: "resumen-del-campamento-de-jovenes",
    type: "video",
    title: "Resumen del campamento de jóvenes",
    description: "Momentos especiales del campamento: fogata, estudio bíblico y amistad.",
    date: "2026-11-22",
    url: "https://www.youtube.com/watch?v=9bZkp7q19f0",
    thumb_url: "/fotos/campamento.avif",
    duration: 132,
  },
  {
    id: "himno-grande-es-tu-fidelidad",
    type: "audio",
    title: "Himno: Grande es tu fidelidad",
    description: "Cantado por el coro distrital en la vigilia de gratitud.",
    date: "2026-11-29",
    url: AUDIO_URL,
    thumb_url: "",
    duration: 30,
  },
  {
    id: "oracion-por-camaguey",
    type: "audio",
    title: "Oración por Camagüey",
    description: "Un tiempo de intercesión por nuestra ciudad, sus familias y sus jóvenes.",
    date: "2026-12-01",
    url: AUDIO_URL,
    thumb_url: "",
    duration: 30,
  },
  {
    id: "bautismos-en-el-rio",
    type: "foto",
    title: "Bautismos en el río",
    description: "Cinco jóvenes dieron un paso público de fe acompañados por sus familias.",
    date: "2026-12-06",
    url: "/fotos/bautismo.avif",
    thumb_url: "/fotos/bautismo.avif",
    duration: 0,
  },
  {
    id: "culto-de-adoracion-dominical-foto",
    type: "foto",
    title: "Culto de adoración dominical",
    description: "La congregación se reúne cada domingo para adorar y escuchar la Palabra.",
    date: "2026-12-14",
    url: "/fotos/culto.avif",
    thumb_url: "/fotos/culto.avif",
    duration: 0,
  },
  {
    id: "coro-y-banda-en-alabanza",
    type: "foto",
    title: "Coro y banda en alabanza",
    description: "El coro juvenil dirigió los cánticos en la noche de adoración.",
    date: "2026-12-14",
    url: "/fotos/coro.avif",
    thumb_url: "/fotos/coro.avif",
    duration: 0,
  },
  {
    id: "canastas-para-nuestros-vecinos",
    type: "foto",
    title: "Canastas para nuestros vecinos",
    description: "Voluntarios prepararon canastas de alimentos para familias del barrio.",
    date: "2026-11-28",
    url: "/fotos/obra.avif",
    thumb_url: "/fotos/obra.avif",
    duration: 0,
  },
  {
    id: "misiones-en-el-barrio",
    type: "foto",
    title: "Misiones en el barrio",
    description: "Jóvenes del distrito visitaron familias con alimentos y oración.",
    date: "2026-12-02",
    url: "/fotos/misiones.webp",
    thumb_url: "/fotos/misiones.webp",
    duration: 0,
  },
  {
    id: "amanecer-en-la-esperanza",
    type: "foto",
    title: "Amanecer de esperanza",
    description: "Un nuevo día para proclamar la esperanza que tenemos en Cristo.",
    date: "2026-11-15",
    url: "/fotos/esperanza.webp",
    thumb_url: "/fotos/esperanza.webp",
    duration: 0,
  },
];

const SEED_CLIENTS: Omit<Client, "created_at">[] = [
  {
    id: "cl-001",
    name: "María Fernández",
    email: "maria.fernandez@distritobautista.org",
    phone: "+53 32 555 0101",
    country: "Cuba",
    modules: ["Artículos", "Multimedia"],
    active: 1,
  },
  {
    id: "cl-002",
    name: "Daniel Rivas",
    email: "daniel.rivas@distritobautista.org",
    phone: "+53 32 555 0102",
    country: "Cuba",
    modules: ["Artículos", "Predicaciones", "Eventos"],
    active: 1,
  },
  {
    id: "cl-003",
    name: "Ana Rodríguez",
    email: "ana.rodriguez@distritobautista.org",
    phone: "+53 32 555 0103",
    country: "Cuba",
    modules: ["Artículos", "Predicaciones"],
    active: 1,
  },
  {
    id: "cl-004",
    name: "Carlos Méndez",
    email: "carlos.mendez@iglesiabautista.org",
    phone: "+52 55 5555 0104",
    country: "México",
    modules: ["Miembros", "Eventos"],
    active: 1,
  },
  {
    id: "cl-005",
    name: "Laura Sánchez",
    email: "laura.sanchez@misiones.org",
    phone: "+1 305 555 0105",
    country: "Estados Unidos",
    modules: ["Artículos", "Multimedia"],
    active: 1,
  },
  {
    id: "cl-006",
    name: "Pedro González",
    email: "pedro.gonzalez@correo.es",
    phone: "+34 600 555 106",
    country: "España",
    modules: ["Miembros"],
    active: 0,
  },
  {
    id: "cl-007",
    name: "Rosa Martínez",
    email: "rosa.martinez@distritobautista.org",
    phone: "+53 32 555 0107",
    country: "Cuba",
    modules: ["Eventos", "Multimedia"],
    active: 1,
  },
  {
    id: "cl-008",
    name: "Andrés Castillo",
    email: "andres.castillo@iglesias.org",
    phone: "+57 300 555 0108",
    country: "Colombia",
    modules: ["Predicaciones", "Eventos"],
    active: 1,
  },
  {
    id: "cl-009",
    name: "Sofía Herrera",
    email: "sofia.herrera@distritobautista.org",
    phone: "+53 32 555 0109",
    country: "Cuba",
    modules: ["Artículos", "Miembros"],
    active: 0,
  },
];

/* ------------------------------------------------------------------ */
/* Schema and seeding                                                  */
/* ------------------------------------------------------------------ */

let schemaPromise: Promise<void> | null = null;

async function seedIfEmpty(db: any, table: string, rows: Record<string, unknown>[]) {
  const count = await db.prepare(`SELECT COUNT(*) AS n FROM ${table}`).first();
  if (count && Number(count.n) > 0) return;
  if (rows.length === 0) return;
  const columns = Object.keys(rows[0]);
  const placeholders = columns.map(() => "?").join(", ");
  const statements = rows.map((row) =>
    db
      .prepare(`INSERT OR IGNORE INTO ${table} (${columns.join(", ")}) VALUES (${placeholders})`)
      .bind(...columns.map((c) => row[c])),
  );
  await db.batch(statements);
}

async function ensureSchema(env: Env) {
  const db = env?.DB;
  if (!db) return;
  await db.batch([
    db
      .prepare(
        `CREATE TABLE IF NOT EXISTS articles (
          id TEXT PRIMARY KEY,
          title TEXT NOT NULL,
          category TEXT NOT NULL DEFAULT '',
          author TEXT NOT NULL DEFAULT '',
          published_date TEXT NOT NULL DEFAULT '',
          video_url TEXT NOT NULL DEFAULT '',
          summary TEXT NOT NULL DEFAULT '',
          content TEXT NOT NULL DEFAULT '',
          cover_url TEXT NOT NULL DEFAULT '',
          gallery TEXT NOT NULL DEFAULT '[]',
          author_email TEXT NOT NULL DEFAULT '',
          status TEXT NOT NULL DEFAULT 'published',
          created_at TEXT NOT NULL DEFAULT ''
        )`,
      )
      .bind(),
    db
      .prepare(
        `CREATE TABLE IF NOT EXISTS sermons (
          id TEXT PRIMARY KEY,
          series TEXT NOT NULL DEFAULT '',
          title TEXT NOT NULL,
          description TEXT NOT NULL DEFAULT '',
          author TEXT NOT NULL DEFAULT '',
          date TEXT NOT NULL DEFAULT '',
          video_url TEXT NOT NULL DEFAULT '',
          thumb_url TEXT NOT NULL DEFAULT ''
        )`,
      )
      .bind(),
    db
      .prepare(
        `CREATE TABLE IF NOT EXISTS events (
          id TEXT PRIMARY KEY,
          title TEXT NOT NULL,
          description TEXT NOT NULL DEFAULT '',
          location TEXT NOT NULL DEFAULT '',
          date TEXT NOT NULL DEFAULT '',
          time TEXT NOT NULL DEFAULT ''
        )`,
      )
      .bind(),
    db
      .prepare(
        `CREATE TABLE IF NOT EXISTS media (
          id TEXT PRIMARY KEY,
          type TEXT NOT NULL DEFAULT 'foto',
          title TEXT NOT NULL,
          description TEXT NOT NULL DEFAULT '',
          date TEXT NOT NULL DEFAULT '',
          url TEXT NOT NULL DEFAULT '',
          thumb_url TEXT NOT NULL DEFAULT '',
          duration INTEGER NOT NULL DEFAULT 0,
          author_email TEXT NOT NULL DEFAULT ''
        )`,
      )
      .bind(),
    db
      .prepare(
        `CREATE TABLE IF NOT EXISTS clients (
          id TEXT PRIMARY KEY,
          name TEXT NOT NULL,
          email TEXT NOT NULL,
          phone TEXT NOT NULL DEFAULT '',
          country TEXT NOT NULL DEFAULT '',
          modules TEXT NOT NULL DEFAULT '[]',
          active INTEGER NOT NULL DEFAULT 1,
          created_at TEXT NOT NULL DEFAULT ''
        )`,
      )
      .bind(),
    db
      .prepare(
        `CREATE TABLE IF NOT EXISTS author_codes (
          email TEXT PRIMARY KEY,
          code TEXT NOT NULL,
          expires_at INTEGER NOT NULL,
          attempts INTEGER NOT NULL DEFAULT 0,
          sent_at INTEGER NOT NULL DEFAULT 0
        )`,
      )
      .bind(),
    db
      .prepare(
        `CREATE TABLE IF NOT EXISTS site_settings (
          id TEXT PRIMARY KEY,
          value TEXT NOT NULL,
          updated_at TEXT NOT NULL DEFAULT ''
        )`,
      )
      .bind(),
    db
      .prepare(
        `CREATE TABLE IF NOT EXISTS authors (
          email TEXT PRIMARY KEY,
          name TEXT NOT NULL DEFAULT '',
          role TEXT NOT NULL DEFAULT 'author',
          created_at TEXT NOT NULL DEFAULT '',
          password_hash TEXT NOT NULL DEFAULT ''
        )`,
      )
      .bind(),
  ]);

  // Migrations for existing databases.
  try {
    await db.prepare(`ALTER TABLE articles ADD COLUMN status TEXT NOT NULL DEFAULT 'published'`).run();
  } catch {
    // Column already exists.
  }
  try {
    await db.prepare(`ALTER TABLE media ADD COLUMN author_email TEXT NOT NULL DEFAULT ''`).run();
  } catch {
    // Column already exists.
  }
  for (const sql of [
    "ALTER TABLE author_codes ADD COLUMN attempts INTEGER NOT NULL DEFAULT 0",
    "ALTER TABLE author_codes ADD COLUMN sent_at INTEGER NOT NULL DEFAULT 0",
    "ALTER TABLE authors ADD COLUMN password_hash TEXT NOT NULL DEFAULT ''",
  ]) {
    try {
      await db.prepare(sql).run();
    } catch {
      // Column already exists.
    }
  }

  // Local administrator account (username "admim", no Google, no email inbox).
  // The initial password is stored only as a PBKDF2 hash. Existing password
  // changes are kept because the update does not overwrite a non-empty hash.
  await db
    .prepare(
      `INSERT INTO authors (email, name, role, created_at, password_hash) VALUES (?, ?, 'admin', ?, ?)
       ON CONFLICT(email) DO UPDATE SET
         name = excluded.name,
         role = 'admin',
         password_hash = CASE WHEN authors.password_hash = '' THEN excluded.password_hash ELSE authors.password_hash END`,
    )
    .bind(LOCAL_ADMIN_EMAIL, LOCAL_ADMIN_NAME, new Date().toISOString(), LOCAL_ADMIN_INITIAL_HASH)
    .run();

  await seedIfEmpty(
    db,
    "articles",
    SEED_ARTICLES.map((a) => ({
      ...a,
      status: "published",
      gallery: JSON.stringify(a.gallery),
      created_at: `${a.published_date}T09:00:00Z`,
    })),
  );
  await seedIfEmpty(db, "sermons", SEED_SERMONS as unknown as Record<string, unknown>[]);
  await seedIfEmpty(db, "events", SEED_EVENTS as unknown as Record<string, unknown>[]);
  await seedIfEmpty(
    db,
    "media",
    SEED_MEDIA.map((m) => ({ ...m, author_email: "" })) as unknown as Record<string, unknown>[],
  );
  await seedIfEmpty(
    db,
    "clients",
    SEED_CLIENTS.map((c, i) => ({
      ...c,
      modules: JSON.stringify(c.modules),
      created_at: `2026-0${(i % 9) + 1}-1${i % 9}T10:00:00Z`,
    })),
  );

  // Repair old seed rows: earlier versions stored empty video links and a
  // local audio path (/media/himno.wav) that no longer exists. Seed ids are
  // fixed; media added by authors uses random ids and is never touched.
  const seedRepairs = SEED_MEDIA.filter((m) => m.url).map((m) =>
    db
      .prepare(
        `UPDATE media SET url = ?, thumb_url = ?
         WHERE id = ? AND (url IS NULL OR url = '' OR url LIKE '/media/%')
           AND (thumb_url IS NULL OR thumb_url = '' OR thumb_url LIKE '/fotos/%')`,
      )
      .bind(m.url, m.thumb_url, m.id),
  );
  if (seedRepairs.length > 0) await db.batch(seedRepairs);
}

function schemaSetup(env: Env): Promise<void> {
  if (!schemaPromise) {
    schemaPromise = ensureSchema(env).catch((error) => {
      schemaPromise = null;
      throw error;
    });
  }
  return schemaPromise;
}

/** Creates tables and seeds once per worker. Safe to call from any request. */
export async function ensureDatabase(): Promise<void> {
  const env = await getEnv();
  if (!env?.DB) return;
  await schemaSetup(env);
}

async function getDb() {
  const env = await getEnv();
  await schemaSetup(env);
  return env.DB;
}

/* ------------------------------------------------------------------ */
/* Row mappers                                                         */
/* ------------------------------------------------------------------ */

function parseList(value: unknown): string[] {
  if (typeof value !== "string") return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === "string") : [];
  } catch {
    return [];
  }
}

function rowToArticle(row: any): Article {
  return { ...row, gallery: parseList(row.gallery) } as Article;
}

function rowToClient(row: any): Client {
  return { ...row, modules: parseList(row.modules) } as Client;
}

/* ------------------------------------------------------------------ */
/* Articles                                                            */
/* ------------------------------------------------------------------ */

export async function listArticles(limit?: number): Promise<Article[]> {
  const db = await getDb();
  const stmt = limit
    ? db.prepare(`SELECT * FROM articles WHERE status = 'published' OR status = '' OR status IS NULL ORDER BY published_date DESC, created_at DESC LIMIT ?`).bind(limit)
    : db.prepare(`SELECT * FROM articles WHERE status = 'published' OR status = '' OR status IS NULL ORDER BY published_date DESC, created_at DESC`);
  const { results } = await stmt.all();
  return ((results ?? []) as any[]).map(rowToArticle);
}

export async function listPendingArticles(): Promise<Article[]> {
  const db = await getDb();
  const { results } = await db
    .prepare(`SELECT * FROM articles WHERE status = 'pending' ORDER BY created_at DESC`)
    .all();
  return ((results ?? []) as any[]).map(rowToArticle);
}

export async function listAllArticles(): Promise<Article[]> {
  const db = await getDb();
  const { results } = await db.prepare(`SELECT * FROM articles ORDER BY created_at DESC`).all();
  return ((results ?? []) as any[]).map(rowToArticle);
}

export async function getArticle(id: string): Promise<Article | null> {
  const db = await getDb();
  const row = await db.prepare(`SELECT * FROM articles WHERE id = ?`).bind(id).first();
  return row ? rowToArticle(row) : null;
}

export async function listArticlesByAuthor(email: string): Promise<Article[]> {
  const db = await getDb();
  const { results } = await db
    .prepare(`SELECT * FROM articles WHERE author_email = ? ORDER BY created_at DESC`)
    .bind(email)
    .all();
  return ((results ?? []) as any[]).map(rowToArticle);
}

export type ArticleInput = {
  id?: string;
  title: string;
  category: string;
  author: string;
  published_date: string;
  video_url: string;
  summary: string;
  content: string;
  cover_url: string;
  gallery: string[];
  author_email: string;
  status?: string;
};

export async function createArticle(input: ArticleInput): Promise<string> {
  const db = await getDb();
  const id = `${slugBase(input.title)}-${crypto.randomUUID().slice(0, 6)}`;
  const status = input.status && input.status.trim() ? input.status.trim() : "pending";
  await db
    .prepare(
      `INSERT INTO articles (id, title, category, author, published_date, video_url, summary, content, cover_url, gallery, author_email, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .bind(
      id,
      input.title,
      input.category,
      input.author,
      input.published_date,
      input.video_url,
      input.summary,
      input.content,
      input.cover_url,
      JSON.stringify(input.gallery),
      input.author_email,
      status,
      new Date().toISOString(),
    )
    .run();
  return id;
}

export async function updateArticle(input: ArticleInput & { id: string }): Promise<boolean> {
  const db = await getDb();
  const status = input.status && input.status.trim() ? input.status.trim() : undefined;
  const result = await db
    .prepare(
      status
        ? `UPDATE articles SET title = ?, category = ?, author = ?, published_date = ?, video_url = ?, summary = ?,
        content = ?, cover_url = ?, gallery = ?, status = ? WHERE id = ? AND author_email = ?`
        : `UPDATE articles SET title = ?, category = ?, author = ?, published_date = ?, video_url = ?, summary = ?,
        content = ?, cover_url = ?, gallery = ? WHERE id = ? AND author_email = ?`,
    )
    .bind(
      ...(status
        ? [
            input.title,
            input.category,
            input.author,
            input.published_date,
            input.video_url,
            input.summary,
            input.content,
            input.cover_url,
            JSON.stringify(input.gallery),
            status,
            input.id,
            input.author_email,
          ]
        : [
            input.title,
            input.category,
            input.author,
            input.published_date,
            input.video_url,
            input.summary,
            input.content,
            input.cover_url,
            JSON.stringify(input.gallery),
            input.id,
            input.author_email,
          ]),
    )
    .run();
  return Number(result?.meta?.changes ?? 0) > 0;
}

export async function deleteArticle(id: string, email: string): Promise<boolean> {
  const db = await getDb();
  const result = await db.prepare(`DELETE FROM articles WHERE id = ? AND author_email = ?`).bind(id, email).run();
  return Number(result?.meta?.changes ?? 0) > 0;
}

export async function deleteArticleAny(id: string): Promise<boolean> {
  const db = await getDb();
  const result = await db.prepare(`DELETE FROM articles WHERE id = ?`).bind(id).run();
  return Number(result?.meta?.changes ?? 0) > 0;
}

export async function setArticleStatus(id: string, status: string): Promise<boolean> {
  const db = await getDb();
  const result = await db.prepare(`UPDATE articles SET status = ? WHERE id = ?`).bind(status, id).run();
  return Number(result?.meta?.changes ?? 0) > 0;
}

function slugBase(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 50) || "articulo";
}

/* ------------------------------------------------------------------ */
/* Sermons, events, media                                              */
/* ------------------------------------------------------------------ */

export async function listSermons(): Promise<Sermon[]> {
  const db = await getDb();
  const { results } = await db.prepare(`SELECT * FROM sermons ORDER BY date DESC`).all();
  return (results ?? []) as Sermon[];
}

export async function getSermon(id: string): Promise<Sermon | null> {
  const db = await getDb();
  const row = await db.prepare(`SELECT * FROM sermons WHERE id = ?`).bind(id).first();
  return (row as Sermon) ?? null;
}

export async function listEvents(limit?: number): Promise<EventItem[]> {
  const db = await getDb();
  const stmt = limit
    ? db.prepare(`SELECT * FROM events ORDER BY date ASC, time ASC LIMIT ?`).bind(limit)
    : db.prepare(`SELECT * FROM events ORDER BY date ASC, time ASC`);
  const { results } = await stmt.all();
  return (results ?? []) as EventItem[];
}

export async function listMedia(type?: MediaType): Promise<MediaItem[]> {
  const db = await getDb();
  const stmt = type
    ? db.prepare(`SELECT * FROM media WHERE type = ? ORDER BY date DESC, title ASC`).bind(type)
    : db.prepare(`SELECT * FROM media ORDER BY date DESC, title ASC`);
  const { results } = await stmt.all();
  return (results ?? []) as MediaItem[];
}

/* ------------------------------------------------------------------ */
/* Global search                                                       */
/* ------------------------------------------------------------------ */

const norm = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

export async function searchAll(query: string): Promise<SearchResult[]> {
  const q = query.trim().slice(0, 80);
  if (!q) return [];
  const terms = norm(q).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];

  const matches = (...fields: (string | undefined)[]) => {
    const haystack = norm(fields.filter(Boolean).join(" "));
    return terms.every((term) => haystack.includes(term));
  };

  const [articles, sermons, events, media] = await Promise.all([
    listArticles(),
    listSermons(),
    listEvents(),
    listMedia(),
  ]);

  const results: SearchResult[] = [];

  for (const a of articles) {
    if (matches(a.title, a.category, a.author, a.summary, a.content)) {
      results.push({
        id: a.id,
        type: "article",
        badge: "ARTÍCULOS",
        title: a.title,
        excerpt: excerpt(a.summary || a.content, 170),
        date: a.published_date,
        href: `/articulos/${a.id}`,
      });
    }
  }
  for (const s of sermons) {
    if (matches(s.series, s.title, s.description, s.author)) {
      results.push({
        id: s.id,
        type: "sermon",
        badge: "PREDICACIONES",
        title: s.title,
        excerpt: excerpt(s.description, 170),
        date: s.date,
        href: `/predicaciones/${s.id}`,
      });
    }
  }
  for (const e of events) {
    if (matches(e.title, e.description, e.location)) {
      results.push({
        id: e.id,
        type: "event",
        badge: "EVENTOS",
        title: e.title,
        excerpt: excerpt(`${e.description} ${e.location}`, 170),
        date: e.date,
        href: `/eventos#${e.id}`,
      });
    }
  }
  for (const m of media) {
    const typeLabel = m.type === "foto" ? "FOTO" : m.type === "video" ? "VIDEO" : "AUDIO";
    if (matches(m.title, m.description, m.type, typeLabel)) {
      results.push({
        id: m.id,
        type: "media",
        badge: typeLabel === "FOTO" ? "FOTOS" : typeLabel === "VIDEO" ? "VIDEOS" : "AUDIOS",
        title: m.title,
        excerpt: excerpt(m.description, 170),
        date: m.date,
        href: `/galeria?ver=${encodeURIComponent(m.id)}`,
      });
    }
  }

  return results.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

/* ------------------------------------------------------------------ */
/* Clients                                                             */
/* ------------------------------------------------------------------ */

export async function listClients(): Promise<Client[]> {
  const db = await getDb();
  const { results } = await db.prepare(`SELECT * FROM clients ORDER BY created_at DESC, name ASC`).all();
  return ((results ?? []) as any[]).map(rowToClient);
}

export type ClientInput = {
  id?: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  modules: string[];
  active: boolean;
};

export async function createClient(input: ClientInput): Promise<Client> {
  const db = await getDb();
  const client: Client = {
    id: `cl-${crypto.randomUUID().slice(0, 8)}`,
    name: input.name,
    email: input.email,
    phone: input.phone,
    country: input.country,
    modules: input.modules,
    active: input.active ? 1 : 0,
    created_at: new Date().toISOString(),
  };
  await db
    .prepare(`INSERT INTO clients (id, name, email, phone, country, modules, active, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`)
    .bind(client.id, client.name, client.email, client.phone, client.country, JSON.stringify(client.modules), client.active, client.created_at)
    .run();
  return client;
}

export async function updateClient(input: ClientInput & { id: string }): Promise<Client | null> {
  const db = await getDb();
  await db
    .prepare(`UPDATE clients SET name = ?, email = ?, phone = ?, country = ?, modules = ?, active = ? WHERE id = ?`)
    .bind(input.name, input.email, input.phone, input.country, JSON.stringify(input.modules), input.active ? 1 : 0, input.id)
    .run();
  const row = await db.prepare(`SELECT * FROM clients WHERE id = ?`).bind(input.id).first();
  return row ? rowToClient(row) : null;
}

export async function deleteClient(id: string): Promise<boolean> {
  const db = await getDb();
  const result = await db.prepare(`DELETE FROM clients WHERE id = ?`).bind(id).run();
  return Number(result?.meta?.changes ?? 0) > 0;
}

/* ------------------------------------------------------------------ */
/* Authors                                                             */
/* ------------------------------------------------------------------ */

const AUTHOR_COLUMNS = "email, name, role, created_at";

export async function listAuthors(): Promise<Author[]> {
  const db = await getDb();
  const { results } = await db.prepare(`SELECT ${AUTHOR_COLUMNS} FROM authors ORDER BY created_at DESC, email ASC`).all();
  return ((results ?? []) as any[]).map((row) => ({
    email: row.email,
    name: row.name,
    role: row.role,
    created_at: row.created_at,
  })) as Author[];
}

export async function getAuthor(email: string): Promise<Author | null> {
  const db = await getDb();
  const row = await db.prepare(`SELECT ${AUTHOR_COLUMNS} FROM authors WHERE email = ?`).bind(email).first();
  if (!row) return null;
  return { email: row.email, name: row.name, role: row.role, created_at: row.created_at } as Author;
}

export type AuthorAuth = Author & { password_hash: string };

/** Internal lookup for password login. Never return password_hash to clients. */
export async function getAuthorAuth(email: string): Promise<AuthorAuth | null> {
  const db = await getDb();
  const row = await db.prepare(`SELECT ${AUTHOR_COLUMNS}, password_hash FROM authors WHERE email = ?`).bind(email).first();
  if (!row) return null;
  return {
    email: row.email,
    name: row.name,
    role: row.role,
    created_at: row.created_at,
    password_hash: String(row.password_hash ?? ""),
  };
}

/** Stores a new password hash for an existing local account. */
export async function setAuthorPassword(email: string, passwordHash: string): Promise<boolean> {
  const db = await getDb();
  const result = await db.prepare(`UPDATE authors SET password_hash = ? WHERE email = ?`).bind(passwordHash, email).run();
  return Number(result?.meta?.changes ?? 0) > 0;
}

export async function addAuthor(email: string, name: string, role: string): Promise<Author> {
  const db = await getDb();
  const author: Author = { email, name, role: role as Author["role"], created_at: new Date().toISOString() };
  await db
    .prepare(`INSERT INTO authors (email, name, role, created_at) VALUES (?, ?, ?, ?)
             ON CONFLICT(email) DO UPDATE SET name = excluded.name, role = excluded.role`)
    .bind(author.email, author.name, author.role, author.created_at)
    .run();
  return author;
}

export async function removeAuthor(email: string): Promise<boolean> {
  const db = await getDb();
  const result = await db.prepare(`DELETE FROM authors WHERE email = ?`).bind(email).run();
  return Number(result?.meta?.changes ?? 0) > 0;
}

export async function adminEmails(): Promise<string[]> {
  let env: any;
  try {
    env = await getEnv();
  } catch {
    env = {};
  }
  const raw = String(env?.ADMIN_EMAIL || env?.ADMIN_EMAILS || "").trim();
  if (!raw) return [];
  return raw
    .split(/[,;\s]+/)
    .map((item: string) => item.trim().toLowerCase())
    .filter(Boolean);
}

export async function isAuthorOrAdmin(email: string): Promise<boolean> {
  const normalized = email.trim().toLowerCase();
  if (!normalized) return false;
  if ((await adminEmails()).includes(normalized)) return true;
  const author = await getAuthor(normalized);
  if (author) return true;
  // Bootstrap: if no authors exist yet, allow the first user.
  const db = await getDb();
  const count = await db.prepare(`SELECT COUNT(*) AS n FROM authors`).first();
  return !count || Number(count.n) === 0;
}

export async function isReviewerOrAdmin(email: string): Promise<boolean> {
  const normalized = email.trim().toLowerCase();
  if (!normalized) return false;
  if ((await adminEmails()).includes(normalized)) return true;
  const author = await getAuthor(normalized);
  return author?.role === "reviewer" || author?.role === "admin";
}

export async function isAdmin(email: string): Promise<boolean> {
  const normalized = email.trim().toLowerCase();
  if (!normalized) return false;
  if ((await adminEmails()).includes(normalized)) return true;
  const author = await getAuthor(normalized);
  return author?.role === "admin";
}

/* ------------------------------------------------------------------ */
/* Media (link-based)                                                  */
/* ------------------------------------------------------------------ */

export async function listMediaByAuthor(email: string): Promise<MediaItem[]> {
  const db = await getDb();
  const { results } = await db
    .prepare(`SELECT * FROM media WHERE author_email = ? ORDER BY date DESC, title ASC`)
    .bind(email)
    .all();
  return (results ?? []) as MediaItem[];
}

export type MediaInput = {
  type: MediaType;
  title: string;
  description: string;
  date: string;
  url: string;
  author_email: string;
};

export async function createMedia(input: MediaInput): Promise<string> {
  const db = await getDb();
  const id = `media-${crypto.randomUUID().slice(0, 8)}`;
  await db
    .prepare(
      `INSERT INTO media (id, type, title, description, date, url, thumb_url, duration, author_email) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .bind(
      id,
      input.type,
      input.title,
      input.description,
      input.date,
      input.url,
      input.type === "foto" ? input.url : "",
      0,
      input.author_email,
    )
    .run();
  return id;
}

export async function deleteMedia(id: string, email: string): Promise<boolean> {
  const db = await getDb();
  const result = await db.prepare(`DELETE FROM media WHERE id = ? AND author_email = ?`).bind(id, email).run();
  // Admins can delete any media; handle separately if needed.
  return Number(result?.meta?.changes ?? 0) > 0;
}

/* ------------------------------------------------------------------ */
/* Author email codes (simulated)                                      */
/* ------------------------------------------------------------------ */

const CODE_TTL_MS = 15 * 60 * 1000;

export async function saveAuthorCode(email: string, code: string): Promise<void> {
  const db = await getDb();
  await db
    .prepare(
      `INSERT INTO author_codes (email, code, expires_at) VALUES (?, ?, ?)
       ON CONFLICT(email) DO UPDATE SET code = excluded.code, expires_at = excluded.expires_at`,
    )
    .bind(email, code, Date.now() + CODE_TTL_MS)
    .run();
}

export async function verifyAuthorCode(email: string, code: string): Promise<boolean> {
  const db = await getDb();
  const row = await db.prepare(`SELECT code, expires_at FROM author_codes WHERE email = ?`).bind(email).first();
  if (!row) return false;
  if (Number(row.expires_at) < Date.now()) return false;
  if (String(row.code) !== code) return false;
  await db.prepare(`DELETE FROM author_codes WHERE email = ?`).bind(email).run();
  return true;
}
