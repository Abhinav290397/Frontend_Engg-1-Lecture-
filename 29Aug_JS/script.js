console.log("Hello World");
console.info(1);
console.log(7754);
console.log(true);

//i.concarenating strings
let firstName = "Abhinav";
let lastName = "Mathur";

console.log("The name is "+firstName+" "+lastName);

//ii.Mathematical calculation.
let radius = 5;
let circumference = 2*Math.PI*radius;
console.log("The circumference is "+circumference);

//iii.JS is a case sensitive langauge.

//iv.Boolean Expression.
console.log(5<8);
console.log(5>8);

//v.Array Printing
let arr = ["Apple","Ball","Cat","Dog"];
console.log(arr);

//1).VARIABLES AND DATATYPES  (Variables will discussed in next class).
//Datatypes-

//1.Strings
let myName = "el ellastras brilla en el cielo";
console.log(typeof myName,myName); //typeof just tells the data type of variable.

//2.Numbers
let age = 25;
console.log(typeof age,age);

//3.Boolean
let isStudent = true;
console.log(typeof isStudent,isStudent);

//4.Null (It indicates the absence of a value).
let address = null;
console.log(typeof address, address);
 
//5.Undefined  (In this the variable is declared but dont assigned a value, It indicates absence of assigned value)
let phoneNumber;
console.log(phoneNumber);

//6.Object
let person = {
    name:"Abhinav",
    age:25,
    isEmployed:false,
    phone:null,
    address
}
console.log(typeof person,person.name);

//7.Array.   //We can store any datatype in arrays in JS.
let fruits = ["Apple","Banana","Mango",10,true,{hobby:"surfing"}];
console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[5]);

//8.Date Object.
let currDate = new Date();
console.log(currDate);
console.log(currDate.getDate(),currDate.getMonth());

//9.BigInt
let num = 77548554458555223659511478522236985n; //very large no. are not handeled by let,to make it possible we have to add 'n' at last of number.
console.log(typeof num,num);


//2).ARITHMATIC OPERATIONS.

//1.Addition
let a = 5;
let b = 7;
let sum = a+b;
console.log(sum);

//2.Subtraction
let c = 5;
let d = 7;
let diff = c-d;
console.log(diff);

//3.Division
let x = 10;
let y = 7;
let div =(x/y);//Math.floor(x/y),Math.ceil(x/y)
console.log(div);

//4.Multiplication
let m = 5;
let n = 7;
let mul = m*n;
console.log(mul);

//5.Modulo
let p = 5;
let q = 7;
let mod = q%p;
console.log(mod);

//6.Math.random. - It generates the random values.
console.log(Math.floor(Math.random()*1000000)); //It can be used to generate otp.

//7.Increment
let var1 = 19;
var1++;
console.log(var1);

//8.Exponentiation.
let num1 = 10;
let num2 = 4;
console.log(num1**num2);