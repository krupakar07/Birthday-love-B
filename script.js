// --- CONFIGURATION ---
const targetDate = new Date("Jan 07, 2026 00:00:00").getTime(); // CHANGE THIS!

// --- PAGE NAVIGATION ---
function goToPage(pageNumber) {
    // Hide all pages
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('visible');
        screen.classList.add('hidden');
    });
    
    // Show target page
    document.getElementById(`page${pageNumber}`).classList.remove('hidden');
    document.getElementById(`page${pageNumber}`).classList.add('visible');
}

// --- TIMER LOGIC ---
const timerInterval = setInterval(() => {
    const now = new Date().getTime();
    const distance = targetDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days < 10 ? "0" + days : days;
    document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;

    if (distance < 0) {
        clearInterval(timerInterval);
        document.querySelector(".waiting-text").innerText = "It's Time! 🎉";
    }
}, 1000);

// --- FUN: MOVING 'NO' BUTTON ---
function moveButton(btn) {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);
    btn.style.position = 'absolute';
    btn.style.left = `${x}px`;
    btn.style.top = `${y}px`;
}

// --- PARTY ROOM LOGIC ---
function turnOnLights() {
    const room = document.getElementById('page3');
    room.classList.remove('dark-room');
    room.classList.add('light-room');
    
    // Switch buttons
    document.getElementById('btn-lights').style.display = 'none';
    document.getElementById('btn-music').style.display = 'block';
}

function playMusic() {
    const audio = document.getElementById('bg-music');
    audio.play();
    
    // Switch buttons
    document.getElementById('btn-music').style.display = 'none';
    document.getElementById('btn-decorate').style.display = 'block';
}

function decorateRoom() {
    // Reveal decorations
    document.querySelectorAll('.hidden-decor').forEach(el => {
        el.classList.remove('hidden-decor');
        el.classList.add('show-decor');
    });

    // Fire Confetti
    triggerConfetti();

    // Show Next Button
    document.getElementById('btn-decorate').style.display = 'none';
    document.getElementById('btn-next').style.display = 'block';
}

// --- ENVELOPE LOGIC ---
function openEnvelope() {
    document.querySelector('.envelope').classList.toggle('open');
}

// --- CONFETTI ---
function triggerConfetti() {
    const duration = 3000;
    const end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0 }
        });
        confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1 }
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}
