// CHALLENGE 1
const numbers = [1,2,4,5,7,9]
const evenNumbers = numbers.filter(num => num % 2 === 0);
// sort even numbers in asceding order
evenNumbers.sort((a,b) => a-b);
console.log(evenNumbers)
// sort even numbers in deceding order
evenNumbers.sort((a,b) => b-a);
console.log(evenNumbers)

// CHALLENGE 2
const objectArry =[{
    name : 'Fred',
    gender: 'Male',
    age: 23
},
{   name: 'Emmanuel',
    gender:'Male',
    age: 20
},
{
    name : 'Valentine',
    gender: 'Female',
    age: 16
}
]
function sortByProperty(arry, property){
    // make a shallow copy of array to avoid mutating the original
    // this ensures the original arrray is not modified by the sorting operation
    return arry.slice().sort((a,b) => {
    if (a[property] < b[property]) return -1;
        if (a[property ]>b[property]) return 1;
        return ;
 });
}
// sort by age
const sortedByAge = sortByProperty(objectArry, 'age');
console.log(sortedByAge);

// CHALLENGE 3
const num =[10,5,15,31,23,67,98,56,87,100];
// create a function to do the sum
function sumArray(numbers){
    return numbers.reduce((total, current) => total + current, 0);
}
const total = sumArray(num);
console.log(total);

// CHALLENGE 4
const vowels =['a', 'e', 'i', 'o', 'u'];
function getRange(array, start, end){
    return array.slice(start,end);
}
const subArray = getRange(vowels, 1, 2);
console.log(subArray);