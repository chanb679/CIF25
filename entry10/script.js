// ENTRY 10 — Stack of Tabs interaction

document.addEventListener("DOMContentLoaded", () => {
  const stack = document.getElementById("tab-stack");
  const button = document.querySelector("[data-add-tab]");
  const countSpan = document.getElementById("tab-count");

  if (!stack || !button || !countSpan) return;

  // 여기 텍스트 마음대로 바꿔도 됨
  const tabs = [
    {
      title: "google search: how to stay focused",
      note: "it started as ‘just one quick search’",
      tag: "DRIFT",
    },
    {
      title: "open shopping tab: “just checking prices”",
      note: "scrolling through things I never planned to buy",
      tag: "SHOP",
    },
    {
      title: "random youtube hole",
      note: "one video turned into five, somehow",
      tag: "VIDEO",
    },
    {
      title: "“study with me” stream in the background",
      note: "felt productive, but didn’t move much",
      tag: "AMBIENT",
    },
    {
      title: "tab: weekend plans I don’t need to plan yet",
      note: "future me content, present me distraction",
      tag: "FUTURE",
    },
    {
      title: "checking messages again (nothing new)",
      note: "refreshing instead of finishing the task",
      tag: "REFRESH",
    },
  ];

  let index = 0;
  let openedCount = 0;

  function updateCount() {
    countSpan.textContent = openedCount.toString();
  }

  function addTab() {
    // 다 쌓았으면 한 번 리셋
    if (index >= tabs.length) {
      stack.innerHTML = "";
      index = 0;
      openedCount = 0;
      updateCount();
      return;
    }

    const data = tabs[index];

    const card = document.createElement("article");
    card.className = "tab-card";

    card.innerHTML = `
      <span class="tab-tag">${data.tag}</span>
      <div class="tab-title">${data.title}</div>
      <p class="tab-note">${data.note}</p>
    `;

    stack.appendChild(card);

    index += 1;
    openedCount += 1;
    updateCount();
  }

  button.addEventListener("click", addTab);

  // 초기값 표시
  updateCount();
});
