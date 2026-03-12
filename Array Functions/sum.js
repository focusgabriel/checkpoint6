function sumArr(arr){
    let sum = 0;
    for(let i=0; i<arr.length; i++){
        sum += arr[i];
    }
    console.log(`The sum of the arrar is ${sum}`);
}

let x = [1,2,3,4,5];
sumArr(x);