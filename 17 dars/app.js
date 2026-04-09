// //1.GetAtribute..?
// //2.SetAtribute..?
// //3.ClassList...? => add,remove and toggle...?

// let wrap =document.querySelector(".wrapper")
// console.log(wrap.getAttribute("class"));
// console.log(wrap.getAttribute("id"))
// console.log(wrap.getAttribute("style"))

// // console.log(wrap.setAttribute("class","box"))
// // console.log(wrap.setAttribute("id","box"))
// // console.log(wrap.setAttribute("style","color: red"))

// function func() {
//   wrap.setAttribute("id","box");
//   wrap.textContent="Salom🎃";
//   wrap.Style.backgroundColor="yellow"
// }



// let counter=document.querySelector("count")
// let wrap=document.querySelector("wrapper")

// let son = 0;
// function funAdd(){
//   son++;
//   counter.textContent = son;

// }

// function funRemove(){
//   son=0;
//   counter.textContent=son;
//   wrap.setAttribute("id","red")
// }



let menu1 = document.querySelector(".menu");
let menuTitle =document.querySelector(".menu_title");

function red() {
  menu1.style.backgroundColor = "red";
  menuTitle.textContent = "Qizil";
  
}

function green() {
  menu1.style.backgroundColor = "green";
  menuTitle.textContent = "yashil";
}

function yellow() {
  menu1.style.backgroundColor = "yellow";
  menuTitle.textContent = "sariq";
}

function Drakblue() {
  menu1.style.backgroundColor = "darkblue";
  menuTitle.textContent = "";
}

function white() {
  menu1.style.backgroundColor = "white";
  menuTitle.textContent = "oq";
}

function orange() {
  menu1.style.backgroundColor = "orange";
  menuTitle.textContent = "olovRang";
}
