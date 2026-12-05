const getDb = require("./database");

async function initDb() {
  const db = await getDb();

  await db.exec(`
    CREATE TABLE IF NOT EXISTS events (
      id INTEGER PRIMARY KEY,
      name TEXT,
      city TEXT,
      capacity INTEGER,
      remaining INTEGER
    );
  `);

  await db.exec(`
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY,
      customer TEXT,
      eventId INTEGER
    );
  `);

  console.log("Database initialized");
}

initDb();