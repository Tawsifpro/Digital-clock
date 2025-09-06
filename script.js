function updateClock() {
    const date = new Date();//Creating date object from the data class,Date is a built on a class in js
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();

    let am_pm = "AM"
    if (hours >=12){
        am_pm = "PM"
        if (hours >=12){
            hours-=12
        }
    }
    const clockElement = document.getElementById
('digital-clock');
clockElement.textContent = `${hours}:${minutes}:${seconds}:${am_pm}:`;
}

//Update the clock every 1 second
setInterval (updateClock,1000);
updateClock();
