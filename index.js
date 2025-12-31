// --- 1. CUSTOM CURSOR ANIMATION ---
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    // Dot follows immediately
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Outline follows with slight delay (animation created via CSS transition)
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// --- 2. TYPING EFFECT (Hero Section) ---
const textElement = document.querySelector('.typing-text');
const words = ["Engineering Student ", "MERN Stack Developer ", "Python Enthusiast ", "Problem Solver "];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        textElement.textContent = currentWord.substring(0, charIndex--);
    } else {
        textElement.textContent = currentWord.substring(0, charIndex++);
    }

    let typeSpeed = isDeleting ? 100 : 200;

    if (!isDeleting && charIndex === currentWord.length) {
        // Pause at end of word
        isDeleting = true;
        typeSpeed = 2000;
    } else if (isDeleting && charIndex === 0) {
        // Move to next word
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500;
    }

    setTimeout(typeEffect, typeSpeed);
}

// Start typing on load
document.addEventListener('DOMContentLoaded', typeEffect);

// --- 3. SCROLL ANIMATIONS (Intersection Observer) ---
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show-element');
        }
    });
});

const hiddenElements = document.querySelectorAll('.hidden-element');
hiddenElements.forEach((el) => observer.observe(el));

// --- 4. MODAL LOGIC (Project Popups) ---
const projectCards = document.querySelectorAll('.project-card');
const modals = document.querySelectorAll('.modal');
const closeButtons = document.querySelectorAll('.close-modal');

projectCards.forEach(card => {
    card.addEventListener('click', () => {
        const modalId = card.getAttribute('data-modal');
        const modal = document.getElementById(modalId);
        if(modal) {
            modal.style.display = "flex";
        }
    });
});

// Close when clicking 'X'
closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        btn.closest('.modal').style.display = "none";
    });
});

// Close when clicking outside the modal box
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.style.display = "none";
    }
});

// --- 5. MOBILE NAV TOGGLE (Optional) ---
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    // Simple toggle for mobile view logic (CSS needs display block toggle)
    if(navLinks.style.display === 'flex') {
        navLinks.style.display = 'none';
    } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '70px';
        navLinks.style.right = '0';
        navLinks.style.background = '#0a0a0a';
        navLinks.style.width = '100%';
        navLinks.style.padding = '20px';
    }
});
// --- 1. GAMING CURSOR TRAIL (PC & MOBILE) ---

const colors = [
    "#00f3ff", // Cyan (Primary)
    "#bc13fe", // Purple (Secondary)
    "#ffffff"  // White (Sparkle)
];

function createParticle(x, y) {
    const particle = document.createElement('div');
    particle.classList.add('magic-particle');
    
    // Randomize size for dynamic effect
    const size = Math.random() * 8 + 5; // Size between 5px and 13px
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    
    // Randomize color
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    particle.style.background = randomColor;
    particle.style.boxShadow = `0 0 10px ${randomColor}`;

    // Set position
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    
    // Add to body
    document.body.appendChild(particle);

    // Remove particle after animation finishes to keep site fast
    setTimeout(() => {
        particle.remove();
    }, 800);
}

// MOUSE EVENT (Laptop/PC)
document.addEventListener('mousemove', (e) => {
    createParticle(e.clientX, e.clientY);
});

// TOUCH EVENT (Mobile/Tablet)
document.addEventListener('touchmove', (e) => {
    // e.touches[0] gets the position of the first finger
    const touch = e.touches[0]; 
    createParticle(touch.clientX, touch.clientY);
});
// --- ANIME SUMMON LOGIC ---
const summonBtn = document.getElementById('summon-btn');
const animeOverlay = document.getElementById('anime-overlay');
const closeOverlay = document.querySelector('.overlay-close');

// Open Overlay
summonBtn.addEventListener('click', () => {
    animeOverlay.style.display = 'flex';
    // Optional: Add a sound effect here if you have one
});

// Close Overlay
closeOverlay.addEventListener('click', () => {
    animeOverlay.style.display = 'none';
});

// Close on 'Esc' key
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        animeOverlay.style.display = 'none';
    }
});