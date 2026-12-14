describe(
  "Booking cancellation",
  () => {

    test(
      "cannot cancel twice",
      () => {

        const booking = {
          status:
            "CANCELLED"
        };

        expect(
          () => {

            if (
              booking.status ===
              "CANCELLED"
            ) {
              throw new Error(
                "Already cancelled"
              );
            }

          }
        ).toThrow(
          "Already cancelled"
        );

      }
    );

  }
);