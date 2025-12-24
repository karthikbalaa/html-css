const searchInput = document.getElementById("search");
const results = document.getElementById("results");

// Sample data to search from
const data = [
  "Apple",
  "Banana",
  "Orange",
  "Mango",
  "Pineapple",
  "Strawberry",
  "Grapes",
  "Watermelon",
];

// Debounce function
function debounce(func, delay) {
  let timeoutId;
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}

// Search logic
function handleSearch() {
  const query = searchInput.value.toLowerCase();
  results.innerHTML = "";

  if (query === "") {
    results.style.display = "none";
    return;
  }

  const filtered = data.filter(item => item.toLowerCase().includes(query));
  
  if (filtered.length === 0) {
    results.style.display = "none";
    return;
  }

  filtered.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    results.appendChild(li);
  });

  results.style.display = "block";
}

// Attach debounced search
searchInput.addEventListener("input", debounce(handleSearch, 300));
