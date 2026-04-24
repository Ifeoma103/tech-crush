

//console.log(add)
//reference error
// console.log(add)
//let age = 25
//console.log(age.length())

//try{} catch(error){}
try {
// code that might fail goes in here//
let result = 10/0;
console.log(result);
undefinedFunction(); // This will cause an error!!!
console.log("This line will not run.")}
catch (error)
{
    //This runs only if something goes wrong
    console.log("An error occured: " + error.name, error.message);
}
console.log("The program continues here.");

try { let age = 23; console.log(age.length())} catch(error) {console.log("An error occured:" + error.message)}

function loadUserData(userId)
{
    console.log("starting to load data...");
    try{ if(!userId.startsWith("BAD")) { throw new Error("usder ID must start with BAD")}
console.log("Data loaded for user:" + userId)}
catch(error) {console.log("Failed:" + error.message)}
finally {console.log("Loading complete. Closing connection.")};//ALWAYS RUNS
}