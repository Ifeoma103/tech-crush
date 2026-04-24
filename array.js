let item1 = "milk"
let item2 = "milo"
let item3 = "rice"
let items = ["milk", "milo", "rice", 1, 2, 4, true]
console.log(items[0])
console.log(items.length)

//forEach methods
let fruits = ["apple", "banana", "orange", "grape", "mango"]
let names = ["esther", "john", "doe", "jane", "smith"]
names.forEach(function(name){console.log("TECH_CRUSH_2026_COHORT_6" + name)})
fruits.forEach(function(fruit){console.log("i eat" + fruit)})

//map methods
let scores = [90, 80, 70, 60, 50]
//let newScores = scores.map(score => score + 5 or return score + 5) //arrow function
let newScores = scores.map(x => { console.log("as a good teacher, i want to add 5 marks to all my students"); return x + 5 })
console.log(newScores)

let students  = ["esther", "john", "doe", "jane", "smith"]
let nameTag = students.map(function(tag){return "TECH_CRUSH_2026_COHORT_6" + tag})
console.log(nameTag)

//filter methods
let jambscores = [200, 250, 300, 150, 180, 280, 290, 100]
let passed = jambscores.filter((score) => {return score >= 200})
console.log(passed)

let ages = [18, 25, 30, 15, 20, 35, 40, 10]
let adults = ages.filter(function(age){return age >= 18})
console.log(adults)

//Find
const studentsNames = ["john", "john", "Ada", "doe", "jane", "smith", "Bola"]
const found = studentsNames.find((name) => {return name === "john"})
console.log(found)

//Reduce
let cartPrices = [1500, 800, 2200, 450, 1000];
let total = cartPrices.reduce(function (accumulator, currentPrice)  {return accumulator + currentPrice}, 10000); //accumulator, currentPrice, initialValue
console.log(total);

//Reduce(Arrow Function)
let grandTotal = cartPrices.reduce( (acc, price) => { return acc + price;}, 0);
console.log(grandTotal);

//Push, Pop, Shift and Unshift
let colors = ['red', "blue", "green"];
let lastRemove = colors.pop()
let firstRemove = colors.shift()
let newLength = colors.unshift("purple");
let one = colors.push("yellow");
console.log(lastRemove);
console.log(firstRemove);
console.log(newLength);
console.log(newLength);