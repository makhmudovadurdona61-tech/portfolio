// let str1 = "hello world"
// let str2 = 'hello world'
// let str3 = `hello world ${str1}`
// let str4 = `hello world ${str2.toUpperCase()}`;

// console.log(str1);
// console.log(str2);
// console.log(str3);
// console.log(str4);


// indexOF() => berilgan string ichidagi hariflarni index aniqlab beradi?
// let str1 = "hello world";
// console.log(str1.indexOf(" "));


// lastIndexOf() => berilgan stringni ichidagi hariflarni index aniqlab beradi sanoq orgasidan boshlanadi?
// let str ="hello world"
// console.log(str.lastIndexOf("h"));

//charAt() => berilgan stringni ichidagi harifni birinchi harifini qirqibberadi? son kiritsangiz o'sha indexdagi  harifni olib beradi?
// let str1 = "hello world";
// console.log(str1.charAt());

// masala 
// let ism ="alisher";
// let ism2 = ism.charAt().toUpperCase() + ism.slice(1).toLowerCase();
// console.log(ism2);

// let str1 = "hello world";
// console.log(str1.includes("he")); //true
// console.log(str1.includes("heo")); //false

// let str1 = "     hello world     ";
// console.log(str1);
// console.log(str1.length); //21
// let str2 = str1.trim();
// console.log(str2.length);
// let str3 = str1.trimEnd()
// let str4 = str1.trimStart()
// console.log(str3);
// console.log(str4);

// startsWidth() => berilgan stringni boshlanishidagi harifni tekshiradi?

//endWith() =>  berilgan stringni oxirdagi harifini tekshiradi?

// let str1 = "hello world";
// console.log(str1.startsWith("hello"));//true
// console.log(str1.startsWith("ello"));//false

// console.log(str1.endsWith("hello")); //false
// console.log(str1.endsWith("ello")); //true 

let str1 = "hello world";
console.log(str1.slice(-2));
console.log(str1.substring(-2));
console.log(str1.substr(1,5));