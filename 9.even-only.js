/**
 * create a function that will return only the even numbers
 * return the sum of even numbers
 */
function evenNumber(numbers){
    let numbs = [];
    for(const num of numbers){
        if(num % 2 === 0){
            numbs.push(num);
        }
    }
    return numbs;
}
const numbers = [2, 3, 8, 10, 19, 26, 14, 31];
const result = evenNumber(numbers);
console.log(result);

// program 2
function sumOfEvenNumber(numbers){
    let sum = 0;
    for(const num of numbers){
       if(num % 2 === 0){
            sum = sum + num;
       }
    }
    return sum;
}
const totalOfEvenNumber = sumOfEvenNumber(numbers)
console.log(totalOfEvenNumber)