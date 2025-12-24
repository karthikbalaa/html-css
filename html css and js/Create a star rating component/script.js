const stars = document.querySelectorAll(".star");
const output = document.getElementById("output");

let rating = 0;

// Highlight stars
function highlight(value) {
  stars.forEach(star => {
    star.classList.toggle("active", star.dataset.value <= value);
  });
}

// Mouse interactions
stars.forEach(star => {
  star.addEventListener("mouseenter", () => {
    highlight(star.dataset.value);
  });

  star.addEventListener("click", () => {
    rating = star.dataset.value;
    output.textContent = `Rating: ${rating}`;
    highlight(rating);
  });

  star.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      rating = star.dataset.value;
      output.textContent = `Rating: ${rating}`;
      highlight(rating);
    }

    if (e.key === "ArrowRight") {
      const next = star.nextElementSibling;
      if (next) next.focus();
    }

    if (e.key === "ArrowLeft") {
      const prev = star.previousElementSibling;
      if (prev) prev.focus();
    }
  });
});

// Reset hover
document.querySelector(".rating").addEventListener("mouseleave", () => {
  highlight(rating);
});
