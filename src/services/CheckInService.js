class CheckInService {

  constructor() {

    this.checkedIn =
      new Set();

  }

  checkIn(
    bookingId
  ) {

    if (
      this.checkedIn.has(
        bookingId
      )
    ) {

      throw new Error(
        "Already checked in"
      );

    }

    this.checkedIn.add(
      bookingId
    );

    return true;

  }

}

module.exports =
  CheckInService;