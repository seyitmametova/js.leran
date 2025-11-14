const number = 7;
if (number > 0 && number < 5) {
  console.log("Berilgan son musbat");
} else {
  console.log("berilgan son manfiy");
}
console.log("If blockidan keyingi code qator");

let score = 58;
if (score >= 56 && score < 70) {
  console.log("3 baho ");
}
if (score >= 70 && score < 85) {
  console.log("4 baho ");
}
if (score >= 85 && score < 100) {
  console.log("5 baho ");
} else {
  console.log("Imtihondan o'ta olmadi");
}

let productPrice = 40;
const isMember = true;
const hasCoupon = true;

if (isMember) {
  console.log("A'zolikka chegirma qo'llaniladi: 10%");
  productPrice *= 0.9; //productprice = prosuctprice * 0.9
}
if (hasCoupon) {
  console.log("kuponga chegirma qo'llaniladi: 5%");
  productPrice *= 0.95;
}
if (productPrice < 50) {
  console.log("Qo'shimcha chegirma qo'llanilladi: 5%");
  productPrice *= 0.95;
}

console.log("Jami to'lovi", productPrice); //50
