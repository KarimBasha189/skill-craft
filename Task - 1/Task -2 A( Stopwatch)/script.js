let seconds = 0;
let minutes = 0;
let hours = 0;
let timer = null;

function updateDisplay() {
document.getElementById("display").innerText =
String(hours).padStart(2,'0') + ":" +
String(minutes).padStart(2,'0') + ":" +
String(seconds).padStart(2,'0');
}

function stopwatch() {
seconds++;

if(seconds == 60){
seconds = 0;
minutes++;
}

if(minutes == 60){
minutes = 0;
hours++;
}

updateDisplay();
}

function startStop() {
if(timer !== null) return;
timer = setInterval(stopwatch,1000);
}

function pauseStop() {
clearInterval(timer);
timer = null;
}

function resetStop() {
clearInterval(timer);
timer = null;
seconds = 0;
minutes = 0;
hours = 0;
updateDisplay();
document.getElementById("laps").innerHTML = "";
}

function lapTime() {
const lap = document.createElement("li");
lap.innerText = document.getElementById("display").innerText;
document.getElementById("laps").appendChild(lap);
}