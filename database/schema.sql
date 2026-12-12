-- UJJAINDIA website database schema (PostgreSQL 14+)
-- The app also creates these tables automatically on first start; this file is for manual setup.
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
