////سوال یک
let seasonNumber =2;
switch (seasonNumber) {
  case 1:
    console.log("بهار");
    break;
  case 2:
    console.log("تابستان");
    break;
  case 3:
    console.log("پاییز");
    break;
  case 4:
    console.log("زمستان");
    break;
  default:
    console.log("عدد معتبر وارد کن");
}

////سوال پنج

let totalPrice = 150000; 

let shippingCost;

if (totalPrice < 100000) {
  shippingCost = 20000;
} else if (totalPrice >= 100000 && totalPrice <= 200000) {
  shippingCost = 10000;
} else {
  shippingCost = 0;
}

console.log("هزینه ارسال =", shippingCost);