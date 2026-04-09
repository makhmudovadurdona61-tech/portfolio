// scope => Global, Function, Block..?

// Global Scope => JS fayilini hamma qismi Global scopga kiradi.
// Block scope => O'zining Blockida ishlaydi.Tashqariga chiqa olmaydi.

// let o = 19;
// {
//   let a = 15;
//   console.log(o);//19
//   {
//     let b = 16; 
//     {
//       let c = 18;
//       console.log(b);//16
      
//     }
//   }
// }
// console.log(a);

// Function Scope => O'zining Blockida ishlaydi Tashqariga chiqa oladi? Return qaytganda.

// function count(a,b,c) {
  // console.log(15);
  // console.log(a,b,c);
  // return a + 11; //30
  // console.log(19);
// }


//*************************************
//Housting => Ko'tarilish.? => Function Declaration. var, class.


// Decloration 
// function func1(){
//   console.log(15);
// }

// //Expresion
// const func2 = function() {
//   console.log(16);
// };

// //Arrow
// const func3 = () => {
//   console.log(17);
// };

// func1();
// func2();
// func3();

// Closure => O'zidan oldin function ni ichidagi O'zgaruvchini eslab qoladi?

function outer() {
  let son = 0; //O'zgaruvchi..?

  return function inner() {
    son++; //
    console.log(son);
  };
} 

let counter = outer();
console.log(counter());