// const ism = "Abdulaziz";
// const age = 17;
// const hobby = "Vollyball";

// function count() {
//   console.log("HI JavaScript");
// };
// export {ism, age, hobby};

// export default count;

const tasbexTitle = document.querySelector(".tasbex__title");
const tasbexAdd = document.querySelector(".tasbex__add");
const tasbexReset = document.querySelector(".tasbex__reset");

let son = 0;

function counterAdd() {
  son++; 
  tasbexTitle.textContent = son;
}

function counterReset() {
  son = 0;
  tasbexTitle.textContent = son;
}