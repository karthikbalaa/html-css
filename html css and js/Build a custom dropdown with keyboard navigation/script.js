const dropdown = document.querySelector(".dropdown");
const toggle = dropdown.querySelector(".dropdown-toggle");
const options = dropdown.querySelectorAll("[role='option']");

let currentIndex = 0;

// Toggle dropdown
toggle.addEventListener("click", () => {
  dropdown.classList.toggle("open");
  toggle.setAttribute("aria-expanded", dropdown.classList.contains("open"));
  options[0].focus();
});

// Option click
options.forEach((option, index) => {
  option.addEventListener("click", () => {
    toggle.textContent = option.textContent;
    closeDropdown();
  });

  option.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      currentIndex = (index + 1) % options.length;
      options[currentIndex].focus();
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      currentIndex = (index - 1 + options.length) % options.length;
      options[currentIndex].focus();
    }

    if (e.key === "Enter") {
      toggle.textContent = option.textContent;
      closeDropdown();
    }

    if (e.key === "Escape") {
      closeDropdown();
      toggle.focus();
    }
  });
});

// Close dropdown
function closeDropdown() {
  dropdown.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}

// Close on outside click
document.addEventListener("click", (e) => {
  if (!dropdown.contains(e.target)) {
    closeDropdown();
  }
});
