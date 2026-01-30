function updateTimer() {
    // Target date: February 1, 2026
    const targetDate = new Date('February 1, 2026 00:00:00').getTime();
    const now = new Date().getTime();
    const distance = targetDate - now;

    // Time calculations
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // DOM Elements
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    // Update DOM (Check if distance is >= 0 to stop at 0)
    if (distance > 0) {
        daysEl.innerText = days < 10 ? '0' + days : days;
        hoursEl.innerText = hours < 10 ? '0' + hours : hours;
        minutesEl.innerText = minutes < 10 ? '0' + minutes : minutes;
        secondsEl.innerText = seconds < 10 ? '0' + seconds : seconds;
    } else {
        // Stop timer
        clearInterval(timerInterval);
        daysEl.innerText = "00";
        hoursEl.innerText = "00";
        minutesEl.innerText = "00";
        secondsEl.innerText = "00";
        
        // Update header or show message
        document.querySelector('.hero h1').innerText = "We Are Live!";
        document.querySelector('.subtitle').innerText = "Welcome to the future.";
    }
}

// Update every second
const timerInterval = setInterval(updateTimer, 1000);

// Run immediately on load
updateTimer();
