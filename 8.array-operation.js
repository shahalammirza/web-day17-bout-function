function sumOfArrayElements(numbers){
    let sum = 0;
    for(const num of numbers){
        sum = num + sum;
    }
    return sum;
}
const numbers = [10, 30, 20, 40, 50]
const numbs = sumOfArrayElements(numbers);
console.log(numbs)