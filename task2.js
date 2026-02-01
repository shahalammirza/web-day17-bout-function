// Take a number if the number is odd multiply it by 2 and return the result. If the number is even divide it by two and return the result.
function oddEvenChecking(number){
    if(number % 2 === 1){
       const oddResult = number * 2;
       return oddResult;
    }
    else if(number % 2 === 0){
        const evenResult = number / 2;
        return evenResult;
    }
    else{
        console.log("this is not a integer number");
    }
}
const finalResult = oddEvenChecking(35);
console.log(finalResult);