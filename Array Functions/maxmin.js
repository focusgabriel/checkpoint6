function minArray(arr){
    let x = arr[0];
    let y = arr[0];
    for(let i=1; i<arr.length; i++){
    if(arr[i] < x){
        x = arr[i];
    }
    if(arr[i] > y){
        y = arr[i];
    }
    
    }
    return [x,y]
}

let example = [2,1,12,3,4,5];
console.log(minArray(example));