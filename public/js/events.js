import { events } from "./data.js";

const container =
  document.getElementById("events");

const search =
  document.getElementById("search");

const sortBtn =
  document.getElementById("sortBtn");

function renderEvents(eventsToRender) {

  container.innerHTML = "";

  eventsToRender.forEach(event => {

    const card =
      document.createElement("div");

    card.innerHTML = `
      <h3>${event.name}</h3>
      <p>${event.city}</p>
      <p>${event.date}</p>
    `;

    event.tiers.forEach(tier => {

      const tierElement =
        document.createElement("p");

      if (tier.soldOut) {

        tierElement.textContent =
          `${tier.name} - SOLD OUT`;

        const waitlistBtn =
          document.createElement(
            "button"
          );

        waitlistBtn.textContent =
          "Join Waitlist";

        waitlistBtn.addEventListener(
          "click",
          () => {
            alert(
              "Added to waitlist"
            );
          }
        );

        card.appendChild(
          tierElement
        );

        card.appendChild(
          waitlistBtn
        );

      } else {

        tierElement.textContent =
          `${tier.name} - ₦${tier.price}`;

        const buyButton =
          document.createElement(
            "button"
          );

        buyButton.textContent =
          `Buy ${tier.name}`;

        buyButton.addEventListener(
          "click",
          () => {
            window.location.href =
              "checkout.html";
          }
        );

        card.appendChild(
          tierElement
        );

        card.appendChild(
          buyButton
        );

      }

    });

    container.appendChild(card);

  });

}

renderEvents(events);

search.addEventListener(
  "input",
  (event) => {

    const term =
      event.target.value
        .toLowerCase();

    const filtered =
      events.filter(
        event =>
          event.name
            .toLowerCase()
            .includes(term)
      );

    renderEvents(filtered);

  }
);

sortBtn.addEventListener(
  "click",
  () => {

    const sorted =
      [...events].sort(
        (a, b) =>
          a.name.localeCompare(
            b.name
          )
      );

    renderEvents(sorted);

  }
);