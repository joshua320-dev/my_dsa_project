const WaitlistQueue =
require(
  "../src/WaitlistQueue"
);

describe(
  "Waitlist",
  () => {

    test(
      "users are served in order",
      () => {

        const queue =
          new WaitlistQueue();

        queue.enqueue(
          "Alice"
        );

        queue.enqueue(
          "Bob"
        );

        queue.enqueue(
          "Charlie"
        );

        expect(
          queue.dequeue()
        )
          .toBe("Alice");

        expect(
          queue.dequeue()
        )
          .toBe("Bob");

        expect(
          queue.dequeue()
        )
          .toBe("Charlie");

      }
    );

  }
);