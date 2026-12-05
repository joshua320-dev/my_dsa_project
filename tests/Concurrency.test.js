const getDb =
  require("../src/data/database");

async function buyLastTicket() {
  const db = await getDb();

  const result = await db.run(
    `
    UPDATE inventory
    SET remaining = remaining - 1
    WHERE id = 1
      AND remaining > 0
    `
  );

  return result.changes === 1;
}

describe(
  "Concurrency Test",
  () => {

    test(
      "only one buyer gets last ticket",
      async () => {

        const db =
          await getDb();

        await db.exec(`
          DELETE FROM inventory
        `);

        await db.run(
          `
          INSERT INTO inventory
          (id, remaining)
          VALUES (1,1)
          `
        );

        const buyers =
          Array.from(
            { length: 50 },
            () =>
              buyLastTicket()
          );

        const results =
          await Promise.all(
            buyers
          );

        const successes =
          results.filter(
            Boolean
          ).length;

        expect(
          successes
        ).toBe(1);
      }
    );
  }
);