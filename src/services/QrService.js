const jwt =
  require("jsonwebtoken");

class QrService {

  generateQrData(
    bookingId
  ) {

    return jwt.sign(
      {
        bookingId
      },
      "qr-secret"
    );

  }

  verifyQrData(
    token
  ) {

    return jwt.verify(
      token,
      "qr-secret"
    );

  }

}

module.exports =
  new QrService();