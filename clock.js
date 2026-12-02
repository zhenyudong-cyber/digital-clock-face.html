let is24Hour = false;

const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const ampmEl = document.getElementById('ampm');
const dateEl = document.getElementById('date-display');
const toggleBtn = document.getElementById('format-toggle');

function updateClock() {
    const now = new Date();

    // Format Date
    const dateOptions = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    dateEl.textContent = now.toLocaleDateString(undefined, dateOptions);

    // Format Time
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    if (is24Hour) {
        ampmEl.style.display = 'none';
        hoursEl.textContent = String(hours).padStart(2, '0');
    } else {
        ampmEl.style.display = 'inline';
        const period = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12; // Convert 0 to 12
        hoursEl.textContent = String(hours).padStart(2, '0');
        ampmEl.textContent = period;
    }

    minutesEl.textContent = minutes;
    secondsEl.textContent = seconds;
}

toggleBtn.addEventListener('click', () => {
    is24Hour = !is24Hour;
    toggleBtn.textContent = is24Hour ? 'Switch to 12-Hour' : 'Switch to 24-Hour';
    updateClock();
});

// Run immediately so there is no 1-second delay on page load
updateClock();
setInterval(updateClock, 1000);