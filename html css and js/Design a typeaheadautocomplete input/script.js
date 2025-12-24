const input = document.getElementById("search");
const suggestionsEl = document.getElementById("suggestions");

const data = [
  "India", "Indonesia", "Ireland", "Iceland",
  "United States", "United Kingdom", "Ukraine",
  "Canada", "China", "Chile",
  "France", "Finland", "Germany", "Greece",
  "Japan", "South Korea", "Australia"
];

let activeIndex = -1;
let debounceTimer = null;

// Debounced input handler
input.addEventListener("input", () => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(handleSearch, 250);
});

function handleSearch() {
  const value = input.value.trim().toLowerCase();
  suggestionsEl.innerHTML = "";
  activeIndex = -1;

  if (!value) {
    suggestionsEl.style.display = "none";
    return;
  }

  const matches = data.filter(item =>
    item.toLowerCase().includes(value)
  );

  matches.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;

    li.addEventListener("click", () => {
      input.value = item;
      suggestionsEl.style.display = "none";
    });

    suggestionsEl.appendChild(li);
  });

  suggestionsEl.style.display = matches.length ? "block" : "none";
}

// Keyboard navigation
input.addEventListener("keydown", e => {
  const items = suggestionsEl.querySelectorAll("li");

  if (!items.length) return;

  if (e.key === "ArrowDown") {
    activeIndex = (activeIndex + 1) % items.length;
  } else if (e.key === "ArrowUp") {
    activeIndex = (activeIndex - 1 + items.length) % items.length;
  } else if (e.key === "Enter") {
    if (activeIndex >= 0) {
      input.value = items[activeIndex].textContent;
      suggestionsEl.style.display = "none";
    }
    return;
  } else {
    return;
  }

  items.forEach(item => item.classList.remove("active"));
  items[activeIndex].classList.add("active");
  e.preventDefault();
});

// Close on outside click
document.addEventListener("click", e => {
  if (!e.target.closest(".autocomplete")) {
    suggestionsEl.style.display = "none";
  }
});
