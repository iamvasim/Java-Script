const green = document.querySelector('.green');
const pink = document.querySelector('.pink');
const blue = document.querySelector('.blue');

green.addEventListener('click',(e)=>{
    console.log("you clicked green");

})

pink.addEventListener('click',(e)=>{
    console.log("you clicked pink");

})

blue.addEventListener('click',(e)=>{
    e.stopPropagation(); // This will stop the event from bubbling up to the window and document
    console.log("you clicked blue");

})
window.addEventListener('click',(e)=>{
    console.log("you clicked window");

})

document.addEventListener('click',(e)=>{
    console.log("you clicked document");

})
