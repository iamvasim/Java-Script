const usernameInput = document.querySelector('#username');
usernameInput.addEventListener('click',(event)=>{
    // usernameInput.value = "enter Username";
    // console.log(event);
    console.log(event.target.value);
    // console.log("enter username");



})
const btn= document.querySelector('button');
btn.addEventListener('click',()=>{
    btn.style.backgroundColor = 'green';
   btn.style.color='yellow';
   btn.style.width= "45%"
    
})
console.log("heyy");