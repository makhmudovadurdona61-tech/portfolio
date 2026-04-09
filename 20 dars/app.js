/////////////////Events/////////////////
// click
// dbclick
//mouseover/mouseout
//mousemove
//mousedown/moueup

//keydown (key is pressed down)
// keyup (key is relwased)
//keypress (deprecated)


let box = document.querySelector(".box")
let heading = document.querySelector(".heading")

box.addEventsListener("submit", (e) => {
  e.preventDefault();
  console.log(e.target[0].value);


  heading.textContent = e.target[0].value;
  e.target[0].value = "";

  tableTr.children[0].tetxContent = e.target[0].value;
  tableTr.children[1].tetxContent = e.target[1].value;
  tableTr.children[2].tetxContent = e.target[2].value;
  tableTr.children[3].tetxContent = e.target[3].value;


  e.target[0].value = "";
  e.target[1].value = "";
  e.target[2].value = "";
  e.target[3].value  ="";
});