class HoldExpiryService {

  isExpired(
    createdAt
  ) {

    return (
      Date.now() -
      createdAt >
      15 * 60 * 1000
    );

  }

}

module.exports =
  new HoldExpiryService();