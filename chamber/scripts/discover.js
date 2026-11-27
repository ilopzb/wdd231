
import { interests } from "../data/interests.mjs";

const cards = document.querySelector("#discover-cards");

// Display places of interest

function displayInterests() {
  interests.forEach((interest, index) => {

    const card = document.createElement("article");
    card.classList.add("interest-card");

    const title = document.createElement("h2");
    title.textContent = interest.name;

    const figure = document.createElement("figure");

    const image = document.createElement("img");
    image.src = interest.image;
    image.alt = interest.name;
    image.width = 300;
    image.height = 200;
    image.loading = index < 2 ? "eager" : "lazy";

    figure.appendChild(image);

    const address = document.createElement("address");
    address.textContent = interest.address;

    const description = document.createElement("p");
    description.textContent = interest.description;

    const button = document.createElement("button");
    button.textContent = "Learn More";
    button.type = "button";

    button.setAttribute(
      "aria-label",
      `Learn more about ${interest.name}`
    );

    button.addEventListener("click", () => {
      window.location.href = interest.url;
    });

    card.append(
      title,
      figure,
      description,
      address,
      button
    );

    cards.appendChild(card);
  });
}

displayInterests();

// Display visitor message

const visitMessage = document.querySelector("#visit-message");

const currentVisit = Date.now();
const lastVisit = localStorage.getItem("lastDiscoverVisit");

const millisecondsPerDay = 1000 * 60 * 60 * 24;

if (lastVisit === null) {

  visitMessage.textContent =
    "Welcome! Let us know if you have any questions.";

} else {

  const daysBetween = Math.floor(
    (currentVisit - Number(lastVisit)) / millisecondsPerDay
  );

  if (daysBetween < 1) {

    visitMessage.textContent =
      "Back so soon! Awesome!";

  } else if (daysBetween === 1) {

    visitMessage.textContent =
      "You last visited 1 day ago.";

  } else {

    visitMessage.textContent =
      `You last visited ${daysBetween} days ago.`;
  }
}

// Save current visit

localStorage.setItem("lastDiscoverVisit", currentVisit);
