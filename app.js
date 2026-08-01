// ===== GLOBAL UI ENHANCEMENTS =====

// Smooth scroll for internal links (optional improvement)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});


// ===== SIMPLE PAGE LOAD ANIMATION =====
window.addEventListener("load", () => {
  document.body.style.opacity = "1";
});


// ===== OPTIONAL: BUTTON CLICK FEEDBACK =====
document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.style.transform = "scale(0.97)";
    setTimeout(() => {
      btn.style.transform = "scale(1)";
    }, 100);
  });
});