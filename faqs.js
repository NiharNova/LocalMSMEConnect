document.addEventListener("DOMContentLoaded", () => {

  const items = document.querySelectorAll(".faq-item");

  items.forEach(item => {

    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {

      // close all others (accordion behavior)
      items.forEach(i => {
        if (i !== item) {
          i.classList.remove("active");
        }
      });

      // toggle current
      item.classList.toggle("active");

    });

  });

});