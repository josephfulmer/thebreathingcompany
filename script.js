const offers = [
  {
    name: "1-on-1 Coaching Call",
    description: "A private session focused on your personal growth and development.",
    price: "$100",
    paymentLink: "PASTE_STRIPE_LINK_HERE"
  },
  {
    name: "Live Christ-Centered Masculinity Workshop",
    description: "Join a guided group experience for learning, exploration, and connection.",
    price: "$350",
    paymentLink: "PASTE_STRIPE_LINK_HERE"
  },
  {
    name: "Channeled Reading",
    description: "A personalized reading delivered to you as a 5-20 minute voice recording.",
    price: "$5",
    paymentLink: "PASTE_STRIPE_LINK_HERE"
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
