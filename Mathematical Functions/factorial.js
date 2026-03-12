function factorial(num){
    let sum =1;
    for(let i=num; i>0; i--){
        sum = sum *= i;
    }   
    return sum;
}
let fac = 5;
console.log(factorial(fac));