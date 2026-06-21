// forEach loop used in arr 

const coding = ["js", "ruby", "java", "python", "cpp"]

// some loops are added directly in the array property

// coding.forEach(function (val) { // callback func here means give me a func to tell what i have to do (call back func have no name)
//     console.log(val); // val is element of array // this callbck func is working inside arr 
// })

// we can also write above as arrow func(call bck func written as arrow func)
// coding.forEach((item) => {
//     console.log(item)
// })

// we can also write above like this
// function printMe(item){
//      console.log(item);
// }
// coding.forEach(printMe); // give reference (printMe) don't execute there like this printMe() this is wrong

coding.forEach( (item, index, arr)=> { // we've givem item in callbck func parameter. it has many parameters it don't just has item only. (it has more than 1 parameter access index nd arr list also)
    console.log(item, index, arr); // item , index, nd each item nd index has access of entire arr
}) 

// [{}, {}, {}] this common scenario obj inside arr is used in forEach
const myCoding = [
    {
        languageName: "javascript",
        languageFileName: "js"
    },
    {
        languageName: "java",
        languageFileName: "java"
    }, 
    {
        languageName: "python",
        languageFileName: "py"
    }
]

// value that we get from database comes in arr format and every value in it is obj 
// implement foreach loop on it learn iteration 

// now we've access of every value (item, index, etc)
myCoding.forEach((item)=>{
    // console.log(item)
    console.log(item.languageName) // we got access of arr obj using foreach loop easily 
})