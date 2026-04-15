//length of a string .length
let textexample = " this is an example of string methods"
console.log(textexample.length)

//toUpperCase and toLowerCase
let capitaltext = textexample.toUpperCase()
let lowertext = textexample.toLowerCase()
console.log(capitaltext)
console.log(lowertext)

//trim, trimStart and trimEnd
let trimtext = " yoo bitches "
let trimexample = trimtext.trim()
let trimstartexample = trimtext.trimStart()
let trimendexample = trimtext.trimEnd()
console.log(trimexample)
console.log(trimstartexample)
console.log(trimendexample)

let signupName = "  Faith"
let signin_name = "Faith"

if ((signupName.trim()) === signin_name){console.log("Welcome back, Faith!")}
else
{ console.log("Invalid login information")}

//indexOf and Includes
let userEmail = "precious@techcrush@gmail.com"
let userIndex = userEmail.indexOf("h") //return datatype: number
let emailIncludesTech = userEmail.includes("tech") // rerturn datatype: boolean
console.log(userIndex)
console.log(emailIncludesTech)

//startsWith and endsWith
let userName = " techcrush Faith 7"
let startsWith = userName.startsWith("crush")// returns boolean
let endsWith = userName.endsWith("6")// returns boolean
console.log(startsWith)
console.log(endsWith)

//slice and substring
let teststring = " my name is Faith!"
let slicedstring = teststring.slice(0, 11)
let substringstring = teststring.substring(9)
let teststring1 = " yes lord!"
let slicedstring1 = teststring.slice(-6)
let substringstring1 = teststring.substring(-12)
console.log(teststring)
console.log(slicedstring)
console.log(substringstring)
console.log(teststring1)
console.log(slicedstring1)
console.log(substringstring1)

//Replace and replaceAll

let replacetext = " Faith is a techiee, Faith loves programming and coding and Faith loves to learn "
let replacetextexample = replacetext.replace("Faith", "she")
let replaceAlltext = replacetext.replaceAll("Faith","she")
console.log(replacetextexample)
console.log(replaceAlltext)

//classwork

const text = "  Hello, WORLD!  "
let trimedText = text.trim()
let stsText = text.startsWith("  Hello")
let endsWorld = text.endsWith("WORLD!")
let lowerCaseText = text.toLowerCase()
let worldPosition = text.indexOf("WORLD")
let replacedText = text.replace("WORLD", "Nigeria")
let replacedAllText = text.replaceAll("L","1")
let from3to8 = text.typeof

console.log(trimedText)
console.log(stsText)
console.log(endsWorld)
console.log(lowerCaseText)
console.log(worldPosition)
console.log(replacedText)
console.log(replacedAllText)
console.log(from3to8)
console.log()

//split
const sentence = " LANGUAGES:  Javascript, Python, Java, C++ "
let splitsentence = sentence.split(" ")
console.log(splitsentence)
let example = " she is a girl, she is happy, she is teaching "
console.log(example.split("she"))