function add(num1, num2){
    const total = num1 + num2;
    return total;
}
const result = add(20, 30)
console.log(result);

// ================================================
function addPrice(price1, price2){
    return price1 + price2;
}
const total = addPrice(50, 60);
console.log(total);


// do math ==================================
function doMath(num1, num2){
    const sum = num1 + num2;
    const difference = num1 - num2;
    const multiplacition = num1 * difference;
    const division = multiplacition / 2;
    return division;
}
console.log(doMath(80,30));

// conditional with even number return
function evenNumber(number){
    if( number % 2 === 0){
        return true;
    }
    else{
        return false;
    }
}
console.log(evenNumber(20))

// conditional with odd number return
function oddNumber(number){
    if( number % 2 === 1){
        return true;
    }
    return false;
}
console.log(oddNumber(20))

