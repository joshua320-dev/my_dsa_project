class RefundService {

  calculateRefund(
    daysUntilEvent,
    amount
  ) {

    if (
      daysUntilEvent >= 30
    ) {
      return amount;
    }

    if (
      daysUntilEvent >= 7
    ) {
      return amount * 0.5;
    }

    return 0;
  }

}

module.exports =
  new RefundService();