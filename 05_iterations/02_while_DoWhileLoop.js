// While Loop

// Syntax
// while (condition) {

// }

// in any loop there r 3 steps: value initialization, condition check, value increment (structure differ concept is same)

let index = 0
while (index <= 10) {
    console.log(`Value of index is ${index}`);
    index = index + 2;
}

// while loop in array
let myArray = ['flash', 'batman', 'superman']

let arr = 0
while (arr < myArray.length) {
    console.log(`Value is ${myArray[arr]}`); // printing index of array
    arr = arr + 1;
}

// DO WHILE Loop // work 1st - condn check is in last 

let score = 1
// let score = 11 // 11 is not <= 10 (not satisfying condition) then also it got printed in output bcz condn is checked in last in do while loop

do {
    console.log(`Score is ${score}`);
    score++;
} while (score <= 10)

