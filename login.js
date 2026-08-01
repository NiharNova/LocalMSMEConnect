document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("loginForm");
  const loginMsg = document.getElementById("loginMsg");

  if (!form) return;

  // ===== REGEX =====
const usernamePattern = /^[a-zA-Z0-9_]{4,}$/; 
const passwordPattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/;

  // ===== HELPERS =====
  const showMsg = (msg, color = "red") => {
    loginMsg.style.color = color;
    loginMsg.textContent = msg;
  };

  const clearMsg = () => {
    loginMsg.textContent = "";
  };

  // ===== SUBMIT =====
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    // ===== VALIDATION =====
    // ===== USERNAME VALIDATION =====
if (!username) {
  showMsg("Username is required");
  return;
}

if (!usernamePattern.test(username)) {
  showMsg("Username must be at least 4 characters (letters/numbers only)");
  return;
}

// ===== PASSWORD VALIDATION =====
if (!password) {
  showMsg("Password is required");
  return;
}

if (!passwordPattern.test(password)) {
  showMsg("Password must have 6+ chars, 1 uppercase, 1 number, 1 symbol");
  return;
}

    if (!password) {
      showMsg("Password is required");
      return;
    }

    if (password.length < 4) {
      showMsg("Password must be at least 4 characters");
      return;
    }

    // ===== CHECK USER (BACKEND) =====
fetch("http://localhost:5000/api/auth/login", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({ username, password })
})
.then(res => res.json())
.then(data => {

  if (data.success) {

    // SAVE LOGIN SESSION
    localStorage.setItem("loggedInUser", data.user.username);

    showMsg("Login successful! Redirecting...", "#22c55e");

    setTimeout(() => {
      window.location.href = "index.html";
    }, 1000);

  } else {
    showMsg(data.msg || "Invalid credentials");
  }

})
.catch(err => {
  console.error(err);
  showMsg("Server error. Try again.");
});
  });


  // ===== LIVE CLEAR MESSAGE =====
  document.querySelectorAll("#loginForm input").forEach(input => {
    input.addEventListener("input", clearMsg);
  });

});


// ===== TOGGLE PASSWORD =====
function togglePassword() {
  const passField = document.getElementById("password");
  const icon = document.querySelector(".toggle-pass");

  if (!passField || !icon) return;

  if (passField.type === "password") {
    passField.type = "text";
    icon.classList.remove("fa-eye");
    icon.classList.add("fa-eye-slash");
  } else {
    passField.type = "password";
    icon.classList.remove("fa-eye-slash");
    icon.classList.add("fa-eye");
  }
}

document.getElementById("username").addEventListener("input", () => {
  const val = document.getElementById("username").value.trim();
  if (!usernamePattern.test(val)) {
    showMsg("Invalid username format");
  } else {
    clearMsg();
  }
});

document.getElementById("password").addEventListener("input", () => {
  const val = document.getElementById("password").value.trim();
  if (!passwordPattern.test(val)) {
    showMsg("Weak password");
  } else {
    clearMsg();
  }
});