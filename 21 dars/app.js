//////////////////////////////////////  Events  ///////////////////////////////////////

// click
// double click
// mouseover
// mouseout
// mousedown
// mouseup

// keydown (key is pressed down)
// keyup (key is released)
// keypress (deprecated)



let box = document.querySelector('.box');
let cards = document.querySelector('.cards');
let headerBtn = document.querySelector('.header_btn');
let table = document.querySelector("table")

function boxOpen(){
  cards.style.display="block";
}

box.addEventListener("submit", (e) => {
    e.preventDefault();
let tableTr = document.createElement("tr")

  tableTr.innerHTML =`
    <td>${e.target[0].value}</td>
    <td>${e.target[1].value}</td>
    <td>${e.target[2].value}</td>
    <td>${e.target[3].value}</td>
    <td><i class="fa-solid fa-trash"></i></td>
`;
table.appendChild(tableTr);
cards.style.display = "none"
    e.target[0].value = "";
    e.target[1].value = "";
    e.target[2].value = "";
    e.target[3].value = "";
});


table.addEventListener("click", (e) => {
  e.preventDefault();
  if(e.target.classList.value === "fa-solid fa-trash") {
     e.target.parentElement.parentElement.remove()}
});