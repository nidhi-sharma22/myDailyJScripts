let arr = [1, 4, 5, 2, 1, 4, 9, 4]

let freq = {};
let maxCount = 0;
let maxElement = null;

//let newArr = arr.sort();

for(let num of arr){

    freq[num] = (freq[num] || 0 ) + 1;
    if(freq[num] > maxCount){

        maxCount = freq[num];
        maxElement = num;

    }


}

console.log("The maximum count is",`${maxCount}`, "and the element is", `${maxElement}`);