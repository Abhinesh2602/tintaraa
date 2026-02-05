// ========================================
// TINTARAA - Basic Landing Page Script
// ========================================

document.addEventListener("DOMContentLoaded", () => {
  // Basic animations
  initFadeIn();
});

function initFadeIn() {
  const heroContent = document.querySelector(".hero-content");
  if (heroContent) {
    heroContent.style.opacity = "0";
    heroContent.style.transform = "translateY(20px)";
    heroContent.style.transition = "all 1s ease";

    setTimeout(() => {
      heroContent.style.opacity = "1";
      heroContent.style.transform = "translateY(0)";
    }, 100);
  }
}
