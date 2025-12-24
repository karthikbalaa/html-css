const slides = document.querySelector(".slides");
const slideCount = document.querySelectorAll(".slide").length;
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let index = 0;
let interval;

// Update slide position
function showSlide(i) {
  slides.style.transform = `translateX(-${i * 100}%)`;
}

// Next slide
function nextSlide() {
  index = (index + 1) % slideCount;
  showSlide(index);
}

// Previous slide
function prevSlide() {
  index = (index - 1 + slideCount) % slideCount;
  showSlide(index);
}

// Autoplay
function startAutoplay() {
  interval = setInterval(nextSlide, 3000);
}

// Stop autoplay
function stopAutoplay() {
  clearInterval(interval);
}

// Event listeners
nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);

document.querySelector(".carousel").addEventListener("mouseenter", stopAutoplay);
document.querySelector(".carousel").addEventListener("mouseleave", startAutoplay);

// Init
startAutoplay();
