function fib(num){
    num = 10;
    let a = 0;
    let b = 1;
    let c = 0;
    for(let i=0; i<num; i++){
        c = a + b;
        a = b;
        b = c;
        console.log(b);
    }
}

fib();

// let a=0;
// let b=1;
// let c=0;
// for(let i=0; i<5; i++){
//     c = a + b;
//     a = b;
//     b = c;
//     console.log(b);
// }
