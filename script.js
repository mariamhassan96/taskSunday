
function sum(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}

function isEven(n) {
  return n % 2 === 0;
}

function isOdd(n) {
  return n % 2 !== 0;
}

function yearsToDays(years) {
  return years * 365;
}

function checkAge(age) {
  return age >= 18 ? "Adult" : "Minor";
}

function getAbs(n) {
  return Math.abs(n);
}

function hoursToSeconds(hours) {
  return hours * 3600;
}

function triangleArea(base, height) {
  return (base * height) / 2;
}

function remainder(a, b) {
  return a % b;
}

function isDivisibleByTen(n) {
  return n % 10 === 0;
}

function cube(n) {
  return n ** 3;
}

function greet(name) {
  return `Hello ${name}`;
}

function isEmpty(str) {
  return str.length === 0;
}

function strLength(str) {
  return str.length;
}

function compareStrings(str1, str2) {
  return str1 === str2;
}

function getMin(a, b) {
  return Math.min(a, b);
}

function getMax(a, b) {
  return Math.max(a, b);
}

function kmToMeters(km) {
  return km * 1000;
}

function celsiusToFahrenheit(c) {
  return (c * 9/5) + 32;
}
function getFirstElement(arr) {
  return arr[0];
}

function getLastElement(arr) {
  return arr[arr.length - 1];
}

function sumArray(arr) {
  return arr.reduce((sum, n) => sum + n, 0);
}

function averageArray(arr) {
  return arr.length === 0 ? 0 : sumArray(arr) / arr.length;
}

function findElement(arr, elem) {
  return arr.includes(elem);
}

function filterEvens(arr) {
  return arr.filter(n => n % 2 === 0);
}