/*//ASSIGNMENT 1

//Declare Variables
const customerName = "Faith";
const customerAge = 20;
const bookTitle = "Online Bookstore Order";
const bookPrice = 4500;
let bookQuantity = 15;
let isStudent = false;

//use arithmetic operators
let totalCost = bookPrice * bookQuantity;
let totalPrice = totalCost

//use comparison operators
let isAdult = customerAge >= 18;
let buyingManyBooks = bookQuantity > 3;
let isBookFiveThousand = bookPrice === 5000;

//create object called customerOrder
customerOrder = { customerName:"Faith", bookTitle:"Online Bookstore Order", bookQuantity:15, totalPrice:totalCost }

//print the results
//console.log(customerOrder)
console.log("Customer Name:", customerName)
console.log("Book Title:", bookTitle)
console.log("Total Price:", totalPrice)
console.log(isAdult)
console.log(buyingManyBooks)
console.log(isBookFiveThousand)

// ASSIGNMENT 2

//Substring & slice
const  str = "Nigeria is awesome";
//Extract "Nigeria" using substring()
let substringNigeria = str.substring(0, 8);
console.log(substringNigeria);
//Extract "awesome" using slice()
let awesomeSlice = str.slice(11);
console.log(awesomeSlice);
// Extract "is" using slice()
let getSlice = str.slice(8, 10);
console.log(getSlice);

//split
const firstNames = "John,Jane,Doe";
//split into an array using comma ","
let commaSplitJoin = firstNames.split(",").join(" ");
console.log(commaSplitJoin);

const path = "/user/home/docs";
//split by "/"
const splitPath = path.split("/");
console.log(splitPath);                      
//get home by split()
const splitHome = splitPath[2];                                                            
console.log(splitHome);                                                
//get home by indexOf()                                      
const indexHome = splitPath.indexOf("home")
console.log(indexHome);
                       
const email = "user@example.com";
// get username (user) using split()
let splitUser = email.split("@example.com");
console.log(splitUser);
// check if it .com domain using endsWith()
let emailDomain = email.endsWith(".com");
console.log(emailDomain);
// replace "@" with AT using replace()
let replaceAt = email.replace("@", "AT");
console.log(replaceAt);*/

//ASSIGNMENT 3

const firstNumbers = [2, 4, 6, 8, 10]; //use forEach to print each number multiplied by 2
firstNumbers.forEach(function(number){console.log(number * 2)})

const names = ["Esther", "John", "Ada", "Mike"]; //use forEach to print a message
 names.forEach(function(name){console.log("Hello " + name + "!")})

const secondNumbers = [1, 2, 3, 4, 5]; //use map to create a new array where each number is squarred
let newNumbers = secondNumbers.map( number => number * number)
console.log(newNumbers)

const prices = [100, 200, 300]; //use map to create a new array where each price has 10% discount
let newPrices = prices.map( price => price * 0.1 )
console.log(newPrices)

const thirdNumbers = [5, 12, 8, 20, 3]; //use fiter to get new array that contain only numbers greater than 10
let highNum = thirdNumbers.filter((number) => {return number >= 10})
console.log(highNum)

const ages = [15, 22, 17, 30, 18]; //use fiter to get new array that contain only ages 18 and above
let highAges = ages.filter((age) => {return age >= 18})
console.log(highAges)

const fourthNumber = [10, 15, 20, 25, 30];//use fiter to get new array that are greater than 20
let aboveTwenty = fourthNumber.filter((number) => {return number > 20})//.map((x) => {return x * 2})
let newFourthNumber = aboveTwenty.map(( number => number * 2)) //use map to double the remaining array
console.log(aboveTwenty)
console.log(newFourthNumber)