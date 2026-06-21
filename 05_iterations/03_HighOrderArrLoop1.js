// we've already covered basic loops, more loops we'll see in this - forof, forin, foreach loops
// ["", "", ""]
// [{}, {}, {}] //obj inside array

// **forof Loop**

// forof loop we can use in array, object, string etc

// forof loop in array
const arr = [1, 2, 3, 4, 5]

for (const num of arr) {
    console.log(num); // element of arr printed in output
}

// forof loop in string
const greetings = "Hello world!"
for (const greet of greetings) { // greet is individual word of greetings
    if (greet == " ") { // to skip printing of space in output
        continue;
    }
    // console.log(`Each char is ${greet}`)
    console.log(greet)
}



//  Maps 
// read in mdn about maps in js 
// map is like obj it also has key value pairs but map has unique values no duplicate values
const map = new Map()
map.set('IN', "India")
map.set('USA', "United States of America")
map.set('Fr', "France")
map.set('IN', "Indian") // map will not print this b'cz map has unique value it will not print duplicate values

console.log(map) // o/p will be in same order as we've entered

// Can we implement forof loop on map? yes, see how
for (const [key, value] of map) { // [key, value] this will destructure array  // if we'll write only Key in place of [key, value] then we'll get o/p in form of arr ['key', 'value']
    console.log(key, ':-', value)
}


// forof loop on objects
const myObject = {
    'game1': 'NFS',
    'game2': 'Spiderman'
} 

// can we implement forof loop in obj same as we did in maps? No, err will come so there is different way to iterate on object, (this forof loop structure is not working here)
// for (const [key, value] of myObject) {
//     console.log(key, ':-', value); // TypeError: myObject is not iterable
// }





// -----------continue in the next file----------------------------------------------------------------------------------------------------------------------------------------------