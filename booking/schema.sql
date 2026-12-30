PRAGMA journal_mode = WAL;
CREATE TABLE IF NOT EXISTS policy(
  id INTEGER PRIMARY KEY CHECK(id=1), lead_hours INTEGER NOT NULL, horizon INTEGER NOT NULL,
  remind_hours INTEGER NOT NULL, owner_notify INTEGER NOT NULL
);
INSERT OR IGNORE INTO policy VALUES (1, 0, 30, 0, 1);
CREATE TABLE IF NOT EXISTS services(
  id INTEGER PRIMARY KEY, fr TEXT NOT NULL, de TEXT NOT NULL, en TEXT NOT NULL,
  duration INTEGER NOT NULL, gap INTEGER NOT NULL, price TEXT NOT NULL, enabled INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS windows(
  id INTEGER PRIMARY KEY, kind TEXT CHECK(kind IN ('weekly','extra','closed')),
  weekday INTEGER, first TEXT, last TEXT, begins INTEGER, ends INTEGER
);
CREATE TABLE IF NOT EXISTS visits(
  id TEXT PRIMARY KEY, request_id TEXT NOT NULL UNIQUE, service INTEGER REFERENCES services(id),
  starts INTEGER NOT NULL, ends INTEGER NOT NULL, busy_until INTEGER NOT NULL,
  lang TEXT NOT NULL, name TEXT NOT NULL, email TEXT NOT NULL, need TEXT NOT NULL,
  title TEXT NOT NULL, price TEXT NOT NULL,
  version INTEGER NOT NULL, state TEXT CHECK(state IN ('confirmed','cancelled')),
  created INTEGER NOT NULL, updated INTEGER NOT NULL,
  CHECK(starts < ends AND ends <= busy_until)
);
CREATE INDEX IF NOT EXISTS active ON visits(state,starts,busy_until);
CREATE TRIGGER IF NOT EXISTS no_overlap_insert BEFORE INSERT ON visits
WHEN NEW.state='confirmed' AND EXISTS(
  SELECT 1 FROM visits WHERE state='confirmed' AND starts < NEW.busy_until AND busy_until > NEW.starts)
BEGIN SELECT RAISE(ABORT,'unavailable'); END;
CREATE TRIGGER IF NOT EXISTS no_overlap_update BEFORE UPDATE ON visits
WHEN NEW.state='confirmed' AND EXISTS(
  SELECT 1 FROM visits WHERE state='confirmed' AND id<>NEW.id AND starts < NEW.busy_until AND busy_until > NEW.starts)
BEGIN SELECT RAISE(ABORT,'unavailable'); END;
CREATE TABLE IF NOT EXISTS outbox(
  id INTEGER PRIMARY KEY, visit TEXT REFERENCES visits(id) ON DELETE CASCADE,
  version INTEGER NOT NULL, event TEXT NOT NULL, audience TEXT NOT NULL,
  due INTEGER NOT NULL, attempts INTEGER DEFAULT 0, status TEXT DEFAULT 'waiting',
  UNIQUE(visit,version,event,audience)
);
CREATE INDEX IF NOT EXISTS pending ON outbox(status,due);
CREATE TABLE IF NOT EXISTS sessions(id TEXT PRIMARY KEY, csrf TEXT, expires INTEGER);
CREATE TABLE IF NOT EXISTS otp(id INTEGER PRIMARY KEY, counter INTEGER);
CREATE TABLE IF NOT EXISTS limits(id TEXT PRIMARY KEY, hits INTEGER, expires INTEGER);
CREATE TABLE IF NOT EXISTS audit(at INTEGER, action TEXT, object_id TEXT);
PRAGMA user_version=1;
