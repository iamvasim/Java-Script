// // create Array
// // let a = ["wasim","samim","mobin"];
// // console.log(a);

// // let obj = {
// //     name:"wasim",
// //     age:21,
// //     weight:55,
// //     height:"5.5 fit"
   

// // }
// // console.log(obj);
// // console.log(typeof(obj));




// // loooping in array 
// // for loop
// let arr=[1,2,3,4,5];
// console.log(arr);

// for(let i =0;i<arr.length;i++){
//     console.log(arr[i]);
// }


// //  for of loop
// for (let a of arr){
//     console.log(a);
// }


let brr=[10,20,30,11,21,44,78];

// let ans=brr.map((Number)=>{
//     return Number*Number;
// })
// console.log(ans);

// let ans=brr.reduce((acc,curr)=>{
//     return acc+curr;
// },0)
// console.log(ans);
//    



// array eith function 
let arr = [10,20,30,40,50];
function getsum(arr){
    let len = arr.length;
    let sum=0;
    for(let i=0;i<len;i++){
        sum=sum+arr[i];
    }
    console.log(sum);

}
getsum(arr);