// Control flow 


// if (if statement)

// if (condition) {

// }
//if condition is true then code inside {} will get executed else not 

// if (true) { 

// }
// if (false) {
// will not enter im this condition bcz it's false 
// }

// how true will get evaluated. we usually dont write true directly but we check conditions like 2==2 (comparisons) 
// ex: now we can evaluate isUserLoggedIn
// const isUserLoggedIn = true 
// if (isUserLoggedIn){
// }

// Operators for comparisons: <, >, <=, >=, ==, !=, ===, !== 
// <(less than), >(greater than), <= (2<=2),  >=, !=, == (to check both operand is equal or not (= [single =] is used for operator assignment)), === (it checks equality + type of data)

//Ex of !=
// if (3 != 2) { //true

// }

//Ex of ===
// if (2 == "2") { // executed even also both operand data typ is diff that's y we use strict equals ===, it does type checking also
//     console.log("executed");
// } // o/p: executed 

// if (2 === "2") {
//     console.log("executed")
// }


// const temperature = 41
// if (temperature < 50) {
//     console.log("less than 50")
// }
// //console.log("temperature is greater than 50") // this will always get executed as it has nothing to do with if statement
// else {
//     console.log("temperature is greater than 50")
// } // conditional code if will execute or else will execute 


// console.log("Execute"); // always get execute 

// understand scope in Js
// const score = 200

// if (score > 100) {
//     const power = "fly" // let power = "fly"
//     console.log(`User power: ${power}`);
// }
// console.log(`User power: ${power}`); // ReferenceError: power is not defined // got this err b'cz of scope: block scope 

// When we use 'var' instead of 'const': scope of var is global so we can access variable outside of scope also 
// const score = 200

// if (score > 100) {
//     var power = "fly"
//     console.log(`User power: ${power}`);
// }
// console.log(`User power: ${power}`); // User power: fly



//Short hand notation for if else : this is called 'Implicit Scope' (maan liya h ki scope hai bs dikh nhi raha writen pr hai)

const balance = 1000
// if (balance > 500) console.log("test");

// we can't write multiple lines if we want to write then we can write using comma , : but not recommendated to write like this so always avoid just for knwledge 
// if (balance > 500) console.log("test"), console.log("test2"); //not recommended bad practice



// NESTED ELSE IF : used to check multiple conditions 
// if (balance < 500) {
//     console.log("less than");
// } else if (balance < 750) {
//     console.log("less than 750")
// } else if (balance < 900) {
//     console.log("less than 900")
// } else {
//     console.log("less than 1200")
// }

// Real lyf use of nested if else: assume you've created account in shopping website nd loged in 
const UserLoggedIn = true //if u r loged in then u can do shopping 
const debitCard = true //if u've debit card then u can do shopping 
const loggedInFromGoogle = false
const loggedInFromEmail = true
if (UserLoggedIn && debitCard) { //if user hv both then allowed : && and checks both should be true
    console.log("Allow to buy course")
}

if (loggedInFromGoogle || loggedInFromEmail) { //if any one of it is true then user is allowed to log in 
    console.log("User logged in")
}