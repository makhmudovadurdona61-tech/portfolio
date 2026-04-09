let products = [
  {
    id: 1,
    img: "./img/Iphone 14 pro 1.png",
    title: "Apple iPhone 14 Pro Max 128GB Deep Purple (MQ9T3RX/A)",
    price: "900",
  },
  {
    id: 2,
    img: "./img/Iphone 14 pro 1.png",
    title: "Blackmagic Pocket Cinema Camera 6k",
    price: "900",
  },
  {
    id: 3,
    img: "./img/Iphone 14 pro 1.png",
    title: "Apple Watch Series 9 GPS 41mm Starlight Aluminium ",
    price: "900",
  },
  {
    id: 4,
    img: "./img/Iphone 14 pro 1.png",
    title: "AirPods Max Silver Starlight Aluminium ",
    price: "900",
  },
  {
    id: 5,
    img: "./img/Iphone 14 pro 1.png",
    title: "Samsung Galaxy Watch6 Classic 47mm Black",
    price: "900",
  },
  {
    id: 6,
    img: "./img/Iphone 14 pro 1.png",
    title: "Galaxy Z Fold5 Unlocked | 256GB | Phantom Black",
    price: "900",
  },
  {
    id: 7,
    img: "./img/Iphone 14 pro 1.png",
    title: "Galaxy Buds FE Graphite lorem lorem",
    price: "900",
  },
  {
    id: 8,
    img: "./img/Iphone 14 pro 1.png",
    title: "Apple iPad 9 10.2 64GB Wi-Fi Silve(M 2021",
    price: "900",
  },
];

let card = [];

const hero = document.querySelector(".hero");
const modal = document.querySelector(".basket");

products.forEach((item) => {
  let heroCards = document.createElement("div");
  heroCards.classList.add("hero__cards");

  heroCards.innerHTML = `
    <img src="${item.img}" alt="" />
    <h2> ${item.title}</h2>
    <p>$ ${item.price}</p>
    <button onclick = "addId(${item.id})">Buy Now</button>
  `;

  hero.appendChild(heroCards);
});

function addId(id) {
  let product = products.find((item) => item.id === id);
  card.push(product);
  addBasket();
}

function modalAdd() {
  modal.classList.toggle("basket__close");
}

function addBasket() {
  modal.innerHTML = ``;
  
  card.forEach((item) => {
    let basketCards = document.createElement("div");
    basketCards.classList.add("basket__cards");
    basketCards.innerHTML = `
    <img src="${item.img}" alt="" />
    <h2>${item.img}</h2>
    <p>${item.price}</p>
     <button
     onclick="modalAddclass="navbar__card--btn">
   <i class="fa-solid fa-cart-shopping"></i>
 </button>`;
    modal.appendChild(basketCards);
  });
}

function filterid(id) {
  let productFilter = card.filter((item) => item.id !==id);
  card = productFilter;
  addBasket();
}
