// variable declarations
let hoursLabel = document.getElementById('sw-hours');
let minutesLabel = document.getElementById('sw-minutes');
let secondsLabel = document.getElementById('sw-seconds');

let hoursValue = 0;
let minutesValue = 0;
let secondsValue = 0;
let isRunning = false;
let intervalId = null;

function updateDisplay() {
    hoursLabel.textContent = String(hoursValue).padStart(2, '0');
    minutesLabel.textContent = String(minutesValue).padStart(2, '0');
    secondsLabel.textContent = String(secondsValue).padStart(2, '0');
}

function increment() {
    secondsValue++;
    
    if (secondsValue === 60) {
        secondsValue = 0;
        minutesValue++;
    }
    
    if (minutesValue === 60) {
        minutesValue = 0;
        hoursValue++;
    }
    
    updateDisplay();
}

function startStopwatch() {
    if (!isRunning) {
        isRunning = true;
        intervalId = setInterval(increment, 1000);
    }
}

function stopStopwatch() {
    isRunning = false;
    clearInterval(intervalId);
}

function resetStopwatch() {
    stopStopwatch();
    hoursValue = 0;
    minutesValue = 0;
    secondsValue = 0;
    updateDisplay();
}

updateDisplay();