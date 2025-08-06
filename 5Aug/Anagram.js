let ValisAnagram = true;

let freq = {};

function isAnagram(str1, str2){


    if(str1.length!=str2.length){

        console.log(`${str1}`, "and" ,`${str2}`, "are not Anagram" )
       return false;
    }    

    const freq = {};
    for(let char of str1){

        freq[char] = (freq[char] || 0) + 1 
    }

    for(let char of str2){

        if(!freq[char]){

            console.log(`${str1} and ${str2} are not anagrams`)
            return false;
        }
        freq[char]--;
    }
console.log(`${str1} and ${str2} are anagrams`);
    return true;

}

isAnagram("riddhi","nidhi")