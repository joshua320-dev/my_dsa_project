class WaitlistOfferService {

  createOffer(user) {

    return {
      user,
      expiresAt:
        Date.now() + 1000
    };

  }

  isExpired(offer) {

    return (
      Date.now() >
      offer.expiresAt
    );

  }

}

module.exports =
  new WaitlistOfferService();