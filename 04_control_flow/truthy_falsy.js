//truthy falsy values in js 

//how truthy falsy value concept works 

// const userEmail = "p@pragati.ai"
// const userEmail = ""
// const userEmail = []

// if (userEmail) {
//     console.log("Got user email");
// } else {
//     console.log("Don't have user email")
// }
// output : Got user email (b'cz in js if string exist then it is true, no comparison needed string itself is true)
// empty string output will be - Don't have user email (empty string "" is considered as false in javascript)

// if userEmail = [], [] empty array is considered as true in JS 

//list of truthy and falsy values

// falsy values: false, 0, -0, BigInt 0n, "", null, undefined, NaN

// truthy values: which is not falsy is truthy: 
// truthy values that can surprise us: 
// "0", 'false'/"false",  " ", [] (empty array), {} (empty object), function(){} (func declared like this truthy value, this is empty function no parameter no execution code)


// How to check array: we can't check directly there is way to check array
const userEmail = []

if (userEmail.length === 0) {
    console.log("Array is empty");
} else {
    console.log("Don't have user email")
}

// How to check empty object
const emptyObj = {}

if (Object.keys(emptyObj).length === 0) { // Object.keys(emptyObj) will return array
    console.log("Object is empty");
}

// for knowledge
// false == 0 -> true
// false == '' -> true
// 0 == '' -> true 









// Nullish coalescing Operator (??): null, undefined (nullish coalescing operator is made only these 2 keywords null & undefined)
// if null value is entered, then this operator checks its safety 
// this is basically a fallback if errors comes then how should we handle them or if we want to assign a value in place of error then how should the value be assigned
let val1;
// val1 = 5 ?? 10 // output: 5
// val1 = null ?? 10 // output: 10 // Instead of 10 we use complex function in real scenario(That func is being used by some database, the value is being entered from there)
// val1 = undefined ?? 15 // output: 15
// val1 = null ?? 10 ?? 20 // output: 10 // when u use  Nullish coalescing Operator, then whatever 1st value it gets the same gets assigned to it 

console.log(val1);
// What is the sense of using this operator (??)
//what happens many time is that when you query from the database or especially use firebase etc then you don't get response directly you get usually 2 values. so, there r chances that you may get a null response or it is possible that response may not come or undefined come then in this case entire code structure may get disturbed 
// for those cases it has been specially made that u've to check the value, if it is null then assign null inside it so that case ajusted acoordingly, if undefined then  fine or if any value is available assign the value 


//Nullish coalescing Operator (??) and the ternary operator, both are different (ternary operator design, pattern, goal everything is different)

//Ternanry Operator: is short syntax of if else 

//condition ? true statement : false statement 

const iceTeaPrice = 100
iceTeaPrice <= 80 ? console.log("less than 80") : console.log("more than 80")