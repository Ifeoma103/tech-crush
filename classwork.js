// Question 1:using the map method, create a new array where each number is doubled
const numbers = [1, 2, 3, 4, 5]
let doubledNumbers = numbers.map ( number => number * 2)
console.log(doubledNumbers)

//Question 2:return scores greater than or equal to 300
const scores = [250, 300, 350, 200, 400, 180, 160]
let greatNumbers = scores.filter( (number) => {return number => 300})
console.log(greatNumbers)


//Question 3:Get me sum of all items in the array
const sum = [2000, 3000, 400, 100, 600]
let total = sum.reduce(function(acc, currentPrice) { return acc + currentPrice})
console.log(total)


//Question 4: add "green" to the end of the array and remove "red" from the array
const colors = ["red", "blue", "yellow"]
let addGreen = colors.push("green")
let firstColor = colors.shift()
console.log(addGreen)
console.log(firstColor)