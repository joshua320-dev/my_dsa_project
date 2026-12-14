const CheckInService =
require(
  "../src/services/CheckInService"
);

describe(
  "Check in",
  () => {

    test(
      "duplicate scan rejected",
      () => {

        const service =
          new CheckInService();

        service.checkIn(
          1
        );

        expect(
          () =>
            service.checkIn(
              1
            )
        ).toThrow(
          "Already checked in"
        );

      }
    );

  }
);
test(
  "only one simultaneous scan succeeds",
  async () => {

    const service =
      new CheckInService();

    const results =
      await Promise.allSettled([
        Promise.resolve()
          .then(
            () =>
              service.checkIn(1)
          ),
        Promise.resolve()
          .then(
            () =>
              service.checkIn(1)
          )
      ]);

    const successes =
      results.filter(
        result =>
          result.status ===
          "fulfilled"
      ).length;

    expect(
      successes
    ).toBe(1);

  }
);