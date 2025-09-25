let timer; // Holds the setInterval ID
let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let isRunning = false;
let lapCounter = 0;

const timerDisplay = document.getElementById('timer-display');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const lapBtn = document.getElementById('lap-btn');
const lapsList = document.getElementById('laps-list');

// Function to format time with leading zeros
function formatTime(val) {
    return val < 10 ? `0${val}` : val;
}

// Function to update the timer display
function updateDisplay() {
    milliseconds++;
    if (milliseconds === 100) {
        milliseconds = 0;
        seconds++;
        if (seconds === 60) {
            seconds = 0;
            minutes++;
        }
    }
    timerDisplay.textContent = `${formatTime(minutes)}:${formatTime(seconds)}:${formatTime(milliseconds)}`;
}

// Start button functionality
startBtn.addEventListener('click', () => {
    if (!isRunning) {
        isRunning = true;
        timer = setInterval(updateDisplay, 10);
        startBtn.style.display = 'none';
        pauseBtn.style.display = 'inline-block';
        lapBtn.style.display = 'inline-block';
    }
});

// Pause button functionality
pauseBtn.addEventListener('click', () => {
    if (isRunning) {
        isRunning = false;
        clearInterval(timer);
        startBtn.textContent = 'Resume';
        startBtn.style.display = 'inline-block';
        pauseBtn.style.display = 'none';
    }
});

// Reset button functionality
resetBtn.addEventListener('click', () => {
    isRunning = false;
    clearInterval(timer);
    milliseconds = 0;
    seconds = 0;
    minutes = 0;
    lapCounter = 0;
    timerDisplay.textContent = '00:00:00';
    lapsList.innerHTML = ''; // Clear lap list
    startBtn.textContent = 'Start';
    startBtn.style.display = 'inline-block';
    pauseBtn.style.display = 'none';
    lapBtn.style.display = 'none';
});

// Lap button functionality
lapBtn.addEventListener('click', () => {
    if (isRunning) {
        lapCounter++;
        const lapTime = `${formatTime(minutes)}:${formatTime(seconds)}:${formatTime(milliseconds)}`;
        const lapItem = document.createElement('li');
        lapItem.innerHTML = `<span>Lap ${lapCounter}:</span> <span>${lapTime}</span>`;
        lapsList.appendChild(lapItem);
    }
});