const offerService =
require(
  "../src/services/WaitlistOfferService"
);

describe(
  "Waitlist offers",
  () => {

    test(
      "offer expires",
      done => {

        const offer =
          offerService
            .createOffer(
              "Alice"
            );

        setTimeout(
          () => {

            expect(
              offerService
                .isExpired(
                  offer
                )
            )
              .toBe(true);

            done();

          },
          1100
        );

      }
    );

  }
);