// Control flow next format is SWITCH 

//Switch syntax
// switch (key){ // we check multiple values for the keys (key is that value for that we'll check everytime)
//     case value:

//         break;

//     default:
//         break
// }

//Example codes for understanding:

// const month = 3

// switch (month) {
//     case 1:
//         console.log("January")
//         break;
//     case 2:
//         console.log("Feb")
//         break;
//     case 3:
//         console.log("March")
//     // break;
//     case 4:
//         console.log("April")
//     //  break;
//     default: // if nothing matched then default will run 
//         console.log("default");
//         break;
// }
// Q for interview: if we don't use break then after matched case it will execute all case after that matched case expect default 


// Fall-through Behavior:
// When a matching case does not contain a break statement,
// execution continues into the next case(s) until a break
// is encountered or the switch statement ends.

// SWITCH STATEMENT - BREAK KEYWORD

// If a break statement is not used after a matched case,
// execution will continue to run all subsequent cases
// until a break statement is found or the switch block ends.

// This behavior is called "fall-through".

// Interview Point:
// break -> exits the switch block immediately.
// no break -> (fall-through behavior) executes matched case + all cases below it.




//if month value is string not number than how we will compare 

const month = "march"

switch (month) {
    case "jan":
        console.log("January")
        break;
    case "feb":
        console.log("February")
        break;
    case "march":
        console.log("March")
        break;
    case "april":
        console.log("april")
        break;
    default:
        console.log("default")
        break;
}