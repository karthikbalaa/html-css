const dataList = document.getElementById("data-list");
const pagination = document.getElementById("pagination");

const items = Array.from({ length: 42 }, (_, i) => `Item ${i + 1}`);
const itemsPerPage = 5;

let currentPage = 1;
const totalPages = Math.ceil(items.length / itemsPerPage);

// Render list items
function renderItems() {
  dataList.innerHTML = "";
  const start = (currentPage - 1) * itemsPerPage;
  const end = start + itemsPerPage;

  items.slice(start, end).forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    dataList.appendChild(li);
  });
}

// Render pagination buttons
function renderPagination() {
  pagination.innerHTML = "";

  const prevBtn = document.createElement("button");
  prevBtn.textContent = "Prev";
  prevBtn.disabled = currentPage === 1;
  prevBtn.onclick = () => changePage(currentPage - 1);
  pagination.appendChild(prevBtn);

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.textContent = i;
    btn.classList.toggle("active", i === currentPage);
    btn.onclick = () => changePage(i);
    pagination.appendChild(btn);
  }

  const nextBtn = document.createElement("button");
  nextBtn.textContent = "Next";
  nextBtn.disabled = currentPage === totalPages;
  nextBtn.onclick = () => changePage(currentPage + 1);
  pagination.appendChild(nextBtn);
}

function changePage(page) {
  currentPage = page;
  renderItems();
  renderPagination();
}

// Initial render
renderItems();
renderPagination();
