//string

// let ism = prompt("Yoshingizni kiriting: ")

// if(yosh >= 18){
//   console.log();
//   (`siz katta yoshli odamsiz`);
// } else{
//   console.log();
//   (`siz hali kichkina odamsiz`);
// }



// let fruit = "apple"
// console.log(fruit.length);

// //toUpperCase() => valueni hammasini katta qilibberadi 
// let laptop = "machbook"
// console.log(laptop.toUpperCase());

// // toLowerCase() => valueni hammasini kichik harifga o'tkazadi
// let book = "HARRIY POTTER"
// console.log(book.toLowerCase());

// // slice() => slice(stard/end) => kesib beradi va manfiy qiymat qabul aqiladi
// let film = "Uyda yolg'iz"
// console.log(film.slice(5,12));

// let tec = "JavaScript string metodlar"
// console.log(tec.slice(-9));


// let text = "Men algoritmda o'qiyman"
//1-usul
// text = text 
//   .replace("Men", "Men")
//   .replace("algoritmda", "ALGORITMda")
//   .replace("o'qiyman", "ishlayman");
//   console.log(text);

// // 2-usul
// let word = text.slice(4,12).toUpperCase();
// console.log(word);
// text = text.replace('algoritm', word);
// text = text.replace("o'qiyman", "ishlayman")
// console.log(text);

// let a = " I love coding";
// console.log(a.split());
// console.log(a.split(''));
// // '' string yozilsa har bir harifni stringa  olib ummumiy arrayga o'rab beradi
// console.log(a.split(' '));
// // har bir so'zni stringa olib  ummumiy arrayga o'rab beradi

// // 3- usul 
// let text1 = "men algoritmda o'qiyamn";
// let r = text1.split(' ')[1].slice(0, 6).toUpperCase();
// let u = text1.split(' ')[0]
// let y = text1.split(' ')[2]
// console.log(`${u} ${r}da ${y}`);





let username = "Programmer_2024";
console.log(username.length);

let city = "samarqand";
console.log(city.toUpperCase());

let course = "Web Dasturlash";
console.log(course.slice(4));

let fikr = "Bu juda yomon kun";
console.log(fikr.replace("yomon", "yaxshi"));

let email = "USER@GMAIL.COM";
console.log(email.toLowerCase());

let file = "index.css";
console.log(file.slice(-3).toUpperCase()); 

let tel = "998-90-123-45-67";
console.log(tel.replaceAll("-", " ")); 

let fullname = "Axmedov Bobur";
let parts = fullname.split(" ");
console.log(`${parts[1]} ${parts[0]}`); 

let text = "Men python o'rganayapman";
console.log(
  text.replace("python", "JavaScript").toUpperCase()
);

let cardInfo = "8600 1234 5678 9999";
console.log("Karta raqami: " + cardInfo.slice(-4));