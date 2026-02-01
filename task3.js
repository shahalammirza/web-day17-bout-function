// Write a function called make_avg() which will take an array of integers and the size of that array and return the average of those values.
function make_avg(numbers){
    let resultAvg;
    const len = numbers.length;
    console.log("the array length is: ", len);
    let sum = 0;
    for(const num of numbers){
        sum = sum + num;
        resultAvg = sum / len;
    } 
    return ("the average of the array element is: ", resultAvg);
}
const numbers = [20, 12, 13, 15, 16, 20];
const finalResult = make_avg(numbers);
console.log(finalResult)