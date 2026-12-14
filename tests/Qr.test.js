const qrService =
require(
  "../src/services/QrService"
);

describe(
  "QR signing",
  () => {

    test(
      "valid QR verifies",
      () => {

        const token =
          qrService.generateQrData(
            123
          );

        const result =
          qrService.verifyQrData(
            token
          );

        expect(
          result.bookingId
        ).toBe(123);

      }
    );

    test(
      "forged QR rejected",
      () => {

        expect(
          () => {

            qrService
              .verifyQrData(
                "fake"
              );

          }
        ).toThrow();

      }
    );

  }
);