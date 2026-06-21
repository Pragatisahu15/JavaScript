// scope level and mini hoisting in javascript

//nested scope 

function one(){
    const username = "hitesh"

    function two(){ //there can be func inside func / func inside if else / func inside loops
        const website = "youtube"
        console.log(username); //y? username bcz we want check can we access username that is in func one can we access that variable in func two
    }
    //console.log(website); //ReferenceError: website is not defined //can we access variable of function two in func one 
    two() //above console like gives error so, this line never executed 
} 
// one() // 1st one will execute then two will execute. if we will not call nd execute two then we'll not get hitesh printed on terminal


//chote bade se ice cream mang skte hai just like that here one is bigger nd two is smaller function. so, two can access ones variable coz for two ones variable is global 
// whenever we declare nd call func like this, for those diff call stack bnta hai alg scope bnta hai 
//In nested func, child func able to access parent variable 


//same happens in if else as well understand with this example
if(true) {
   const username="Pragati"
   if(username === "Pragati"){
       const website = "youtube"
       // console.log(username + website) // Pragatiyoutube // got this o/p after commenting out both console down 
   }
   // console.log(website) // ReferenceError: website is not defined
}
// console.log(username) // ReferenceError: username is not defined (cz scope of username is not here)


// +++++++++++++ interesting example ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

console.log(addone(5)) // if we call before func declaration than what will happen 
function addone(num){
    return num + 1
}
// addone(5)

//exact same u'll see happening in diff way 

// console.log(addTwo(5)) // ReferenceError: Cannot access 'addTwo' before initialization // err depends on how we declare function  // here we hold declare func in a variable // later, we'll learn one concept called hoisting how these func declared, where they r kept, execution context? how js treats variables, how we make final tree where all variables/func r kept 
const addTwo = function(num){
   return num + 2
}
// addTwo(5)

//both r func but 2nd one sometime called as expression as well
// in js variables are very powerful it can hold anything like json value, func etc 
