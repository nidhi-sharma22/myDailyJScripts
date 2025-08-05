let str = 'nidhi'
let isPalindrome= true;

for(let i=0; i<str.length/2; i++){

    if(str[i]!==str[str.length-1-i]){

        isPalindrome=false;
        break;
    }
}
if(isPalindrome){

    console.log("This is Palindrome")

}

else{
    console.log("This is not palindrome")
}
