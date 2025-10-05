//...continuing from previous class.

//9.Unary Plus - It a plus sign'+' added before a no. i.e used to convert a string into a number.
console.log(5+5);
console.log("5"+"5");
console.log("5"+5);
console.log(5+"5");

let num = 5;
let str = +"5";
console.log(num+str);

//10.Unary Negation. - It is used to change the sign of a variable.
let num1 = 10;
//console.log(-1*num1);
let num2 = -num1;  //or we can do like that.
console.log(num2);


//Todys Topic-
/*1.Conditionals
2.Functions
3.var,let,const
4.hoisting
5.scope*/

//1).CONDITIONALS.
//1.if condition.
let x = 11;
if(x > 10){
    console.log("el sol brilla en el cielo");
}

//2.if-else condition
let x1 = 15;
if(x > 15){
    console.log("el sol brilla en el cielo");
}
else{
    console.log("el luna brilla en el cielo");
}

//3.if-else,if-else
let score = 95;
if(score >=90){
    console.log("You are doing excellent work");
}
else if(score >=70 && score < 90){
    console.log("good,but need some work");
}
else if(score >=40 && score < 70){
    console.log("You need to work hard");
}
else{
    console.log("You are on verge of fail.")
}

//4.Ternary operator.
let age = 20;
let res = age >= 18 ? "You are an adult" : "tou are a child";
console.log(res);

let isRaining = false;
let weather = isRaining ? "Take your umbrella" : "Enjoy the weather";
console.log(weather);

//5.Switch case
let day = 19;
let dayname;
switch(day){
    case 1:
        dayname = "Monday";
        break;
    case 2:
        dayname = "Tuesday";
        break;
    case 10:
        dayname = "Saturday";
        break;
    case 19:
        dayname = "Wednesday";
        break;    
    default:
        dayname = "Incorrect input addded";
}
console.log(dayname);

//6.Logical AND Operator
let hasLiscence = "true";
let Age = 22;

if(Age >= 18 && hasLiscence){
    console.log("You are eligible for driving");
}
else{
    console.log("You cannot drive");
}

//7.Logical OR Operator
let Passcolor = "Blue";
if(Passcolor == "Red" || Passcolor == "Blue"){
    console.log("Youa are allowed to go");
}
else{
    console.log("You are not allow to go");
}
 
//Nullish coalescing operator (??).
let username = null  //"Abhinav Mathur";
let displayname = username ?? "Undefined User";
console.log(displayname);

/*if(username != null){         //this is how we do above thing in normal way.
    displayname = username;
}
else{
    displayname = "Undefined User";
}
console.log(displayname);*/

//2).FUNCTIONS
/*Functions in JS are fundamental building blocks  that allows to encapsulate resuable block of codes.
A function can be said as a self contained set of statements that performs-
-a specific task or calculate a value
-keeps our code organised
-make it modular
-helps us to achieve the reusability.*/

//1.Function declaration in JS
function function_name(){
  //logic to be executed
}

function greet(name){
    console.log("Hi "+name+",");
    console.log(name+" is very nice name");
}
//2.Function calling/invocation. - Without calling a function,the function cant print anything.
greet("Abhinav"); //calling the above function.
greet("Anjali");
greet("Sunil");
greet("Mickey");
greet("Musskan");

const data = ["Audi q7","Volvo Bus","Tata Bus","BMW x7","Ashok-Leyland truck","mahindra tractor","Mercedez 650","Lexus LX7","Lambo Urus","Bharat-Benz truck","Yamaha bike"];
const filterdata = ["Audi q7","BMW x7","Lexus LX7","Lambo Urus","Mercedez 650"]; //via this we filter out cars from above vehicles.
function display_Arr(Data){
    for(let i=0;i<Data.length;i++){
        console.log(Data[i]);
    }
}
display_Arr(filterdata); //display_data(data); 

//3.Return statement in functions.
function Sum(a,b){
    return a+b;
}
let mySum = Sum(10,19); //we can store and then print.
console.log(mySum);

console.log(Sum(10,19));//or we can print it directly.


function mul(a,b){
    return a*b;
}
console.log(mul(10,19));

//4.Function Scope. - Each function in JS has its own scope/boundary.If a varible declared inside a function is considered as local and can only be used inside that function,it cant be accessed outside of it.
function Charleston(){
    let car = 775484;
    console.log(car); 
}
//console.log(car); //ReferenceError: car is not defined. (This error will come becoz car variable will not work out side the function).
Charleston();

//5.Function Expression - It is nothing but storing a function in a variable.
let ship = function (name){
    console.log("Hi "+name+",");
    console.log(name+" you are a great person");
};
ship("Abhinav")

//6.Arrow Functions.
//syntax:  let function_name = (parameter1,parameter2)=>{code}
let power = (a,b)=>{
    return a**b;
};
console.log(power(2,10));


//***Types of Functions in JS

//5.Functions with default parameter
function Greet(name = "Mathur"){
    console.log(name);
}
Greet();
//Greet("Stark");

//6.Recursive Function
function factorial(n){
    if(n==0)return 1;
    return n*factorial(n-1);
}
console.log(factorial(5));

//3).VAR,LET,CONST.

//Concept of Scope.
//1.global scope
let a = 108;
console.log(a);
function abc(){
    console.log(a);
}
abc();

//2.function scope
function fn1(){
    let road = 111000;
    console.log(road);
}
fn1();
//console.log(road); //raod variable will work only inside function fn1.

//3.block scope
function fn2(){
    if(true){
        let rain = 1000810;
        console.log(rain);
    }
   // console.log(rain);//rain variable will not works outside if block.
}
fn2();

//                 scope                     reassignment                       hoisting

//var            function                        yes                            hoisted (means declared on top)

//let            block                           yes                            not hoisted

//const          block                           no                             not hoisted


//Hoisting - It is a behaviour where variables and function declarations are move to the top of their scope.
console.log(air); //we cant do this becoz this error will come - Cannot access 'air' before initialization.
var air = 10009;  //but if we use 'var' this code will execute.The above error will comes only with 'let' & 'const'.
console.log(air);

//This is how the above code will execute behind the scene if we use var.
/*var air;  //the var variable will first declared above.the next thing will happen.
console.log(air);
air = 1;
console.log(air);*/
