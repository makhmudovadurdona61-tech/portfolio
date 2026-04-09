// >>>>>>>>>>>>>>>>>>...SettimeOut  setInterval...<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// console.log("salom");

// setTimeout(() => {
//   console.log("hell0000000000");
// }, 5000);

// console.log("hello");


// setInterval(() => {
//     son++;
//   console.log(son);
// }, 1000);


let date = new Date();
// console.log(date);

const hours =document.querySelector(".hours")
const minut = document.querySelector(".minut")
const second = document.querySelector(".second")

const sound = document.querySelector("tickSound");

setInterval(() => {
  let date = new Date()
  hours.textContent = date.getHours();
  minut.textContent = date.getMinutes();
  second.textContent = date.getSeconds();

  sound.currentTime = 0;
  sound.play();
}, 1000);