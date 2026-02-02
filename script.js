// Screen Navigation
const screens = document.querySelectorAll('.screen');
let currentScreen = 0;

function showScreen(index) {
    screens.forEach((screen, i) => {
        screen.classList.toggle('active', i === index);
    });
    currentScreen = index;
}

// Opening Screen
document.getElementById('start-btn').addEventListener('click', () => {
    showScreen(1);
});

// Love Message Section
document.getElementById('next-message').addEventListener('click', () => {
    showScreen(2);
});

// Memories Section
const memoryCards = document.querySelectorAll('.memory-card');
memoryCards.forEach(card => {
    card.addEventListener('click', () => {
        card.classList.toggle('flipped');
        // Optional: Add sound or more animation here
    });
});

document.getElementById('next-memories').addEventListener('click', () => {
    showScreen(3);
});

// Surprise Section
document.getElementById('yes-btn').addEventListener('click', () => {
    startCelebration();
    setTimeout(() => {
        showScreen(4);
        animatePhotoFrames();
    }, 3000);
});

document.getElementById('always-yes-btn').addEventListener('click', () => {
    startBigCelebration();
    setTimeout(() => {
        showScreen(4);
        animatePhotoFrames();
    }, 5000);
});

// Music Control
const musicBtn = document.getElementById('music-btn');
const bgMusic = document.getElementById('bg-music');
let musicPlaying = false;

musicBtn.addEventListener('click', () => {
    if (musicPlaying) {
        bgMusic.pause();
        musicBtn.textContent = '🎵 Play Music';
    } else {
        bgMusic.play();
        musicBtn.textContent = '⏸️ Pause Music';
    }
    musicPlaying = !musicPlaying;
});

// Confetti Animation
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let confettiParticles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function createConfetti() {
    for (let i = 0; i < 100; i++) {
        confettiParticles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            vx: (Math.random() - 0.5) * 10,
            vy: Math.random() * 5 + 2,
            color: ['#ff6b9d', '#c44569', '#ffe6f0', '#ffb3d9'][Math.floor(Math.random() * 4)],
            size: Math.random() * 5 + 2
        });
    }
}

function updateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettiParticles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.1; // gravity

        if (particle.y > canvas.height) {
            confettiParticles.splice(index, 1);
        } else {
            ctx.fillStyle = particle.color;
            ctx.fillRect(particle.x, particle.y, particle.size, particle.size);
        }
    });
}

function animateConfetti() {
    updateConfetti();
    if (confettiParticles.length > 0) {
        requestAnimationFrame(animateConfetti);
    }
}

function startCelebration() {
    createConfetti();
    animateConfetti();
}

function startBigCelebration() {
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            createConfetti();
            animateConfetti();
        }, i * 1000);
    }
}

// Cursor Heart Trail
document.addEventListener('mousemove', (e) => {
    const heart = document.createElement('div');
    heart.textContent = '💖';
    heart.style.position = 'fixed';
    heart.style.left = e.clientX + 'px';
    heart.style.top = e.clientY + 'px';
    heart.style.fontSize = '1rem';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '1000';
    heart.style.animation = 'fadeOut 1s ease-out forwards';
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 1000);
});

// CSS for fadeOut (add to styles.css if needed, but inline here)
const style = document.createElement('style');
style.textContent = `
@keyframes fadeOut {
    0% { opacity: 1; transform: scale(1); }
    100% { opacity: 0; transform: scale(0.5); }
}
`;
document.head.appendChild(style);

function animatePhotoFrames() {
    const frames = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    frames.forEach((frame, index) => {
        setTimeout(() => {
            document.getElementById(`frame${frame}`).classList.add('show');
        }, index * 200); // 200ms delay between each
    });
}