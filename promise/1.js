// let firstPromise = new Promise((resolve, reject)=>{
//     console.log("Promise started");


// })



// function sayMyname(){
//     console.log("my name is wasim");

// }



// setTimeout(function sayMyname(){
//         console.log("my name is wasim");
    
//     },10000);






// let firstPromise = new Promise((resolve,rejct)=>{
//     setTimeout(function sayMyname(){
//         console.log("my name is wasim");
//         resolve();
//     },10000);
    

// });




let promis1=new Promise((resolve, reject)=>{
    let success = true;
    if(success){
        resolve("Promise resolved successfully");
    }
else{
    reject("promise rejected ");

}
});
promise.then((message)=>{
    console.log("the ka message is "+message);
})
.catch((error)=>{
    console.log("the error is "+error);
})



