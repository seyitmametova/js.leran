//  Type conversion in JavaScript
// 1 * number()
console.log(typeof NaN); // number
const age = "27"; //string
console.log(typeof age); // string
console.log(Number(age)); //48 => number
console.log(typeof Number(age)); // number
console.log(Number("text")); // NaN => not a number
console.log(Number("12as")); //NaN
console.log(Number("12.88")); //12.88
// 2 parseInt(), pareseFlat()
console.log(parseInt("17")); //17
console.log(typeof parseInt("17")); //number
console.log(parseInt("17.3465625")); //17
console.log(parseInt("z-generation")); //NaN
console.log(parseInt("12abd")); //12
console.log(parseFloat("17.89")); //17.89
console.log(typeof parseFloat(102.12)); //number
console.log(parseFloat("117")); //117
console.log(parseFloat("testlar")); //NaN
concole.log(parseFloat("12.58as")); //12.58

// 3. String()
console.log(String(78)); // "78"
console.log(typeof String(102)); //string
console.log(typeof String(true)); //strng

// 4. boolean()
console.log(Boolean(0)); //false
console.log(Boolean(1)); //true
console.log(Boolean("hello")); //true
console.log(Boolean("")); //false
console.log(Boolean(" ")); //true
console.log(Boolean({})); //true
console.log(Boolean([])); //true

// 5.type coercison
console.log(5 + "12"); // `5` + `12` => `512`
console.log(`15` * 3); // 45 => number
console.log(`30` - 44); // -14 => number
console.log("145" / 5); // 29 => number

console.log(Number(`17`) - String(10)); //7 - `10` = 17-10=7
console.log(parseFloat(`a132b`) * 5); //NaN  * 5 = NaN

//
