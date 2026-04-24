let obj = { name: "Ifeoma", age: 25, Profession: "Developer"}
let student = { name:" Ifejika Ifeoma", age: 24, department: "medical Biochemistry", isEnrolled: true}
console.log( student.name)
console.log(student["age"])

let arr = [1, 2, 3, 4, 5];
arr[3] //4

let employee = { personnel: " Tunde Balogun", role: "Backend Developer", salary: 500000, city:"Lagos"};
//WITHOUT DESTRUCTURING(LONG WAY)
let newPersonnel = employee.personnel
let newRole = employee["role"]

//Destructuring is breaking into smaller bits or assigning to variables
//WITH DESTRUCTURING(SHORT AND CLEAN!)
const {personnel,role, salary, city } = employee //Then console log it
console.log(personnel)
console.log(role)
console.log(salary)
console.log(city)

//Renaming while destructuring
let courses = { CSC401:"Data Structures", CSC402:"Algorithns", CSC403:"Operating Systems", CSC404:"Database Systems"}
let {CSC401: CSC400} = courses
console.log(CSC400)

let person = { name:"Amina", Opay: true,}
console.log( person)
let {Opay:palmpay, name:myName} = person
console.log( palmpay)
console.log( myName)

/*git config --global user.name "Ifeoma103"
"git config --global user.email "faithful.faith103@gmail.com*/

let profile = {name:"Ada", age:33};

//Copy and add new properties
let updatedProfile = {...profile, city:"Abuja"};
console.log(updatedProfile);
const {nombre, ...rest} = {nombre: "Emeka", age:25, city: "Portharcourt"};
console.log(nombre); //Emeka

const user = {name:"Amaka", password:"12345", isFemale:true, city:"Delta", age:29};
console.log(Object.keys(user))
console.log(Object.values(user))
console.log(Object.entries(user))

//For in
for (let key in user)
{console.log("these are the keys:" + key), console.log("these are the values:" + user[key])}

