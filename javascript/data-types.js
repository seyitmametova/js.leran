// Data types - ma'limot turlari
//primitive types va reference(object) types

const { Children } = require("react");

//  * 1. number
let myFavouriteNumber = 7;
console.log(myFavouriteNumber);
// type checking
// type operator
console.log(typeof myFavouriteNumber); //number
console.log(typeof 12.77); //number
// * 2. string
let txt = "text";
console.log(typeof txt, txt);
console.log(typeof "test", typeof "lorem");

// * 3. boolean (true/false)
let isAdmin = true;
let isMarried = false;
console.log(isAdmin, isMarried);
console.log(typeof isMarried);

//  * 4. undefined
let lastname;
console.log(lastname, typeof lastname); //undefined
lastname = "Muxtorov";
console.log(typeof lastname);

var username;
console.log(username, lastname);
console.log(typeof username); //undefined

// * 5.null
let user = null;
console.log(user);
console.log(typeof user); //object //js bug
// ...
user = {
  name: "manual Tester",
  phone: "+99855677854",
  email: "yulduzsayitmametova@gmail.com",
};
// * 6. BigInt
const bigintVariabls =
  1234567890098887423346578275486786734810756763478634576347538457124184578477845476n;
console.log(bigintVariabls);
console.log(typeof bigintVariabls); //bigint

// * 7. Symbol
const SymbolVariable = Symbol("uniqueId");
console.log(SymbolVariable);
console.log(typeof SymbolVariable); //symbol

// * 8. Reference types (object)
// object
const admin = {
  login: "admin12345",
  password: "adminPassword",
  isSuperAdmin: false,
};
console.log(admin);
console.log(typeof admin);
console.log(admin.login, admin.password);
console.log(admin.login, admin.password, admin.isSuperAdmin);

//  *array
const nums = [12, 77, 1.77, 45.89];
console.log(nums, typeof nums);

// function
function addNumbers(a, b) {
  return a + b;
}
console.log(addNumbers(12, 45));
console.log(typeof addNumbers);
