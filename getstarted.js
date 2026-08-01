console.log("JS LOADED");
// ===== PAGE PROTECTION =====
document.addEventListener("DOMContentLoaded", () => {

  const user = localStorage.getItem("loggedInUser");

  if (!user) {
    document.body.innerHTML = `
      <div class="login-warning">
        <h2>⚠ Login Required</h2>
        <p>You must login to access this page.</p>
        <a href="login.html" class="btn primary">Go to Login</a>
      </div>
    `;
    return; // stop further JS
  }

});



document.addEventListener("DOMContentLoaded", () => {

  console.log("DOM READY"); 

  const form = document.getElementById("businessForm");
  console.log("FORM:", form);
  const successMsg = document.getElementById("successMsg");

  if (!form) return;

  // ===== INIT =====
  successMsg.style.display = "none";

  // ===== REGEX =====
  const nameRegex = /^[A-Za-z ]{3,}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[6-9]\d{9}$/;
  const pincodeRegex = /^\d{6}$/;
  const timeRegex = /^\d{1,2}(AM|PM)\s?-\s?\d{1,2}(AM|PM)$/i;
  const urlRegex = /^(https?:\/\/)?([\w\d\-]+\.)+\w{2,}(\/.*)?$/;

  // ===== HELPERS =====
  const showError = (id, msg) => {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
  };

  const clearError = (id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = "";
  };

  const clearAllErrors = () => {
    document.querySelectorAll(".error").forEach(e => e.textContent = "");
  };

  const getVal = (id) => document.getElementById(id).value.trim();

  // ===== SUBMIT =====
  form.addEventListener("submit", (e) => {
    console.log("FORM SUBMITTED");
    e.preventDefault();

    clearAllErrors();
    successMsg.style.display = "none";

    let valid = true;

    const bname = getVal("bname");
    const owner = getVal("owner");
    const category = document.getElementById("category").value;
    const email = getVal("email");
    const phone = getVal("phone");
    const address = getVal("address");
    const pincode = getVal("pincode");
    const timing = getVal("timing");
    const desc = getVal("desc");
    const map = getVal("map");
    const website = getVal("website");
    const agree = document.getElementById("agree").checked;

    const btype = document.querySelector('input[name="btype"]:checked');
    const services = document.querySelectorAll('input[name="services"]:checked');

    // ===== VALIDATION =====

    if (!bname) {
      showError("bnameError", "Business name is required");
      valid = false;
    } else if (!nameRegex.test(bname)) {
      showError("bnameError", "Minimum 3 letters required");
      valid = false;
    }

    if (!owner) {
      showError("ownerError", "Owner name is required");
      valid = false;
    } else if (!nameRegex.test(owner)) {
      showError("ownerError", "Minimum 3 letters required");
      valid = false;
    }

    if (!category) {
      showError("categoryError", "Please select category");
      valid = false;
    }

    if (!btype) {
      showError("btypeError", "Select business type");
      valid = false;
    }

    if (!email) {
      showError("emailError", "Email is required");
      valid = false;
    } else if (!emailRegex.test(email)) {
      showError("emailError", "Invalid email");
      valid = false;
    }

    if (!phone) {
      showError("phoneError", "Phone is required");
      valid = false;
    } else if (!phoneRegex.test(phone)) {
      showError("phoneError", "Invalid phone number");
      valid = false;
    }

    if (services.length === 0) {
      showError("servicesError", "Select at least one service");
      valid = false;
    }

    if (!address) {
      showError("addressError", "Address is required");
      valid = false;
    } else if (address.length < 10) {
      showError("addressError", "Enter full address");
      valid = false;
    }

    

    if (!pincode) {
      showError("pincodeError", "Pincode required");
      valid = false;
    } else if (!pincodeRegex.test(pincode)) {
      showError("pincodeError", "Invalid pincode");
      valid = false;
    }

    if (!timing) {
      showError("timingError", "Timing required");
      valid = false;
    } else if (!timeRegex.test(timing)) {
      showError("timingError", "Format: 9AM - 9PM");
      valid = false;
    }

    // ===== WEBSITE VALIDATION =====
if (website && !urlRegex.test(website)) {
  showError("websiteError", "Invalid website URL");
  valid = false;
}

    if (!map) {
      showError("mapError", "Map link required");
      valid = false;
    } else if (!urlRegex.test(map)) {
      showError("mapError", "Invalid URL");
      valid = false;
    }

    if (!desc) {
      showError("descError", "Description required");
      valid = false;
    } else if (desc.length < 20) {
      showError("descError", "Minimum 20 characters");
      valid = false;
    }

    if (!agree) {
      showError("agreeError", "⚠ You must confirm details");
      valid = false;
    }

    console.log("VALID STATUS:", valid);
    // ===== SUCCESS =====
if (valid) {

  

  const business = {
    bname, owner, category,
    btype: btype.value,
    email, phone,
    services: [...services].map(s => s.value),
    address, pincode: Number(pincode), timing,
    website, map, desc,
    createdBy: localStorage.getItem("loggedInUser")
  };

  fetch("http://localhost:5000/api/business/add", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(business)
})
.then(res => {
  console.log("Response status:", res.status);
  return res.json();
})
.then(data => {
  console.log("SUCCESS DATA:", data);

  successMsg.style.display = "block";
  successMsg.style.color = "#22c55e";
  successMsg.textContent = "✅ Business Registered Successfully!";

  form.reset();
})
.catch(err => {
  console.error("FETCH ERROR:", err);

  successMsg.style.display = "block";
  successMsg.style.color = "red";
  successMsg.textContent = "❌ Error saving data";
});
}

  });

});