
// NETRA LIVE DIGITAL CLOCK

function updateClock() {
    const clock = document.getElementById("clock");

    if (clock) {
        const currentTime = new Date();

        clock.textContent = currentTime.toLocaleTimeString(
            "en-US",
            {
                hour12: false
            }
        );
    }
}

// Display clock immediately
updateClock();

// Update clock every second
setInterval(updateClock, 1000);
