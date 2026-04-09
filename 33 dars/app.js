const text = document.querySelector(".text");
const forma = document.querySelector("#forma");

// let ism ="@gamil.com";
let ism2 = "Ali";
// let regEx = /?@gamil.com/;
let regEx2 =/^[a-zA-Z0-9]{6,12}$/;
// console.log(regEx.test(ism));
console.log(regEx2.test(ism2));

forma.addEventListener("submit",(e) => {
  e.preventDefault();
  let inputVal = e.target[0].value;

  if (regEx2.test(inputVal)) {
    text.textContent = "Siz malumotni to'g'ri kiritdiniz";
  } else {
    text.textContent = "Siz 6 yoki 12 tagacha malumot kiritdingiz.Malumot xato."
  }
  setTimeout(() => {
    text.textContent = "";
  }, 5000)
});

