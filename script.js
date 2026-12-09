const cats = [
  {
    name: "Billy", age: 3, isAdopted: false,
    picture: "https://placecats.com/300/300"
  },
  {
    name: "Lucky", age: 1, isAdopted: false,
    picture: "https://placecats.com/300/301"
  },
  {
    name: "Symba", age: 4, isAdopted: false,
    picture: "https://placecats.com/300/302"
  },
  {
    name: "Léo", age: 2, isAdopted: false,
    picture: "https://placecats.com/300/303"
  },
  {
    name: "Milo", age: 1, isAdopted: false,
    picture: "https://placecats.com/300/304"
  },
  {
    name: "Charly", age: 6, isAdopted: false,
    picture: "https://placecats.com/300/305"
  },
];

// Écris ton code sous cette ligne
const cardsContainer = document.querySelector(".cards");
const adoptedCount = document.querySelector("#adopted-count");

console.log(`${cats.length} chats à adopter`);

console.log(typeof cardsContainer);
console.log(typeof adoptedCount);

function createCard(cat) {
  const card = document.createElement("figure");
  const cardImg = document.createElement("img");
  const cardBody = document.createElement("figcaption");
  const heading = document.createElement("h2");
  const paragraphe = document.createElement("p");
  const cardButton = document.createElement("button");

  card.classList.add("card");
  cardImg.src = cat.picture;
  cardImg.alt = cat.name;

  cardImg.classList.add("card-img");
  card.appendChild(cardImg);

  cardBody.classList.add("card-body");
  card.appendChild(cardBody);

  heading.classList.add("card-title");
  heading.textContent = cat.name;
  cardBody.appendChild(heading);


  paragraphe.classList.add("card-age");
  paragraphe.textContent = cat.age <= 1 ? `${cat.age} an` : `${cat.age} ans`;
  cardBody.appendChild(paragraphe);

  cardButton.classList.add("card-button");
  cardButton.textContent = "Adopter";
  cardButton.addEventListener("click", (event) => {
    event.preventDefault;
    cardButton.isAdopted = true;
    cardButton.textContent = "Adopté ✓";
    cardButton.disabled = true;
  })
  cardBody.appendChild(cardButton);

  return card;
}

cats.forEach((cat) => {
  cardsContainer.appendChild(createCard(cat));
})

function updateAdoptedCount() {
  const adoptedCats = cats.filter((cat) => cat.isAdopted);
  const count = adoptedCats.length;
  if (count < 2) {
    adoptedCount.textContent = `${count} chat adopté`;
} else {
    adoptedCount.textContent = `${count} chats adoptés`;
}
}


// cardsContainer.appendChild(createCard(cats[0]));
