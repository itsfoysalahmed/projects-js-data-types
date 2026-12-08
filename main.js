//****Primitive Datatype *****

// Number data type:
let age = 34;
console.log(age);
console.log(typeof age);

// String
const firstName = "Foysal";
const lastName = "Ahmed";
const fullName = firstName + lastName;
console.log(fullName);
console.log(typeof fullName);

// Boolean
let isLogin = true;
console.log(isLogin);
console.log(typeof isLogin);

// undefine
let email;
console.log(email);
console.log(typeof email);

//Null
let friendName = null;
console.log(friendName);
console.log(typeof friendName);

//****Non-Primitive Datatype *****

// Function

function info() {
  console.log("My name is Foysal");
}
info();

// Array

let cars = ["Toyota", "Honda", "Hyundai", "Kia", "Ford"];
console.log(cars[(0, 3, 1)]); // Ami cacchilam 3ta cars er e nam asbe

// Object
let student = {
  name: "Foysal",
  id: 123456,
  contactNumber: 1804239120,
};
console.log("Contact Number:" + student.contactNumber);
console.log("Id:" + student.id);
console.log("Name:" + student.name);

//  Home work

var country = "Bangladesh";
console.log(country);

country = "India";
console.log(country);

//Global
const fName = "Foysal Ahmed";
{
  console.log(fName);
}

// Block

{
  const a = "This is block scope";
}
// console.log(a);
{
  let b = "This is block scope";
}
// console.log(b);
{
  var c = "This is block scope";
}
console.log(c);

{
  let name = "rafi";
  console.log(`My name is ${name}`);

  let age = 21;
  console.log(`My age is ${age}`);
  const country = "Banglades";
  console.log(`My country is ${country}`);
}

{
  let score = 90;
  let studentName = "Foysal";
  let isPassed = true;
  let emptyValue;
  console.log(score);
  console.log(typeof score);
  console.log(studentName);
  console.log(typeof studentName);
  console.log(isPassed);
  console.log(typeof isPassed);
  console.log(emptyValue);
  console.log(typeof emptyValue);
}
{
  console.log(10 + 5);
  console.log(10 - 5);
  console.log(10 * 5);
  console.log(10 / 5);
  console.log(10 % 5);
  console.log(10 ** 5);
}
{
  let x = 10;
  x += 5;
  console.log(x);
}

{
  console.log(5 == 5);
  console.log(5 === "5");
  console.log(5 > 3 && 8 > 2);
  console.log(!false);
  console.log(!true);
}
