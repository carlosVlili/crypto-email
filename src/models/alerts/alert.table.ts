export const createAlertsTable = `
CREATE TABLE IF NOT EXISTS alerts (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  treshold NUMERIC NOT NULL,
  direction TEXT CHECK (direction IN ('above', 'below')) NOT NULL,
  email TEXT NOT NULL,
  triggered BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);
`;
