let seconds = 60;

const timer =
  document.getElementById(
    "offerTimer"
  );

const status =
  document.getElementById(
    "status"
  );

const interval =
  setInterval(() => {

    seconds--;

    timer.textContent =
      seconds;

    if (seconds <= 0) {

      clearInterval(
        interval
      );

      status.textContent =
        "Offer expired";

    }

  }, 1000);