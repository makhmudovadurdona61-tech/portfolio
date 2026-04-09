// let hafta = prompt("Hafta kinini kiriting:");
// switch (hafta) {
//   case  "Dushanba":
//     console.log("Monday");
//     break;
//   case "Seshanba":
//     console.log("Thuesday");
//     break;
//   case "Chorshanba":
//     console.log("Weansday")
//     break;
//   case "Payshanba":
//     console.log("Thoseday"); 
//     break;   
//   case "Juma":
//     console.log("Friday");
//     break;
//   case "Shanba":
//     console.log("Saturday")
//     break;
//   case "Yakshanba":
//     console.log("Sunday")
//     break;
//     default:
//     console.log("Bunday kun yoq");
// }


// let a = 10;
// let b = 15;

// console.log(a==b? "to'g'ri":"noto'g'ri");

// let yosh = Number (prompt("yosh ni kiriting:"));
// yosh <= 13? console.log("bola"):
// yosh <= 18? console.log("o'smir"):
// yosh <= 30? console.log("yosh"):
// yosh <= 60? console.log("katta yoshli"):
// console.log("qatiya");

// let number  = Number (prompt("son kiriting"))
// number  % 2 ==0;
// console.log("juft son");

// number  % 2 ==1;
// console.log( "Toq son");






///////////////HomeWork///////////////////////

let taom = prompt("Taom nomini kiriting:");
switch (taom) {
  case  "Gamburger":
    console.log(12.000);
    break;
  case "Chizburger":
    console.log(15.000);
    break;
  case "Hot-dog":
    console.log(10.000)
    break;
  case "Lavash":
    console.log(30.000); 
    break;   
  case "Pizza":
    console.log(60.000);
    break;
  case "Kartoshka fri":
    console.log(10.000)
    break;
  case "Sendvich":
    console.log(12.000)
    break;
    default:
    console.log("Bunday taom yoq!");
}


let oy = prompt("oy nomini kiriting:");
switch (oy) {
  case  "yanvar":
    console.log("yanvar 31 kun");
    break;
  case "fevral":
    console.log("fevral 28 kun");
    break;
  case "mart":
    console.log("mart 31 kun")
    break;
  case "aprel":
    console.log("aprel 30 kun"); 
    break;   
  case "may":
    console.log("may 31 kun");
    break;
  case "iyun":
    console.log("iyun 30 kun")
    break;
  case "iyul":
    console.log("iyul 31 kun")
    break;
  case "avgust":
    console.log("avgust 31 kun")
    break;
  case "sentabr":
    console.log("sentabr 30 kun")
    break;
  case "noyabr":
    console.log("noyabr 31 kun")
    break;
  case "oktyabr":
    console.log("oktyabr 30 kun")
    break;  
  case "dekabr":
    console.log("dekabr 31 kun")
    break;
}




let guruh = [ "Sultonbek","Qudratbek", "Hasanboy","Marjona", "Zuhra", "Charos", "Durdona"];
let ism = prompt("Ismingizni kiriting:");

switch (ism) {
    case "Sultonbek":
    case "Qudratbek":
    case "Hasanboy":
    case "Marjona":
    case "Zuhra":
    case "Charos":
    case "Durdona":
        console.log("Darsda bor");
        break;
    default:
        console.log("Darsda yo‘q");
}


let a = prompt("Birinchi sonni kiriting:");
let b = prompt("Ikkinchi sonni kiriting:");

console.log(a - b > 0 ? a : b);


let t = prompt("Temperaturani kiriting:");

console.log(
    t < 0 ? "Muzlaydi" :
    t > 30 ? "Issiq" :
    "Oddiy"
);


let truePassword = "XARBIY";
let userPassword = prompt("Parolni kiriting:");

console.log(
  userPassword === truePassword
  ? "parol to'g'ri kiritildi!":
    "Parol xato!"
);
