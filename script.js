// Typing Animation
document.addEventListener("DOMContentLoaded", function() {
    const typedTextElement = document.querySelector(".typed-text");
    const fullText = "Cybersecurity & Web Developer";
    let i = 0;

    function typeWriter() {
        if (i < fullText.length) {
            typedTextElement.textContent += fullText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        } else {
            // Optional: Remove cursor after typing is complete
            typedTextElement.style.borderRight = "none";
        }
    }
    typeWriter();
});

// Matrix Rain Effect
document.addEventListener("DOMContentLoaded", function() {
    const canvas = document.getElementById("matrix-rain-canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const katakana = "アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズヅブプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン";
    const latin = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const nums = "0123456789";
    const chars = katakana + latin + nums;

    const fontSize = 15;
    const columns = canvas.width / fontSize;

    const drops = [];
    for (let x = 0; x < columns; x++) {
        drops[x] = 1;
    }

    let frameCount = 0;
    const animationSpeed = 2; // Adjust for faster/slower animation

    function draw() {
        if (frameCount % animationSpeed === 0) {
            ctx.fillStyle = "rgba(10, 10, 10, 0.05)"; // Darker background for professional look
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = "#3b82f6"; // Professional blue text
            ctx.font = `${fontSize}px monospace`;

            for (let i = 0; i < drops.length; i++) {
                const text = chars.charAt(Math.floor(Math.random() * chars.length));
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }
        frameCount++;
        requestAnimationFrame(draw);
    }

    draw();

    window.addEventListener("resize", () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        // Reset drops on resize to prevent issues
        for (let x = 0; x < columns; x++) {
            drops[x] = 1;
        }
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll(".nav-links a").forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Optional: Animate elements on scroll (Intersection Observer API)
const faders = document.querySelectorAll(".hero-content, .about-content, .skill-card, .article-card, .contact-section");

const appearOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        }
        entry.target.classList.add("fade-in-up"); // Apply a generic fade-in animation
        appearOnScroll.unobserve(entry.target);
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});

// Specific animations for hero section elements
const heroTitle = document.querySelector(".hero-section h1");
const heroSubtitle = document.querySelector(".hero-section .subtitle");

if (heroTitle) {
    heroTitle.style.animation = "slideInLeft 0.8s ease-out";
}
if (heroSubtitle) {
    heroSubtitle.style.animation = "slideInRight 0.8s ease-out";
}


