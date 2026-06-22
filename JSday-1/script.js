// guessing the Output

console.log(nm);

var nm ="Harsh";  // output=>undefined -> Hoisting


console.log(age);

let age=25; //output=>refference error ->TDZ

var x=1;  //global 

{
    var x=2; //global
}

console.log(x); //output=> 2