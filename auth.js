// ===== AUTH HANDLING =====

document.addEventListener("DOMContentLoaded", () => {

  const loginBtn = document.getElementById("loginBtn");
  const signupBtn = document.getElementById("signupBtn");
  const logoutBtn = document.getElementById("logoutBtn");
  const greeting = document.getElementById("navGreeting");

  const user = localStorage.getItem("loggedInUser");

  // ===== UPDATE NAVBAR =====
  if (user) {

    if (greeting) greeting.textContent = `Hello, ${user}`;

    if (loginBtn) loginBtn.style.display = "none";
    if (signupBtn) signupBtn.style.display = "none";
    if (logoutBtn) logoutBtn.style.display = "inline-block";

  } else {

    if (greeting) greeting.textContent = "Welcome Guest";

    if (loginBtn) loginBtn.style.display = "inline-block";
    if (signupBtn) signupBtn.style.display = "inline-block";
    if (logoutBtn) logoutBtn.style.display = "none";
  }


  // ===== LOGOUT FUNCTION =====
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("loggedInUser");

  document.body.innerHTML = `
    <div class="logout-card">
        <h2>Logged Out</h2>
        <p>You have been successfully logged out.</p>
        <a href="index.html" class="btn primary">Go to Home</a>
    </div>
  `;
  setTimeout(() => {
    window.location.href = "index.html";
  }, 3000);
});
  } 

});


// ===== ACTIVE NAV LINK =====
document.addEventListener("DOMContentLoaded", () => {

  const links = document.querySelectorAll(".nav-center a");
  const currentPage = window.location.pathname.split("/").pop();

  links.forEach(link => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
      link.classList.add("active");
    }
  });

});