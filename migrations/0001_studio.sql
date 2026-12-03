CREATE TABLE studio_state (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  seq INTEGER NOT NULL DEFAULT 0,
  document TEXT NOT NULL DEFAULT '{}'
);
INSERT INTO studio_state (id) VALUES (1);

CREATE TABLE studio_sessions (
  digest TEXT PRIMARY KEY,
  expires INTEGER NOT NULL
);
CREATE TABLE studio_attempts (
  bucket TEXT PRIMARY KEY,
  count INTEGER NOT NULL,
  expires INTEGER NOT NULL
);
