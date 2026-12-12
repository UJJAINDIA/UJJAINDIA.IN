import "server-only";
import postgres from "postgres";

type Sql = ReturnType<typeof postgres>;
const g = globalThis as unknown as { __ujjSql?: Sql; __ujjSchema?: Promise<void> };

export const dbConfigured = () => Boolean(process.env.DATABASE_URL);

/** Shared connection pool. Returns null when no database is configured. */
export function sql(): Sql | null {
  if (!process.env.DATABASE_URL) return null;
  if (!g.__ujjSql) {
    g.__ujjSql = postgres(process.env.DATABASE_URL, {
      max: Number(process.env.DATABASE_POOL_MAX || 5),
      idle_timeout: 20,
      ssl: process.env.DATABASE_SSL === "false" ? false : process.env.DATABASE_URL.includes("localhost") ? false : "require",
    });
  }
  return g.__ujjSql;
}

const SCHEMA = `
CREATE TABLE IF NOT EXISTS categories (
  id serial PRIMARY KEY,
  type text NOT NULL CHECK (type IN ('blog','portfolio')),
  name text NOT NULL,
  slug text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (type, slug)
);
CREATE TABLE IF NOT EXISTS images (
  id serial PRIMARY KEY,
  mime text NOT NULL,
  bytes integer NOT NULL,
  alt text NOT NULL DEFAULT '',
  data bytea NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS posts (
  id serial PRIMARY KEY,
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  excerpt text NOT NULL DEFAULT '',
  body text NOT NULL DEFAULT '',
  category_id integer REFERENCES categories(id) ON DELETE SET NULL,
  cover_image_id integer REFERENCES images(id) ON DELETE SET NULL,
  seo_title text NOT NULL DEFAULT '',
  seo_description text NOT NULL DEFAULT '',
  published boolean NOT NULL DEFAULT false,
  published_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS posts_published_idx ON posts (published, published_at DESC);
CREATE TABLE IF NOT EXISTS projects (
  id serial PRIMARY KEY,
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  summary text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  client text NOT NULL DEFAULT '',
  tech text[] NOT NULL DEFAULT '{}',
  category_id integer REFERENCES categories(id) ON DELETE SET NULL,
  cover_image_id integer REFERENCES images(id) ON DELETE SET NULL,
  published boolean NOT NULL DEFAULT false,
  sort integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS projects_published_idx ON projects (published, sort, created_at DESC);
`;

/** Creates tables on first use, so a fresh database needs no manual migration. */
export async function db(): Promise<Sql | null> {
  const s = sql();
  if (!s) return null;
  if (!g.__ujjSchema) g.__ujjSchema = s.unsafe(SCHEMA).then(() => undefined).catch((e) => { g.__ujjSchema = undefined; throw e; });
  await g.__ujjSchema;
  return s;
}

export const slugify = (t: string) =>
  t.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "item";
