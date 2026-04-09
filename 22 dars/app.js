// let [olma,...mevalar]=["olma","anor","banan"];
// console.log(olma);
// console.log(anor);
// console.log(banan);
// console.log(mevalar);

// console.log(Array[0]);
// console.log(Array[1]);
// console.log(Array[2]);

// let son =15;
let arry =[1,2,3,4,5];
// localStorage.setItem("number",son);
// let son1 =localStorage.getItem("number")
// console.log(son1);
// localStorage.clear()
// localStorage.removeItem("son")

let paha = document.querySelector("p");
localStorage.setItem("number",0)
let son = localStorage.getItem("number");
paha.textContent = localStorage.getItem("number");

function counter(){
  son++;
  localStorage.setItem("number",son);
  paha.textContent = localStorage.getItem("number");
  console.log(son);
}

function refresh(){
  son =0;
  localStorage.setItem("number",son);
  paha.textContent = localStorage.getItem("number");
}

paha.textContent = localStorage.getItem("number")