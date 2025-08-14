const rhino = document.getElementById('rhino');
const bubble = document.getElementById('speechBubble');
const beep = document.getElementById('beepSound');

let reminderMessages = ["Drink water 💧", "You ❤️ SJ"];
let reminderIndex = 0;
let lastTap = 0;

// Blink every 4–8 seconds
setInterval(() => {
    rhino.classList.add('blink');
    setTimeout(() => rhino.classList.remove('blink'), 200);
}, Math.random() * 4000 + 4000);

// Tail wag occasionally
setInterval(() => {
    rhino.classList.add('wag');
    setTimeout(() => rhino.classList.remove('wag'), 500);
}, 8000);

// Tap & double tap detection
rhino.addEventListener('click', () => {
    let now = Date.now();
    if (now - lastTap < 300) {
        // Double-tap → Reminder
        showReminder();
    } else {
        // Single tap → Jump + Hi Vinaya
        rhino.classList.add('jump');
        showMessage("Hi Vinaya");

        if (!beep.muted) {
            beep.currentTime = 0;
            beep.play().catch(() => {});
        }
        setTimeout(() => rhino.classList.remove('jump'), 500);
    }
    lastTap = now;
});

function showMessage(msg) {
    bubble.textContent = msg;
    bubble.classList.add('show');
    setTimeout(() => bubble.classList.remove('show'), 2000);
}

function showReminder() {
    bubble.textContent = reminderMessages[reminderIndex];
    bubble.classList.add('show');

    if (!beep.muted) {
        beep.currentTime = 0;
        beep.play().catch(() => {});
    }

    rhino.classList.add('glow');
    setTimeout(() => rhino.classList.remove('glow'), 1500);
    setTimeout(() => bubble.classList.remove('show'), 2000);

    reminderIndex = (reminderIndex + 1) % reminderMessages.length;
}

// Auto reminder every 2 minutes
setInterval(showReminder, 120000);
