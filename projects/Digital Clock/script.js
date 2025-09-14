function updateTime(){
    // Get DOM elements
let hoursEl = document.querySelector('#hours');
let minutesEl = document.querySelector('#minutes');
let date = document.querySelector('#date');
let seconds=document.querySelector('#seconds');
let timezoneEl=document.querySelector('#timezone');
// Get current time
let now = new Date();
let hours = now.getHours().toString().padStart(2, '0');
let minutes = now.getMinutes().toString().padStart(2, '0');

// Display in HTML
hoursEl.textContent = hours;
minutesEl.textContent = minutes;

// display date 
let options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
date.textContent = now.toLocaleDateString('en-US', options);

// display seconds 
let secs = now.getSeconds().toString().padStart(2, '0'); // Correct way
seconds.textContent=secs;



let timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
timezoneEl.textContent = timezone;
// Update every 1 second
setInterval(updateTime, 1000);

// Call immediately when page loads


}
updateTime();



