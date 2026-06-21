const myObject = {
    js: 'javascript', 
    cpp: 'c++',
    rb: 'ruby',
    swift: 'swift by apple'
}

//forin loop

// how to implement loop on object, forof was not working:- soln is forin loop
for (const key in myObject) {
    // console.log(key); // observe key (what will come in output)
    // console.log(myObject[key]); // object give me value of key (obj got printed with help of key)
    // console.log(`${key} shortcut is for ${myObject[key]}`)
}

// can we implement forin loop on arrays?
// trying to print array using forin loop

const programming = ["js", "rb", "py", "java", "cpp"]

for (const key in programming) {
    // console.log(key); // key(index) got printed in output not value (but in forof loop we were getting directly value)
    console.log(programming[key]); // we'll get values(elements) of array in this way
}

// Can we implement forin loop on map? No, b'cz map is not iteratable. so we can not write in a loop like this but there r ways will see later
// const map = new Map()
// map.set('IN', "India")
// map.set('USA', "United States of America")
// map.set('Fr', "France")
// map.set('IN', "India") 

// for (const key in map) {
//     console.log(key) // nothing coming in output
// }

// remember: loop on obj: use forin loop, loop on array: use forof loop