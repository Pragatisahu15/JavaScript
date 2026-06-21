// Immediately Invoked Function Expressions IIFE

// in interview dont say only function that execute immediately. instead, also say many times there used to be problem with global scope polution to remove polution we use iife (say this for selection in interview)

// why need this. why wanted to executed func immediately: many times we write a file in which only db connections are there & we want the moment our application get started then db connection should start in that file this is one example there r more

(function chai() {
    // named iife (bcz it has name)
    console.log(`DB CONNECTED`)
})(); // ; to end ivoked func execution imp (if we dont use then func written after this func will not be able to execute)

// 1st () refers to where we write function defination & () for execution call (like we used to write execution call chai() so now we wraped whole function in () nd after that execution call () 


// the above function in arrow function way
( () => {
    console.log(`DB CONNECTED TWO`)
}) ();
// output TypeError: (intermediate value)(...) is not a function

// if we want to pass nd print name 
((name)=>{
    console.log(`DB CONNECTED TWO ${name}`)
}) ('Pragati')
