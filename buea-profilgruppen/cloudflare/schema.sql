CREATE TABLE IF NOT EXISTS registrations (
  id TEXT PRIMARY KEY NOT NULL,
  payload TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE TABLE IF NOT EXISTS planning (
  id INTEGER PRIMARY KEY CHECK(id=1),
  version INTEGER NOT NULL DEFAULT 0,
  plan TEXT
);
INSERT OR IGNORE INTO planning (id) VALUES (1);

CREATE TABLE IF NOT EXISTS intake_reviews (registration_id TEXT PRIMARY KEY NOT NULL REFERENCES registrations(id), state TEXT NOT NULL, version INTEGER NOT NULL);
