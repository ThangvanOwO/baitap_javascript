
console.log("1. Giá trị của biến var trước khi khai báo: " + counterVar);
//hoisting cho phép sử dụng biến var trước khi khai báo mặc định là undefined
var counterVar = 10;
console.log("Giá trị sau khi gán: " + counterVar);
// kq 10
let counterLet = 20;
console.log("Giá trị của let sau khi khai báo: " + counterLet);
//kq 20
const counterCost = 30;
console.log("Giá trị của const sau khi khai báo: " + counterCost);
//kq 30