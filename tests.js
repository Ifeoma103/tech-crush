let str = "coding is fun"
//extract the word "coding"
let word = str.slice(0, 6)
console.log(word)

let fun = str.substring(10, 13)
console.log(fun)
console.log(str.slice(7, 9))

// to join an array
const colors = "red,green,yellow,blue";
comma = colors.split(",")
console.log(comma)

let join = comma.join("-")
console.log(join)

console.log( "Ifejika Ifeoma Faith".split(' ').join("-"))

//to search for a particular string after it has been split
//challenge 3
const url = "/api/v1/users"
const slash = url.split("/")
const v1Index = slash[2]
console.log(slash)
console.log(v1Index)

// extract only "faith"
const matricNumber = "TECHCRUSH-FAITH-2026"
const splitMatric = matricNumber.split("-")
console.log(splitMatric[1])

// another example
const date = "2020-01-22"
const splitDate = date.split("-")
console.log(splitDate[5])

const email = "test@school.edu"
let getUserName = email.split("@")
console.log(getUserName)
console.log(getUserName[0])