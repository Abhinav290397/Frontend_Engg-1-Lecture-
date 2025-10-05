/*Topics for today-
1.Loops
2.Basics of array and objects
3.How to take input from user
4.examples- Random Quote generator,Calculator,Password strength checker,dice roller,Random password generator*/

//1).LOOPS IN JS
/*i.for loop
ii.for...of loop
iii.while loop
iv.for...in loop
v.do while loop*/ 

//1.for loop.
//for(initialization;CSSConditionRule;final expression){code}
for(let i=0;i<10;i++){
    console.log("Hellow World");
}

let myName = "Abhinav";
for(let i=0;i<5;i++){
    console.log(`Hello,${myName} Frontend ${i} student`);//template literals
   // console.log("Hello "+myName+" frontend "+i+" student"); //this is concatenation.We can use any of them.
}

//2.for... of loop
let arr = ["Apple","Grape","Banana","Mango","Cherry"];

for(let i of arr){
    console.log(i);
}

//3.while loop
let x = 10;
while(x>0){
    console.log(x);
    x--;
}

//4.for...in loop
let person = {
    name: "Abhinav",
    age:25,
    id:7754,
    role:"SDE",
    haveLiscence:true
}
for(let car in person){
    console.log(car+" has value of "+person[car]);
}


//2).BASICS OF ARRAYS AND OBJECTS.
//ARRAYS-
/*1.What is Arrays - Arrays in JS are powerful linear data structures that allows us to store and manipulate collections of same or different values.
An array can also be considered as a contigious block of memories.*/
 
//2.Creating Arrays
const age = [1,2,3,8,9,34];//numbers
const cars = ["Pajero","LandCruiser","Range Rover","Endaveour","Discovery"];//strings
const mixed = ["1",1,true,"Spring",224,{name:"Abhinav"},["gaming","travelling"]];//mised datatypes
const empty = []; //empty array

//3.Accesing Arrays.
console.log(mixed[0]);
console.log(mixed[3]);
console.log(mixed[5]);
console.log(mixed[5].name);
console.log(mixed[6]);
console.log(mixed[6][1]);

//4.2D Arrays
const Arrays_2D = [
    [1,2,3],
    [4,5,6],
    [7,8,9],
];
console.log(Arrays_2D[1][2]);

//5.Modifying an element in an array.
 const brr = ["ferrari","lambo","porsche","bentley","bugati","lexus"];
 console.log(brr);

 brr[1] = "evoque";
 console.log(brr);

 //6.Accessing length of array
 console.log(brr.length);

 //7.Iterating over an array.
 for(let i=0;i<brr.length;i++){
    console.log(brr[i]);
 }

 //8.Array methods in JS.(Built-in methods in JS).

 //i.push function - it add the element in last of array.
 const crr = ["Creta","Safari","Exter","Harrier"];
 console.log(crr);
 crr.push("XUV700","Carnival","Seltos");
console.log(crr);

//ii.pop function - It removes the element from last of array.
crr.pop();
console.log(crr);

//iii.shift function - It removes the element from starting of array.
crr.shift();
console.log(crr);

//iv.unshift function - It add the element at starting of array.
crr.unshift("Cadilac");
console.log(crr);

//v.Slice
//syntax: arr.slice[begining,end+1];
let countries = ["India","China","USA","Uk","Japan"];
let newArr = countries.slice(1,3);
console.log(newArr);

//vi.Splice //used to replace the items in array
let fruits2 = ["apple","banana","orange","guava"];
console.log(fruits2);

fruits2.splice(1,2,"Mango","Kiwi"); 
console.log(fruits2);

fruits2.splice(1,2); // .splice(1,2) it means replace items from index 1,and replace 2 items from index 1.
console.log(fruits2);



//OBJECTS-
//Objects are fundamental data structures of JS.
//They are collections of key-value pairs where key are strings and values are of any data-type.

//1.Creating Objects
let Person = {
    name: "Abhinav",
    age:25,
    id:7754,
    role:"SDE",
    haveLiscence:true,
    activities:["Travelling","gaming"],

    greet: function(){
        return "hello, how are you "+ this.name;
    }
};

//2.Accessing object properties.
console.log(Person);

console.log(Person.name);
console.log(Person.role);
console.log(Person.activities[0]);

//3.Adding Properties/key-value pairs (property = key-value pairs).
Person.email = "Abhinav@gmail.com"; //adding email to Person object.
console.log(Person);

//4.Modifying Properties values.
Person.email = "Abhinav@acciojob.com";
console.log(Person); 

//5.Deleting Properties.
delete Person.id;
console.log(Person);

//5.Checking for Properties.
if('email' in Person){
    console.log("property exists!");
}

//6.Creating a function in object.
console.log(Person.greet());



//EXAMPLES-
//1.Random Quote generator.
function randomQuotes(){
    const Arr = [
        "The more success the quantum theory has, the sillier it looks",
        "A philosopher once said, ‘It is necessary for the very existence of science that the same conditions always produce the same results.’ Well, they don’t! ~ Richard P. Feynman",
        "God is subtle but he is not malicious.” ~ Albert Einstein",
        "Quantum theory was split up into dialects. Different people describe the same experiences in remarkably different languages. This is confusing even to physicists.~ David Finkelstein",
        "Quantum mechanics makes absolutely no sense. ~ Roger Penrose",
        "I think I can safely say that nobody understands Quantum Mechanics. ~ Richard P. Feynman",
        "Everything we call real is made of things that cannot be regarded as real. ~ Niels Bohr",
        "Those who are not shocked when they first come across quantum theory cannot possibly have understood it. ~ Niels Bohr"
    ];

    const randomIndex = Math.floor(Math.random()*Arr.length);
    console.log(Arr[randomIndex]);
}
randomQuotes();

//2.Calculator.
function Calculator(num1,num2,op){
    switch(op){
        case "+":
            return num1+num2;
            break;
        case "-":
            return num1 - num2;
            break;
        case "*":
            return num1*num2;
            break;
        case "/":
            return num1/num2;
            break;
        default:
            return "invalid operator provided";                
    }
}

let input1 = prompt("Enter your first number");
let input2 = prompt("Enter your second number")
let operator = prompt("Enter your operator");

console.log(Calculator(parseInt(input1),parseInt(input2),operator)); //parseInt converts string to intger.

//Password strength checker.
