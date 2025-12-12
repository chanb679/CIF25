document.addEventListener("DOMContentLoaded", () => {
  const items = Array.from(document.querySelectorAll("[data-item]"));
  const note = document.getElementById("note");
  const clearBtn = document.getElementById("clearBtn");
  const list = document.querySelector(".list");

  function feedback(message) {
    if (note) note.textContent = message;
  }

  // clicking an item gives “can’t complete” feedback
  items.forEach((item) => {
    item.addEventListener("click", () => {
      item.classList.remove("shake");
      void item.offsetWidth; // reflow to replay animation
      item.classList.add("shake");
      feedback("Still open. Still taking space.");
    });

    // keyboard: Enter/Space triggers same behavior
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        item.click();
      }
    });
  });

  // “Try to clear them” button: dims list + message
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (list) {
        list.classList.add("dim");
        setTimeout(() => list.classList.remove("dim"), 650);
      }
      feedback("Nothing cleared. The list stays open in my head.");
    });
  }
});
