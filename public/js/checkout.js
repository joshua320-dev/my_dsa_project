let remaining = 300;

const countdown =
  document.getElementById(
    "countdown"
  );

setInterval(() => {

  remaining--;

  countdown.textContent =
    remaining;

}, 1000);

const payBtn =
  document.getElementById(
    "payBtn"
  );

payBtn.addEventListener(
  "click",
  () => {

    const card =
      document.getElementById(
        "cardNumber"
      ).value;

    const message =
      document.getElementById(
        "message"
      );

    if (card === "4000") {

      message.textContent =
        "Card declined";

      return;
    }

    message.textContent =
      "Payment successful";
  }
);