
// const coding = ["js", "ruby", "java", "python", "cpp"]

// // what'll happen if we store it in a variable, yes we can store it 
// // what value forEach loop return or (forEach return or not)
// // ForEach donot return any value 
// const values = coding.forEach((item) => { 
//     // console.log(item);
//     return item; // even after we return manually writing code foreach loop donot running anything
// })
// console.log(values); // output: undefined 
// if want to do anythink like if arr has java then return, foreach is not in use coz it returns nothing. we'll learn filter, filter return value





// numbers ex for better understanding

const myNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// num is the each value of arr // inside filter we write call back func in which every value accessed each then we write condition , returned value will be according to the condition, filter returns value (it is not like foreach)
// const newNums = myNums.filter((num)=> num > 4) 

// const newNums = myNums.filter((num)=> {num > 4}) // [] // this returns empty arr bcz we've started scope nd we haven't writen return keyword 

// const newNums = myNums.filter((num)=> {
//     return num > 4
// })

// console.log(newNums); // [ 5, 6, 7, 8, 9, 10 ]





// lets do above ex but using foreach instead of filter 
// const newNums = []
// myNums.forEach((num) => { // arrow func(call bck func)
//     if(num>4){
//         newNums.push(num)
//     }
// })
// console.log(newNums);

// Both foreach nd filter is working correct but in foreach we've to write more code like logic nd all. although both r correct



// we'll get data from db like this, user is implementing some filter on webpage to show some data. exercise is whatever user is saying print that 
const books = [
    { title: 'Book One', genre: 'Fiction', publish: 1981, edition: 2004 },
    { title: 'Book Two', genre: 'Non-Fiction', publish: 1992, edition: 2008 },
    { title: 'Book Three', genre: 'History', publish: 1999, edition: 2007 },
    { title: 'Book Four', genre: 'Non-Fiction', publish: 1989, edition: 2010 },
    { title: 'Book Five', genre: 'Science', publish: 2009, edition: 2014 },
    { title: 'Book Six', genre: 'Fiction', publish: 1987, edition: 2010 },
    { title: 'Book Seven', genre: 'History', publish: 1986, edition: 1996 },
    { title: 'Book Eight', genre: 'Science', publish: 2011, edition: 2016 },
    { title: 'Book Nine', genre: 'Non-Fiction', publish: 1981, edition: 1989 },
]

// we want book details whose genre is History 
let userBooks = books.filter((bk)=>bk.genre === "History") // bk is each individual book

// give me all those books which were published after 2000
userBooks = books.filter ((bk)=> {
    return bk.publish >= 2000
})

// give me all those books which were published after 2000 and genre is History 
// userBooks = books.filter ((bk)=> {
//     return bk.publish >= 1995 && bk.genre === "History"
// })
console.log (userBooks)