//function functionName(parameters){code to be executed}

//without parameters
function greet(){console.log("welcome back,Faith")}
greet()

//with parameters
function farewell(name){console.log("see you again" + name); return name}
console.log(farewell("Faith"))

//let x = 5
//let y = 10
// console.log(x + y)

function add()
{let a = 5; let b = 10; console.log(a); console.log(b); return a + b}
console.log(add())

function addition(a, b){ return a + b}
console.log(addition(2, 3))
console.log(addition(7, 15))

function isAdult(age){return age >= 18 }
console.log (isAdult(20))
console.log(isAdult(16))
console.log(isAdult(18))