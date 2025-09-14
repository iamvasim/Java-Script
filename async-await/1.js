// async function getdata(){
//     setTimeout(() => {
//         console.log("I am inside setTimeout block");
//     }, 3000);
// }
// getdata();


/// await


//fetch API

// async function fetchData() {
//     let response=  await fetch("https://jsonplaceholder.typicode.com/posts");
//     let data = await response.json();
// console.log(response);
// console.log(data);

// }
// fetchData();

// closure 
// function outer() {
//     let name = "Vasim";
  
//     function inner() {
//       console.log("Hello " + name);
//     }
  
//     inner(); // inner() can access `name`
//   }
  
//   outer();  // Output: Hello Vasim
  