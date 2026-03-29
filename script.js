// script.js for Titanic website

// Function to display current date and time
function showDateTime() {
    const now = new Date();
    const dateTimeString = now.toISOString().slice(0, 19).replace('T', ' ');
    document.getElementById('datetime').innerText = `Current Date and Time: ${dateTimeString}`;
}

// Function to add an animation effect
function fadeIn(element) {
    element.style.opacity = 0;
    let last = +new Date();
    const tick = function() {
        element.style.opacity = +element.style.opacity + (new Date() - last) / 400;
        last = +new Date();
        if (+element.style.opacity < 1) {
            requestAnimationFrame(tick);
        }
    };
    tick();
}

// Event listener for DOMContentLoaded to initialize features
document.addEventListener('DOMContentLoaded', () => {
    showDateTime(); // Show date and time on page load
    const elementsToFadeIn = document.querySelectorAll('.fade-in');
    elementsToFadeIn.forEach(element => fadeIn(element)); // Apply fade-in effect
});
