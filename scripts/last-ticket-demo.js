const getDb = require("../src/data/database");

async function setup() {
  const db = await getDb();

  await db.exec(`
    CREATE TABLE IF NOT EXISTS inventory (
      id INTEGER PRIMARY KEY,
      remaining INTEGER
    )
  `);

  await db.run("DELETE FROM inventory");

  await db.run(
    "INSERT INTO inventory (remaining) VALUES (?)",
    [1]
  );
}

async function buyLastTicket(customer) {
  const db = await getDb();

  const result = await db.run(
    `
    UPDATE inventory
    SET remaining = remaining - 1
    WHERE id = 1
      AND remaining > 0
    `
  );

  if (result.changes === 1) {
    console.log(`${customer} SUCCESS`);
    return true;
  }

  console.log(`${customer} FAILED`);
  return false;
}

async function runDemo() {
  await setup();

  const buyers = [];

  for (let i = 1; i <= 50; i++) {
    buyers.push(
      buyLastTicket(`Customer ${i}`)
    );
  }

  const results =
    await Promise.all(buyers);

  const successes =
    results.filter(Boolean).length;

  const failures =
    results.length - successes;

  console.log(
    "\nSuccesses:",
    successes
  );

  console.log(
    "Failures:",
    failures
  );
}

runDemo();