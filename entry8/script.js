document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector("[data-close]");
  const tabsContainer = document.getElementById("tabs");
  const afterText = document.getElementById("after-text");

  if (!button || !tabsContainer || !afterText) return;

  button.addEventListener("click", () => {
    const cards = Array.from(
      tabsContainer.querySelectorAll(".tab-card")
    );

    if (!cards.length) {
      afterText.classList.remove("after-text--visible");
      return;
    }

    cards.forEach((card, index) => {
      setTimeout(() => {
        card.classList.add("tab-card--closing");

        setTimeout(() => {
          card.remove();

          if (index === cards.length - 1) {
            afterText.classList.add("after-text--visible");
          }
        }, 420);
      }, index * 160); // 
    });
  });
});
