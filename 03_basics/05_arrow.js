// This and arrow function 

// arrow function came in 2015 in JS ES6 feature
// this keyword refers current context

// Case1: Inside object (Most Imp)
const user = {
    username: "Pragati",
    price: 999,

    welcomeMessage: function() {
        console.log(`${this.username}, welcome to website`);
        console.log(this)
    }
}
// user.welcomeMessage()



//Case2: Change Value 
    // user.username = "sam"
    // user.welcomeMessage()


//Case3: Global 

// console.log(this) // {} // in node environment this refering to empty object 

// in browser console, if we console.log(this) then we get window
// y? we get window obj in browser nd {} empty object in terminal. y? bcz initially there used to be only one way to execute js i.e inside browser, engine that execute js that used to be in browser only now we hv standalone engine node, deno



//Case4:Normal Function

// function chai(){
//     console.log(this)
// }
// chai() 
// in ouput we get many thing so there is something in this nd we can access that 


// case: Global
//    console.log(this)

// function chai(){
//     let username = "Pragati"
//     console.log(this.username) // undefined
// }
// chai() 
// ouput: undefined
//this keyword context is only working in object & we r unable to use this inside a function 


// const chai = function () {
//     let username = "Pragati"
//     console.log(this.username) //undefined
// }
// chai()


// how we declare function specially using arrow function 
const chai = () => {
    let username = "Pragati"
    console.log(this.username); // undefined
    console.log(this);  // {}
}
chai()

// () => {} is basic syntax of arrow function
// we can hold arrow function in avariable as well 


//explicit return: return keyword is must 
// basic arrow function 
// const addTwo = (num1, num2) => {
//     return num1 + num2 
// }

// implicit return : no need of return keyword 
//basic arrow function can be written in one more way : no need to use {} & return keyword(coz of only one line statement)
// const addTwo = (num1, num2) => num1 + num2
const addTwo = (num1, num2) => (num1 + num2) //if u use {} then writing return keyword is must , if () is used then no need of return keyword 

// console.log(addTwo(3, 4)) // output: 7

// if want return object not num1 nd num2: to return object u must have to wrap it in paranthises 
// const addTwwo = (num1, num2) => {username: "Yash"} // undefined
const addTwwo = (num1, num2) => ({username: "Yash"})
// console.log(addTwwo(1,2)) // { username: 'Yash' }



// arrow funcs also used in loops etc 
// const myArray = [2, 5, 3, 7, 8]
// myArray.forEach(()=> {}) / myArray.forEach(()=> ())

