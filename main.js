// student={
//     name:"ali",
//     age:20,
//     major:"IT",
//     grade:"A",
// }
// // console.log(student);

// // car={
// //     barand:"TOYOTA",
// //     model:"COROLLA",
// //     color:"blue"
// //     year:2023
   
// // }
// // console.log(car.barand)
// // console.log(car.color)

// // student={
// //     name:"Ahmad",
// //     age:"22",
// //     major:"information technology",
// //    greet: function()=>{
// //     console.log("hello,my name is" + this.name)

// //    }}



//  let emloyee={
//     name:"fatima",
//     position:"developer",
//     department:"IT",
//     salary:900,
// }
// for(let key in employeee)
// console.log(key+":"+employee[key])
// let student = {
//     name: "Ali",
//     age: 20,
//     major: "Computer Science",
//     grade: "B"
// }
// student.age = 21
// student.grade = "A"
// console.log(student)

//     let book = {
//     title: "The Great Gatsby",
//     author: "F. Scott Fitzgerald",
//     pages: 180,
//     genre: "Fiction"
// };

// console.log(book["title"])
// console.log(book["author"])

// let customer = {
//     name: "Hodan",
//     phone: "0612345678",
//     city: "Mogadishu"
// }
// customer["city"] = "Hargeisa"
// console.log(customer)

// let student = {
//     name: "Amina",
//     major: "Computer Science"
// }
// student.nationality = "Somali";
// student["phoneNumber"] = "0615555555"
// console.log(student)

// let bankAccount = {
//     holderName: "Mohamed",
//     balance: 2500,
//     showBalance: function() {
//         console.log(this.holderName)
//         console.log(this.balance)
//     }
// }
// bankAccount.showBalance()

// let p = {
//     name: "Laptop",
//     price: 750,
//     quantity: 10,
//     calculateTotal: function() {
//         return this.price * this.quantity
//     }
// }
// console.log(product.calculateTotal())

// let student = {
//     name: "Hassan",
//     age: 21,
//     major: "Computer Science",
//     grade: "A"
// }
// console.log(Object.keys(student))

// let student = {
//     name: "Maryan",
//     age: 20,
//     major: "Data Science",
//     grade: "B"
// }
// console.log(Object.values(student))

// let products = {
//     name: "Phone",
//     price: 350,
//     category: "Electronics",
//     stock: 20
// }
// console.log(Object.entries(product))


// let student = {
//     name: "Ahmed",
//     age: 21,
//     major: "Computer Science",
//     courses: ["JavaScript", "multimedia", "HTML"]
// }
// console.log(student.name)
// console.log(student.courses)
 

// let employee = {
//     name: "Hodan",
//     position: "Data Analyst",
//     skills: ["Python", "SQL", "Excel", "Power BI"]
// }
// console.log(employee.name)
// console.log(employee.skills)

// let restaurant = {
//     name: "Hodan Restaurant",
//     location: "Mogadishu",
//     menu: ["Rice", "Pasta", "Chicken", "Fish"]
// }
// console.log(restaurant.name)
// console.log(restaurant.menu[0])
// console.log(restaurant.menu[3])

// let student = {
//     name: "Amina",
//     courses: ["Statistics", "Python", "Machine Learning", "Database"]
// }
// student.courses.push("NLP"),
// student.courses[3] = "SQL",
// console.log(student)

// let student = {
//     name: "Abdullahi",

//     address: {
//         city: "Mogadishu",
//         district: "Hodan",
//         street: "Makaar"
//     }
// }
// console.log(student.name)
// console.log(student.address.city)


// let customer = {
//     name: "Khadra",
//     account: {
//         accountNumber: "ACC5001",
//         accountType: "Savings",
//         balance: 3200
//     }
// }
// console.log(customer.name)
// console.log(customer.account.balance)


// let employees = {
//     name: "Hassan",
//     position: "IT Manager",
//     contact: {
//         phone: "0611122334",
//         email: "hassan@company.com"
//     }
// }
// employee.contact.phone = "0619999999"
// console.log(employee.contact)

// let student = {
//     name: "Mohamed",
//     studentId: "S001",
//     courses: ["JavaScript", "Database", "Networking"],
//     address: {
//         city: "Mogadishu",
//         district: "Wadajir"
//     }
// }
// console.log(student.name)
// console.log(student.courses[1])
// console.log(student.address.city)

// let product = {
//     name: "Laptop",
//     price: 900,
//     features: ["8GB RAM", "256GB SSD", "Core i5"],
//     supplier: {
//         name: "SomTech",
//         country: "Somalia"
//     }
// }
// console.log(product.name)
// console.log(product.features)
// console.log(product.supplier.name)


// function Student(name, age, major) {
//     this.name = name;
//     this.age = age;
//     this.major = major;
// }

// let student1 = new Student("Ali", 20, "Computer Science")
// let student2 = new Student("Amina", 22, "Data Science")
// console.log(student1)
// console.log(student2)


// class Car {
//     constructor(brand, year) {
//         this.brand = brand,
//         this.year = year,
//     }
//     showInfo() {
//         console.log(this.brand, this.year);
//     }
// }
// let car1 = new Car("Toyota", 2022)
// let car2 = new Car("BMW", 2024)
// car1.showInfo()
// car2.showInfo()

let jsonData = '{"name":"Ahmed","age":21,"major":"Computer Science","courses":["JavaScript","Python","SQL"]}'
let student = JSON.parse(jsonData)
console.log(student.name)
console.log(student.courses)
student.university = "Jamhuriya University"
let newJSON = JSON.stringify(student)
console.log(newJSON)