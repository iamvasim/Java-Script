function sayHI(){
    console.log("hello , you click card element");
}
const nam = document.querySelector('h2');
function myName(){
    console.log("my name is wasim");
}
// nam.onclick = myName; 
nam.addEventListener('click',myName);
const container = document.querySelector('.container');


const card = document.querySelector('.card');
let num= 1;
card.addEventListener('click',()=>{
    const new_card= document.createElement('div');
    new_card.classList.add('card');
    
    container.append(new_card);
    num++;
    new_card.innerText = num;
 
    console.log("Number of cards created: " + num);
    

})
