const refundService =
require(
  "../src/services/RefundService"
);

describe(
  "Refund boundaries",
  () => {

    test(
      "full refund at 30 days",
      () => {

        expect(
          refundService
            .calculateRefund(
              30,
              100
            )
        ).toBe(100);

      }
    );

    test(
      "half refund at 7 days",
      () => {

        expect(
          refundService
            .calculateRefund(
              7,
              100
            )
        ).toBe(50);

      }
    );

    test(
      "no refund below 7 days",
      () => {

        expect(
          refundService
            .calculateRefund(
              6,
              100
            )
        ).toBe(0);

      }
    );

  }
);