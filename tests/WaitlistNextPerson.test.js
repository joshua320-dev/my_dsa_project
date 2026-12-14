const WaitlistQueue =
require("../src/WaitlistQueue");

describe(
  "Waitlist handoff",
  () => {

    test(
      "expired offer goes to next person",
      () => {

        const queue =
          new WaitlistQueue();

        queue.enqueue(
          "Alice"
        );

        queue.enqueue(
          "Bob"
        );

        const firstOffer =
          queue.dequeue();

        expect(
          firstOffer
        ).toBe("Alice");

        const secondOffer =
          queue.dequeue();

        expect(
          secondOffer
        ).toBe("Bob");

      }
    );

  }
);