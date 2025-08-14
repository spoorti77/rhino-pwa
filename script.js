const rhino = document.getElementById('rhino');
const bubble = document.getElementById('speechBubble');
const beep = document.getElementById('beepSound');
const container = document.querySelector('.container');

let reminderMessages = ["Drink water 💧", "You ❤️ SJ"];
let reminderIndex = 0;
let lastTap = 0;
let isDragging = false;
let offsetX, offsetY;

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

// --- DRAG HANDLERS ---
function startDrag(e) {
    isDragging = true;
    const rect = container.getBoundingClientRect();

    if (e.type.startsWith('touch')) {
        offsetX = e.touches[0].clientX - rect.left;
        offsetY = e.touches[0].clientY - rect.top;
    } else {
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;
    }
}

function onDrag(e) {
    if (!isDragging) return;
    e.preventDefault();

    let clientX, clientY;
    if (e.type.startsWith('touch')) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
    } else {
        clientX = e.clientX;
        clientY = e.clientY;
    }

    // Move container
    container.style.left = (clientX - offsetX) + 'px';
    container.style.top = (clientY - offsetY) + 'px';
    container.style.right = 'auto';
    container.style.bottom = 'auto';
    container.style.position = 'fixed';
}

function endDrag() {
    isDragging = false;
}

// Attach mouse & touch events for dragging
container.addEventListener('mousedown', startDrag);
container.addEventListener('touchstart', startDrag, { passive: false });

document.addEventListener('mousemove', onDrag);
document.addEventListener('touchmove', onDrag, { passive: false });

document.addEventListener('mouseup', endDrag);
document.addEventListener('touchend', endDrag);

// --- TAP / DOUBLE TAP DETECTION ---
rhino.addEventListener('click', (e) => {
    if (isDragging) return; // avoid triggering click when dragging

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
