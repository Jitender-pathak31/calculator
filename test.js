const number_array = [25,55,6,25,8,44,66, 0];



console.log(number_array.sort(function(a, b){return a - b}));
console.log(number_array.sort(function (a, b){return b - a}));

// in the next question this array will be used
let alpha = ['M', 'Q', 'W', 'A', 'V', 'E', 'R', 'Z', 'U', 'S', 'O', 'C', 'K', 'N', 'D', 'F', 'Y', 'X', 'L', 'P', 'T', 'I', 'B', 'G', 'J', 'H'];


const string_array = ['donald', 'obama', 'manuel', 'apple', 'cat', 'zebra', 'lion'];
let fixed_array = []; // created to store one fix array
let rest_array = []; // created to store the rest of the array

/* foreach to save to fix array and rest of the array in two
* different variable */
string_array.forEach(myFunction);
function myFunction(value){
    if(value === 'manuel'){
        fixed_array.push(value);
    }else{
        rest_array.push(value);
    }
}

rest_array.sort(function (a, b){
    let x = a.toLowerCase();
    let y = b.toLowerCase();
    /* if you change the greater than and
     less than sign then it will sort from z to a */
    if(x < y){return -1;}
    if(x > y){return 1;}
    return 0;
});

console.log(string_array);
let new_array = fixed_array.concat(rest_array);
console.log((new_array));

