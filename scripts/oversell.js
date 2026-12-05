let remainingTickets = 1;

async function buyTicket(user) {
  if (remainingTickets > 0) {
    await new Promise(resolve =>
      setTimeout(resolve, 20)
    );

    remainingTickets--;

    console.log(
      `${user} bought a ticket`
    );

    return true;
  }

  return false;
}

async function runDemo() {
  const buyers = [];

  for (let i = 1; i <= 50; i++) {
    buyers.push(
      buyTicket(`Customer ${i}`)
    );
  }

  await Promise.all(buyers);

  console.log(
    "Tickets remaining:",
    remainingTickets
  );
}

runDemo();