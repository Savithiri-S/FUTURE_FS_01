/* Typing Animation */
const words = ["Full Stack Developer", "Aspiring Embedded Systems Engineer", "Problem Solver"];
let wordIndex = 0;
let letterIndex = 0;

function typeEffect() {
    const currentWord = words[wordIndex];
    document.getElementById("typing").textContent =
        currentWord.slice(0, letterIndex++);

    if (letterIndex > currentWord.length) {
        letterIndex = 0;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(typeEffect, 1000);
    } else {
        setTimeout(typeEffect, 100);
    }
}
typeEffect();

/* Particle Background */
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() - 0.5;
        this.speedY = Math.random() - 0.5;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }

    draw() {
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function init() {
    particles = [];
    for (let i = 0; i < 80; i++) {
        particles.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animate);
}

init();
animate();

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    init();
});

/* Contact Form */
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("formMessage").textContent =
        "Thank you! I will get back to you soon 🚀";
    document.getElementById("formMessage").style.color = "#38bdf8";
    this.reset();
});