const holdService =
require(
  "../src/services/HoldExpiryService"
);

describe(
  "Hold expiry",
  () => {

    test(
      "hold expires after 15 minutes",
      () => {

        const oldTime =
          Date.now() -
          16 * 60 * 1000;

        expect(
          holdService
            .isExpired(
              oldTime
            )
        ).toBe(true);

      }
    );

  }
);