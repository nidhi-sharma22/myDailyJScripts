let arr = [8, 7, 4, 8, 1, 9, 8]

//let newArr = arr.sort();
let freq = {};
let removeArr = [];

//console.log(newArr);

for(let num of arr){


    freq[num]= (freq[num] || 0) +1;
}


for(let num of arr){

    if(freq[num]==1){

        removeArr.push(num)

    }
}

console.log(removeArr);





// for(let i=0; i<arr.length; i++){

//     if(newArr[i]!==newArr[i+1]){

//         removeArr.push(newArr[i])
       
//     }

// }
// console.log(removeArr);