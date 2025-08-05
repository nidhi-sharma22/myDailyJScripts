function anagram(str, str1){

if(str.length!=str1.length){

    console.log("Numbers are not anagram")
    return;
}


let newStr = str.split('').sort().join('');
let newStr1 = str1.split('').sort().join('');

if(newStr==newStr1){

    console.log("Strings are anagram")
}
else{
    console.log("strings are not anagram")
}
}
anagram("silent","liste");
