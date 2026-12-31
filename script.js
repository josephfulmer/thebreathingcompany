const offers = [
  {
    name: "1-on-1 Coaching Call",
    description: "An hour-long private session focused on your personal growth and development.",
    price: "$50",
    paymentLink: "https://buy.stripe.com/dRm7sL4v406C8OJem14ZG02"
  },
  {
    name: "Live Christ-Centered Masculinity Workshop",
    description: "Join a month-long, guided group experience for learning how to embody a christ-centered vision of manhood, exploration of anti-life programans around being a man, and connection with other men of God. Beginning the first of every month. ",
    price: "$750",
    paymentLink: "https://buy.stripe.com/cNi4gz1iS8D84ytem14ZG01"
  },
  {
    name: "Channeled Reading",
    description: "A personalized reading delivered to you as a 5-20 minute voice recording.",
    price: "$5",
    paymentLink: "https://buy.stripe.com/8x2fZh6DcaLgghb7XD4ZG00"
  }
];

const offerList = document.getElementById("offer-list");

offers.forEach((offer) => {
  const card = document.createElement("div");
  card.className = "offer-card";

  card.innerHTML = `
    <h3>${offer.name}</h3>
    <p class="offer-description">${offer.description}</p>
    <p class="offer-price">${offer.price}</p>
    <a class="button" href="${offer.paymentLink}" target="_blank" rel="noopener">
      Book / Pay
    </a>
  `;

  offerList.appendChild(card);
});
