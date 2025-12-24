const list = document.getElementById("list");
const loader = document.getElementById("loader");

let page = 1;
const limit = 10;
let loading = false;

// Fake API fetch
function fetchItems() {
  loading = true;
  loader.style.display = "block";

  setTimeout(() => {
    for (let i = 1; i <= limit; i++) {
      const div = document.createElement("div");
      div.className = "item";
      div.textContent = `Item ${(page - 1) * limit + i}`;
      list.appendChild(div);
    }

    loader.style.display = "none";
    loading = false;
    page++;
  }, 1000);
}

// Scroll listener
window.addEventListener("scroll", () => {
  const { scrollTop, scrollHeight, clientHeight } = document.documentElement;

  if (!loading && scrollTop + clientHeight >= scrollHeight - 50) {
    fetchItems();
  }
});

// Initial load
fetchItems();
