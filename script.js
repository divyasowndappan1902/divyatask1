// 1.Hello Javascript
console.log("1.Hello, Javascript");

// 2.var, let, const
var a = 10;
let b = 20;
const c = 30;
console.log("2.var:", a, "let:" , b, "const:", c);

// 3.Arithmetic operations
let x = 10, y = 5;
console.log ("3. Add:", x + y);
console.log ("Subtract:", x - y);
console.log ("Multiply:", x * y);
console.log ("Divide:", x / y);

// 4.Even  or Odd
let num = 7;
console.log("4.", num % 2=== 0 ? "Even" : "Odd");

// 5. Largest of three numbers
let n1 = 10, n2 = 25, n3 = 15;
let largest = Math.max(n1, n2, n3);
console.log("5.Largest:", largest);

// 6. Leap Year
let year = 2024;
let leap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
console.log("6.", leap ? "leap year": "Not a Leap Year");

// 7. Print 1 to 10
console.log("7. Numbers 1 to 10");
for (let i=1; i<=10; i++) {
    console.log(i);
}

// 8. Sum from 1 to N
let N = 5, sum = 0;
for (let i = 1; i <= N; i++) {
    sum += i;
}
console.log("8.Sum from 1 to", N, "=", sum);