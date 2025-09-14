const btnElement=document.querySelector('.btn');
const birthdayElement=document.querySelector('#birthday');
const result = document.getElementById("result");

function calculateAge() {
    const birthdayValue = birthdayElement.value;
  
    if (birthdayValue === "") {
     
      result.style.display = 'block'; 
      result.style.color = 'red';      
      result.textContent = "⚠️ Please select your date of birth.";
      return;
    } else {
      const age = getAge(birthdayValue);
      result.style.display = 'block';   
      result.style.color = 'green';     
      result.textContent = `🎂 You are ${age} years old!`;
    }
  }
function getAge(birtdayValue){
    const currentDate= new Date();
    const birtdayDate=new Date(birtdayValue);

    let age = currentDate.getFullYear()-birtdayDate.getFullYear();
    const month = currentDate.getMonth()-birtdayDate.getMonth();
    if(month<0 || (month===0 && currentDate.getDate()<birtdayDate.getDate())){
        age--;
    }

    return age ;
}

btnElement.addEventListener("click",calculateAge);
