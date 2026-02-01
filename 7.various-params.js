/**
 * for a given string tell me whether it has even number of character or not  
 */
function checkingStringEven(str){
    const letters = str.length;
    if(letters % 2 === 0){
        console.log("yes it is a even number of string")
        return letters;
    }
    else{
        console.log("No it is a odd number of string")
        return letters;
    }
}

// console.log(checkingStringEven("hello"));

// do double number

function doubleORTripple(number, doDouble){
    if(doDouble === true){
        const result = number * 2;
        console.log("the double number is: ", result)
    }
    else{
        const result = number * 3;
        console.log("the tripple number is: ", result)
    }
}

// console.log(doubleORTripple(30, false));
// console.log(doubleORTripple(30, true));

// number of element in array 
function arrayChecking(array){
    const check = array.length;
    return check;
}
console.log(arrayChecking([20, 50, 60, 40, 88, 788, 898]));

// finding age in object checking 
function getAge(person){
    const personAge = person.name;
    return personAge;
}
console.log(getAge({name: "shahalam", age: 21, height: 5.6, weight: "65 kg"}))