document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("registerForm");
  const msg = document.getElementById("registerMsg");

  if (!form) return;

  // ===== REGEX =====
  const usernamePattern = /^[a-zA-Z0-9]{4,}$/; 
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordPattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/;

  // ===== HELPERS =====
  const showError = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  const clearError = (id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = "";
  };

  const showMsg = (text, color = "red") => {
    msg.style.color = color;
    msg.textContent = text;
  };

  const clearMsg = () => msg.textContent = "";

  // ===== INPUT ELEMENTS =====
  const userInput = document.getElementById("newUser");
  const emailInput = document.getElementById("email");
  const passInput = document.getElementById("newPass");
  const confirmInput = document.getElementById("confirmPass");

  // ===== LIVE VALIDATION =====

  userInput.addEventListener("input", () => {
    const val = userInput.value.trim();

    if (!usernamePattern.test(val)) {
      showError("userError", "Minimum 4 characters (letters/numbers only)");
    } else {
      clearError("userError");
    }
  });

  emailInput.addEventListener("input", () => {
    const val = emailInput.value.trim();

    if (!emailPattern.test(val)) {
      showError("emailError", "Enter a valid email (example@gmail.com)");
    } else {
      clearError("emailError");
    }
  });

  passInput.addEventListener("input", () => {
    const val = passInput.value.trim();

    if (!passwordPattern.test(val)) {
      showError("passError", "Min 6 chars, 1 uppercase, 1 number, 1 symbol");
    } else {
      clearError("passError");
    }
  });

  confirmInput.addEventListener("input", () => {
    if (confirmInput.value !== passInput.value) {
      showError("confirmError", "Passwords do not match");
    } else {
      clearError("confirmError");
    }
  });

  // ===== SUBMIT =====
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let valid = true;

    const username = userInput.value.trim();
    const email = emailInput.value.trim();
    const password = passInput.value.trim();
    const confirm = confirmInput.value.trim();

    clearMsg();

    // FINAL CHECK
    if (!usernamePattern.test(username)) {
      showError("userError", "Invalid username");
      valid = false;
    }

    if (!emailPattern.test(email)) {
      showError("emailError", "Invalid email");
      valid = false;
    }

    if (!passwordPattern.test(password)) {
      showError("passError", "Weak password");
      valid = false;
    }

    if (password !== confirm) {
      showError("confirmError", "Passwords do not match");
      valid = false;
    }

    // ===== SAVE =====
    // ===== SAVE =====
if (valid) {

  fetch("http://localhost:5000/api/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ username, email, password })
  })
  .then(res => res.json())
  .then(data => {

    if (data.success) {
      showMsg("Account created successfully!", "#22c55e");

      setTimeout(() => {
        window.location.href = "login.html";
      }, 1200);

    } else {
      showMsg(data.msg || "Registration failed", "red");
    }

  })
  .catch(err => {
    console.error(err);
    showMsg("Server error. Try again.", "red");
  });

}

  });

});