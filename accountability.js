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