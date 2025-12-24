const container = document.getElementById("toast-container");
const button = document.getElementById("showToast");

function showToast(message, type = "info", duration = 3000) {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;

  toast.innerHTML = `
    <span>${message}</span>
    <button>&times;</button>
  `;

  container.appendChild(toast);

  // Auto remove
  const timeout = setTimeout(() => removeToast(toast), duration);

  // Manual close
  toast.querySelector("button").addEventListener("click", () => {
    clearTimeout(timeout);
    removeToast(toast);
  });
}

function removeToast(toast) {
  toast.style.animation = "fadeOut 0.4s ease forwards";
  toast.addEventListener("animationend", () => toast.remove());
}

// Demo button
button.addEventListener("click", () => {
  showToast("This is a toast notification!", "success");
});
