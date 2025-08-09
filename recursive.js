const readline = require('readline');

function reverseString(str) {
    if (str.length <= 1) {
       return str;
   }
return str[str.length - 1] + reverseString(str.substring(0, str.length - 1));
}

console.log(reverseString("Python"));
console.log(reverseString("Javascript"));
console.log(reverseString("Ruby"));
console.log(reverseString("Swift"));
console.log(reverseString("Go"));