let obj = { name: "Ifeoma", age: 25, Profession: "Developer"}
let student = { name:" Ifejika Ifeoma", age: 24, department: "medical Biochemistry", isEnrolled: true}
console.log( student.name)
console.log(student["age"])

let arr = [1, 2, 3, 4, 5];
arr[3] //4

let employee = { personnel: " Tunde Balogun", role: "Backend Developer", salary: 500000, city:"Lagos"};
let newName = employee.personnel
let neweRole = employee["role"]

const {name, role, salary, city} = employee
console.log(personnel)
console.log(role)
console.log(salary)
console.log(city)

let courses = { CSC401:"Data Structures", CSC402:"Algorithns", CSC403:"Operating Systems", CSC404:"Database Systems"}
let {CSC401: CSC400} = coursesconsole.log(CSC400)

let person = { name:"Amina", Opay: true,}
let {opay:palmpay, name:myName} = person
console.log( person)
console.log( palmpay)
console.log( myName)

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

