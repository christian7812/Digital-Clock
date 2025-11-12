const clock = document.getElementById("clock");

function updateClock() {
    const currentTime = new Date();

    //Extracting hours, minutes, seconds
let hours = currentTime.getHours();
let minutes = currentTime.getMinutes();
let seconds = currentTime.getSeconds();

//Add 0 infront 
hours = String(hours).padStart(2, '0');
minutes = String(minutes).padStart(2, '0');
seconds = String(seconds).padStart(2, '0');

//Adding AM & PM
const ampm = hours >= 12 ? "PM" : "AM";
clock.textContent = `${hours}: ${minutes}: ${seconds} ${ampm}`;
}

setInterval(updateClock, 1000);
updateClock();