const listItems = document.querySelectorAll(".draggable-list li");

let draggedItem = null;

listItems.forEach(item => {
  item.addEventListener("dragstart", () => {
    draggedItem = item;
    item.classList.add("dragging");
  });

  item.addEventListener("dragend", () => {
    draggedItem = null;
    item.classList.remove("dragging");
  });

  item.addEventListener("dragover", e => {
    e.preventDefault();
    item.classList.add("over");
  });

  item.addEventListener("dragleave", () => {
    item.classList.remove("over");
  });

  item.addEventListener("drop", () => {
    item.classList.remove("over");
    if (draggedItem !== item) {
      const draggedIndex = [...item.parentNode.children].indexOf(draggedItem);
      const targetIndex = [...item.parentNode.children].indexOf(item);

      if (draggedIndex < targetIndex) {
        item.after(draggedItem);
      } else {
        item.before(draggedItem);
      }
    }
  });
});
