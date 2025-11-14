// * arifmetik operatorlar
//moldulus operatori
console.log(6 % 3); //Output : 0
console.log(2 % 3, 7 % 10); //2 , //7
console.log(5 ** 2); //25
console.log(144 ** (1 / 2)); //12
console.log(729 ** (1 / 3)); // 8.999999999999998999
// * increment ve decrement opertorlar
// postfix increment(x++)
// let x = 5;
// let y = x++;
// console.log(x); //6
// console.log(y); //5
// postfix increment(x++)
let x = 7;
let y = ++x;
console.log(x); //8
console.log(y); //8
// * postfix decrement(x--)
let a = 12;
letb = a--;
console.log(a); //11
console.log(b); //12
// * prefix decrement(--x)
let c = 4;
let d = --c;
console.log(c); //3
console.log(d); //3

// * solishtirsh operatorlar
// ==,(loose equaity bosh) ===,(strict equaity) !=, !==, >, <,
console.log(77 == "77"); //true
console.log(5 == 7); // false
console.log(5 == "5"); // true (string "5" is converted to number 5)
console.log(false == 0); // true ( false is convrcced to 0)
console.log(null == undefined); // true
console.log(5 === "5"); //false
console.log(false === 0);
console.log(null === undefined);
