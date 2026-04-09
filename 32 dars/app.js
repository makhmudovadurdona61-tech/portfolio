//**********Slice Slider**********//
$(document).ready(function(){
  $(".slider").slick({
    autoplay: true, // Avtomayikaylanish
    autoplaySpeed: 2000, // 2  soniyada o'zgaradi
    dots: true, // Pastki nuqtalar
    arrows: true, //Chap-O'ng tugmalar
    infinite: true, // cheksiz aylanish
    speed: 500, // O'tish tezligi
    slidesToShow: 6, //Nechta slayd ko'rsatilishi
    slidesToScroll: 6, //Nechta slayd o'zgailishi
  });
});





//1
// function createPhoneNumber(numbers) {
//   return `(${numbers.slice(0,3).join('')}) ${numbers.slice(3,6).join('')}-${numbers.slice(6).join('')}`;
// }

//2
// function firstNonRepeatingLetter(s) {
//   const lower = s.toLowerCase();

//   for (let i = 0; i < s.length; i++) {
//     if (lower.indexOf(lower[i]) === lower.lastIndexOf(lower[i])) {
//       return s[i]; // return original case
//     }
//   }

//   return "";
// }