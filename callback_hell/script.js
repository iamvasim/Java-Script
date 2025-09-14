let h1 = document.querySelector('h1');

function change_color(color,delay,nextColorChange){
    setTimeout(()=>{
        h1.style.color = color;
        nextColorChange();
    },delay);
    
}

change_color('red',1000,()=>{
    change_color('blue',1000,()=>{
        change_color('green',1000,()=>{
            change_color('pink',1000);
        });
    });
});







// function savetoDb(data, success, failure) {
//     let internetSpeed = Math.floor(Math.random() * 10) + 1;
//     if (internetSpeed > 4) {
//         success();
//     } else {
//         failure();
//     }
// }







// savetoDb("apna college", () => {
//     console.log("success 1: data saved to db");

//     savetoDb("wasim", () => {
//         console.log("success 2: data saved to db");

//         savetoDb("samim", () => {
//             console.log("success 3: data saved to db");
//         }, () => {
//             console.log("failure 3: internet is slow, please try again later");
//         });

//     }, () => {
//         console.log("failure 2: internet is slow, please try again later");
//     });

// }, () => {
//     console.log("failure 1: internet is slow, please try again later");
// });



// function savetoDb(data) {
//     let internetSpeed = Math.floor(Math.random() * 10) + 1;
//     return new Promise((resolve, reject) => {
//         if (internetSpeed > 4) {
//             resolve("success : data was saved to db: " );
//         } else {
//             reject("failure : internet is slow, please try again later");
//         }
//     })
// }
// savetoDb("apna college");
