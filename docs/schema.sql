CREATE TABLE teams (
  code TEXT PRIMARY KEY,
  name TEXT NOT NULL
);

CREATE TABLE games (
  id         INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  season     INTEGER NOT NULL,
  game_code  INTEGER NOT NULL,
  round      INTEGER NOT NULL,
  starts_at  TIMESTAMPTZ NOT NULL,
  home_team  TEXT NOT NULL REFERENCES teams (code),
  away_team  TEXT NOT NULL REFERENCES teams (code),
  home_score INTEGER,
  away_score INTEGER,
  UNIQUE (season, game_code)
);

CREATE TABLE entries (
  id         INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  visitor_id UUID NOT NULL,
  game_id    INTEGER NOT NULL REFERENCES games (id),
  rating     INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  mvp        TEXT,
  note       TEXT NOT NULL DEFAULT '' CHECK (char_length(note) <= 500),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (visitor_id, game_id)
);
