console.log("class and object ");
// class Human{
//     // properties
//     roll;
 
//     age =13;
//     #wt=89;// private 
//     ht=180;

// // constructor
// constructor(newRol, newAge){
//     this.age=newAge;
//     this.roll=newRol;
// }



//     //behaviour
//     walking(){
//         console.log("i am walking");
//     }

//     running(){
//         console.log("i am running")
//     }
//     get fetchWeight(){
//         return this.#wt;
//     }
//     set modifyWeight(val){
//         this.#wt=val;
//     }
// }
// let obj=new Human(12,34);
// console.log(obj.age);
// console.log(obj.roll);
// obj.running();
// //console.log(obj.#wt);





// default parameter

// function sayName(myName="wasim"){
//     console.log("my name is ",myName);

// }
// sayName();// jab value pass nhi krenge to default value aayegi jo bracket mea likha hua hai

// sayName("mobin");// yha value pass kiye hai esliye yhhi value show karegi


// function solve(value={age:15,wt:90,ht:290}){// object bhi passs kr sakte hai 
//     console.log("hello ji",value);
// }
// solve();
// function solvethis(value= ["wasim","samim","aman"]){ // array bhi pass kr sakte hai
//     console.log("hello ji",value);
// }
// solvethis();
// function solve(value="rahul"){
//     console.log("hello ji",value);
// }
// solve(null);
// solve(undefined);// undifined will be ignored 

// function getAge(){
//     return 21;

// }
// function utility(name="wasim",age=getAge() ){// defualt as function
//     console.log(name," ",age);
// }
// utility();


// built in object in js 

// math object 
console.log(Math.PI);
console.log(Math.max(60,34,5,6,2,221,67));
console.log(Math.min(60,34,5,6,2,221,67));
console.log(Math.round(1,4));
console.log(Math.floor(1.8));
console.log(Math.ceil(1.1));
console.log(Math.PI);        // 3.1415...
console.log(Math.round(4.6)); // 5
console.log(Math.random());   // Random number (0 to 1)


// date object

let now = new Date();

console.log(now);               // current date & time
console.log(now.getFullYear()); // e.g., 2025
console.log(now.getHours());    // current hour
console.log(now.getSeconds());
console.log(now.getFullYear())


// array object 
let fruits = ["apple", "banana", "mango"];

console.log(fruits.length);       // 3
console.log(fruits[1]);           // "banana"
console.log(fruits.push("kiwi")); // adds "kiwi"
