document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".float-btn");

  buttons.forEach(btn => {
    const x = Math.random() * 80;  // % 단위
    const y = Math.random() * 80;

    btn.style.top = y + "vh";
    btn.style.left = x + "vw";

    // 애니메이션 시작 시간도 랜덤하게
    btn.style.animationDelay = Math.random() * 5 + "s";
    btn.style.animationDuration = 10 + Math.random() * 10 + "s";
  });
});
