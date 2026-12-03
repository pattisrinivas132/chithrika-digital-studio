CREATE TABLE studio_enquiries (
  id TEXT PRIMARY KEY,
  created INTEGER NOT NULL,
  handled INTEGER NOT NULL DEFAULT 0,
  details TEXT NOT NULL
);
CREATE INDEX studio_enquiries_created ON studio_enquiries(created DESC);
