const myNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

// map returns value automatically by default // map is also a call bck func // num is idividual ele of myNum array
// const newNums = myNumbers.map((num) => num + 10)

// chainning : In chainning result gets passed on to the 2ns chainning 
const newNums = myNumbers
                .map((num) => num * 10 )
                .map((num)=> num+1 )
                .filter((num)=> num>=40)


console.log(newNums)