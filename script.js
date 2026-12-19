
// Welcome message
console.log("Welcome to Prajakta's Digital Universe!");

// Explore button functionality
const exploreBtn = document.querySelector("button");

exploreBtn.addEventListener("click", function() {
    document.querySelector("#about").scrollIntoView({
        behavior: "smooth"
    });
});

const typingElement = document.getElementById("typing");

const words = [
    "Full Stack Developer",
    "Web Developer",
    "Computer Science Student",
    "Creative Coder"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent =
        currentWord.substring(0, charIndex);

    let speed = deleting ? 60 : 120;

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1200;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("active");

    menuToggle.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});