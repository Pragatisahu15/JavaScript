// Reduce method  
// reduce() method executes a user-supplied reducer // it has 2 value acc nd currval in its call bck arrow func

// mdn doc example // read reduce js mdn
const array1 = [1, 2, 3, 4]
const initialValue = 0;
const sumWithInitial = array1.reduce(
    (accumulator, currentValue) => accumulator + currentValue, 
    initialValue
)
console.log(sumWithInitial); // ouput: 10
// accumulator is empty variable and currentValue is current array value. 
// In 1st iteration accumulator will get initial value i.e 0 nd 0+1=1
// (only 1st tym accumulator ask initial value from next tym result of sum of accumulator & currenValue goes in the accumulator ), 
// then from 2nd iteration 1+2, 3rd iteration 3+3, 4th iteration 6+4 // final output: 10 

const myNums = [1, 2, 3]

// const myTotal = myNums.reduce(function (acc, currval){
//     console.log(`acc: ${acc} and currval: ${currval}`);
//     return acc + currval
// }, 0); // acc(accumulator) don't know from where to start that's we give initial value here



// We'll write the same thing using arrow func
// const myTotal = myNums.reduce((acc, currval)=>(acc+currval), 0) // output: 6
const myTotal = myNums.reduce((acc, currval)=>acc+currval, 0)  // output: 6
console.log(myTotal);


// Example for understanding
const shoppingCart = [
    {
        itemName: "js course",
        price: 2999
    },
    {
        itemName: "py course",
        price: 999
    },
    {
        itemName: "mobile dev course",
        price: 5999
    },
    {
        itemName: "data science course",
        price: 12999
    },
    {
        itemName: "be10x",
        price: 19
    }
]

// add all prices of shopping cart 
const priceToPay = shoppingCart.reduce((acc, item)=> acc + item.price, 0) // item is denoting every object in array // In shopping cart by default initial value is 0 in real lyf always

console.log(priceToPay);