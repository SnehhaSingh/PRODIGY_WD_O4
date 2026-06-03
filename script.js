// Smooth typing effect
const typedText = document.querySelector(".typing");
const words = ["Web Developer", "Frontend Designer", "Problem Solver"];
let wordIndex = 0;
let charIndex = 0;
let currentWord = "";
let isDeleting = false;

function typeEffect() {
  currentWord = words[wordIndex];
  if (!isDeleting && charIndex <= currentWord.length) {
    typedText.textContent = currentWord.substring(0, charIndex++);
  } else if (isDeleting && charIndex >= 0) {
    typedText.textContent = currentWord.substring(0, charIndex--);
  }
  
  if (charIndex === currentWord.length) {
    isDeleting = true;
    setTimeout(typeEffect, 1000);
    return;
  } else if (charIndex === 0 && isDeleting) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
  }
  setTimeout(typeEffect, isDeleting ? 80 : 120);
}
typeEffect();

// Contact form
document.querySelector(".contact-form").addEventListener("submit", e => {
  e.preventDefault();
  alert("Thank you for contacting me! I’ll reply soon.");
  e.target.reset();
});
