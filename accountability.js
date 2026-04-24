//Email sanitizer
let email = "  User@example.com  "//remova all extra spaces and make all lowercase
//let extraSpace = email.trim()
//let allLowercase = email.toLowerCase()
//console.log(extraSpace)
//console.log(allLowercase)
console.log(email.trim().toLowerCase())


//hidden index
let sentence = " The quick brown fox jumps over the lazy dog"//find the index of fox
let indexSentence = sentence.indexOf("fox")
console.log(indexSentence)

// secret password mask
let pass = "12345" //turn this into "****12345"
let padstartPass = pass.padStart(9, "*")
console.log(padstartPass)

//sentence slicer
let word = "Backend" //use slice to extract "end"
let slicedWord = word.slice(4)
console.log(slicedWord)

//Word Replacer
let Tweet = " i love java, java is great " // change both instances of java to javascript
let replaceAllTweet = Tweet.replaceAll("java", "javascript")
console.log(replaceAllTweet)

let date = "2024-03-26"
let dateYear = date.slice(0, 4)
let dateMonth = date.slice(5, 7)
let dateDay = date.slice(8, 10)
console.log(dateYear)
console.log(dateMonth)
console.log(dateDay)

let substringexample = "user@example.com"
let extractexample = substringexample.substring(5, 12)
let extractcom = substringexample.substring(13)
console.log(extractexample)
console.log(extractcom)

let file = "filename.txt"
let filename = file.slice(-12, -4)
console.log(filename)

let names = "firstName: john, lastName: Doe, age: 30"
let lastSlice = names.slice(27, 31 )
let lastIndex = names.indexOf("Doe")
console.log(lastSlice)
console.log(lastIndex)

let catDog = "i have a cat and my cat is cute"
let replaceCat = catDog.replace("cat", "dog")
let replaceAllCat = catDog.replaceAll("cat", "dog")
console.log(replaceCat)
console.log(replaceAllCat)

let newDate = " 2026-03-24 "
let splitnewDate = newDate.split("-")
console.log(splitnewDate)

let input = " user input here "
//let trimInput = input.trim()
console.log(input.trim().toUpperCase())

let hellotext = "  hello  "
//let trimhello = hellotext.trimStart()
//let startshello = trimhello.startsWith("hello")
console.log(hellotext.trimStart().startsWith("Hello"))
//console.log(startshello)

//function maskEmail ("faith101@gmail.com")
//console.log(maskEmail)

let messyStrinhg = "  ##Hello, World!!##  "
let clean_word = messyStrinhg.replace( "#", " " ).replaceAll( "#", " " )
console.log(clean_word.trim())

//Exercise 1:create an array of 5 fruits, add a new fruit to the end, remove the first fruit, display new array
let fruitArray = [ "Avocado", "Pear", "Mango", "Pineapple", "Cherry"]
let newFruit = fruitArray.push("Orange")
let removeFirst = fruitArray.shift()
console.log(newFruit)
console.log(removeFirst)

// Exercise 2: Using .map() Given: Create a new array where each number is multiplied by 3.
let numbers = [2, 4, 6, 8];
let newArray = numbers.map(x => {return x * 3})
console.log(newArray)

// Exercise 3: Using .filter() Given: Return only ages that are 18 and above.
let ages = [12, 17, 18, 21, 15, 30];
let Adult = ages.filter(function(x) {return x >= 18})
console.log(Adult)

// Exercise 4: Using .find() Given: Find the first score above 80.
let scores = [45, 67, 89, 90, 55];
let aboveEighty = scores.find((x) => {return x > 80})
console.log(aboveEighty)

// Exercise 5: Using .reduce() Given: Calculate the total sum of prices.
let prices = [100, 200, 300];
let priceSum = prices.reduce(function(acc, curr) {return acc + curr}, 0)
console.log(priceSum)

// Exercise 6: Combining Methods Given: Return names of students who scored above 40.
let students = [
  {name: "John", score: 50},
  {name: "Jane", score: 80},
  {name: "Mark", score: 30}
];
let aboveForty = students.filter((x) => {return x.score > 40}).map((x) => {return x.name > 40})
console.log(aboveForty)

// Exercise 7: Object Basics
// Create an object: Add a new property occupation, Update the age, Delete the city property.
let person = { name: "Faith", age: 25, city: "Onitsha" };
let newPerson = { ...person, occupation: "Freelancer"}
let {city, ...rest} = {name:"Faith", age: 30, city:"Onitsha" }

// Exercise 8: Object Methods (Object.keys) Return all keys of the object.
console.log(Object.keys(person))

// Exercise 9: Object Methods (Object.values) Return all values of the object.
console.log(Object.values(person))

// Exercise 10: Object Methods (Object.entries) Loop through the object and print: key: value
console.log(Object.entries(person))

// Exercise 11: Object Destructuring Given: Extract brand and model using destructuring.
let car = { brand: "Toyota", model: "Camry", year: 2020 };
let { brand, model } = car
console.log(brand)
console.log(model)

// Exercise 12: Basic try-catch
// Write a function that: Tries to divide two numbers, Throws an error if the denominator is 0 and Catches and displays the error message.
// let divide = (a, b) => {}
function divide(a, b){
  if ( b === 0) {
    throw new Error ("Denominator cannot be zero")
  }
  return a / b
}
try {
 divide (15, 3);
}
catch (error) {
  console.error(error.message)
}
// Exercise 13: Using finally, Add a finally block that prints:, Operation completed
finally {
  console.log("Operation completed.")
};

// Exercise 14: Custom Error
// Write a function that: Accepts age, Throws an error if age is below 18: "Access denied"
function checkAge(age) {
  if (age < 18) {
    throw new Error ("Access denied")
  }
  else
    {
      console.log("Access granted")
    }
}
try
{
  checkAge(25)
}
catch (error)
{
console.error(error.message)
}

// Exercise 15: Handling JSON Errors Given: Parse the JSON, Catch any parsing errors.
let data = '{"name": "John", age: 30}';
try {
  let user = JSON.parse(data)
  console.log(user)
} catch (error)
{
  console.error( "Error parsing JSON: " + error.message)
}

//Exercise 16: Multiple Error Types, Write a program that: Checks if input is a number, Throws: "Not a number" if invalid, "Too large" if number > 100, Handle all errors properly.
function validateInput(input) {
  try {
    if (isNaN(input)) {
      throw new Error ("Not a number")
    } else if (input > 100) {
      throw new Error ("Too large")
    }
    console.log (input + "is a valid number.")
  } catch (error)
  { console.log(error.message)}
}
validateInput("abc")
validateInput(150)
validateInput(50)

// CHALLENGE (ADVANCED)
// Exercise 17: Real-Life Scenario, Create a mini system: Array of users (objects), Each user has name and balance
let users = [
  {name: "Chika", balance: 1400},
  {name: "Franca", balance: 2700},
  {name: "Tuminu", balance: 4200}
]
// Tasks: Use .map() to display user names, Use .filter() to find users with balance > 1000

let userNames = users.map(x => x.name)
console.log("Names of users are: " + userNames)

let highBalanceUsers = users.filter( x => x.balance > 1000)
console.log(highBalanceUsers)

// Use try-catch to handle withdrawal: Throw error if insufficient balance, Use finally to log:

function withdraw(user, amount) {
  try {
    if ( amount > x.balance) { throw new Error ("Insufficient balance")}
  } catch (error) { console.error (error.message)}
  finally { console.log ("Transaction complete")}
}