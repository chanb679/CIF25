document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector("[data-print]");
  const receipt = document.getElementById("receipt");

  if (!button || !receipt) return;

  button.addEventListener("click", () => {
    // 이미 보이는 상태면 다시 위로 숨기기 → 토글 형식
    receipt.classList.toggle("receipt--visible");
  });
});
