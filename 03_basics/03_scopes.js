// let a = 10
// const b = 20
// var c = 30

// console.log(a)
// console.log(b)
// console.log(c)


// {} scope when it comes with any function, if else

// var c = 300

let a = 300 // now this value of a is totally independent of block scope 

if(true){ // whatever we r writing inside if is block scope nd outside if whatever we r writing that is global scope: bahar jo v likhenge wo block scope k ander value available hoti h pr block scope k andr jo v likhenge wo value bahar available nhi hoti 
let a = 10
console.log("INNER: ", a) // 10 but ouside block scope if we try to access value of a then we'll get output: 300
const b = 20
// var c = 30 // we declare c = 30 not used var keyword than also we'll get 30 in output not 300
}

console.log(a) // ReferenceError: a is not defined // nd 300 when let a = 300 written outside of block scope 
// console.log(b) // ReferenceError: b is not defined
//console.log(c) // 30 //if we'll declare var c outside if also then what will happen the ouput 30 will come not 300 that is declared outside of if scope 

// we'll learn more about scope in node , windows in both case golbal scope is diff // imp for interview