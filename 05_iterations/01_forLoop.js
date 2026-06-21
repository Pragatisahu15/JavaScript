// for loop

//SYNTAX
// for (let index = 0; index < array.length; index++) {
//     const element = array[index];
// } //block scope 

for (let i = 0; i <= 10; i++) {
    const element = i;
    if (element == 5) {
        console.log("5 is best number")
    }
    console.log(element);
}
// console.log(element); // ReferenceError: element is not defined (we cannot access element variable outside b'cz of its block scope) 

for (let i = 1; i <= 10; i++) {
    console.log(`Outer loop value: ${i}`)
    for (let j = 1; j <= 10; j++) {
        // To visualize how both loops r working 
        // console.log(`Inner loop value ${j} and outer loop ${i}`); // we can access i value inside j b'cz we r inside scope 

        // Printing table
        // console.log(i + '*' + j + '=' + i * j);
        console.log(`${i} * ${j} = ${i * j}`); // table using backticks
    }
}

// for loop on arrays
let myArray = ["flash", "batman", "superman"]
console.log(myArray.length);
for (let index = 0; index < myArray.length; index++) {
    const element = myArray[index];
    console.log(element)
}
// if we write index <= myArray.length then we'll get undefined as output for that iteration coz 3<3 would be undefined. so, in case of array we dont write <=
// if we write index instead of index++ then we'll get flash in output infinitely by ctrl+c we've to stop it then. so, increament condn is imp in for loop




// it is not important that once we started loop then we've run it till end. Ex case: we r getting data from database. lets assume we got data of 1000 books. we dont need to print data of 1000 books in one page. will show 5 book data in one page then 5-10 in next page. there can be condition which can come we'll stop loop on the basis of that condn. for that there 2 important keywords
// break and continue keyword

//printing no. from 1-20 to understand the above keywords
for (let index = 1; index <= 20; index++) {

    // when fav no. 5 is detected then get out of the loop
    if (index == 5) {
        console.log(`Detected 5`);
        break; // when we want to break any control flow then we write break 
    }

    console.log(`Value of i is ${index}`)

}

// Continue Keyword 
for (let index = 1; index <= 20; index++) {

    if (index == 5) {
        console.log(`Detected 5`);
        continue; // continue skips condition for one time  // ignores [like a mistake (ek bar maf kr do)]
    }

    console.log(`Value of i is ${index}`)

}