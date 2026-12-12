console.log("my-tickets.js loaded");

const button =
  document.getElementById(
    "loadTicketsBtn"
  );

button.addEventListener(
  "click",
  async () => {

    try {

      const token =
        localStorage.getItem(
          "token"
        );

      console.log(
        "Token:",
        token
      );

      const response =
        await fetch(
          "/my-bookings",
          {
            headers: {
              Authorization:
                `Bearer ${token}`
            }
          }
        );

      const bookings =
        await response.json();

      console.log(
        "Bookings:",
        bookings
      );

      const list =
        document.getElementById(
          "tickets"
        );

      list.innerHTML = "";

      if (
        !Array.isArray(
          bookings
        )
      ) {

        alert(
          JSON.stringify(
            bookings
          )
        );

        return;
      }

      bookings.forEach(
        booking => {

          const li =
            document.createElement(
              "li"
            );

          li.textContent =
            booking.event;

          list.appendChild(
            li
          );

        }
      );

    } catch (error) {

      console.error(
        error
      );

    }

  }
);