const sqlite3 = require("sqlite3");
const { open } = require("sqlite");

async function getDb() {
  return open({
    filename: "./event-ticketing.db",
    driver: sqlite3.Database,
  });
}

module.exports = getDb;