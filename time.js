const clock = document.getElementById("time")
const todays_date = document.getElementById("date")

function getDate(){
    // Defining Months and Days
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
    
    // To get and loop through defined Months and Days
    const to_date = new Date();
    let day = days[to_date.getDay()];
    let date = to_date.getDate();
    let month = months[to_date.getMonth()];
    let year = to_date.getFullYear();
    
    // Adding leading Zeros 
    date = String(date).padStart(2, "0");
    
    return `${day}, ${date} ${month}`
}
todays_date.innerHTML = getDate()


function getTime(){
    const time = new Date();
    let hours = time.getHours();
    let minutes = time.getMinutes();
    let seconds = time.getSeconds();
    
    // Determine AM/PM
    const ampm = hours >= 12 ? "PM" : "AM"

    // Format to 12hrs time format
    hours = hours % 12 || 12;

    // Adding leading Zeros 
    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    return `${hours}:${minutes}:${seconds} ${ampm}`
}

setInterval(function(){
    clock.innerHTML= getTime()
, 1000})
