const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const results = document.getElementById("results");

let allBusinesses = [];

// ===== LOAD FROM BACKEND =====
async function loadBusinesses() {
  try {
    const res = await fetch("http://localhost:5000/api/business");
    allBusinesses = await res.json();

    displayBusinesses();
  } catch (err) {
    console.error("Error loading businesses:", err);
  }
}

// ===== DISPLAY =====
function displayBusinesses() {

  const text = searchInput.value.toLowerCase();
  const category = categoryFilter.value;
  const currentUser = localStorage.getItem("loggedInUser");

  results.innerHTML = "";

  const filtered = allBusinesses.filter(b =>
    (category === "all" || b.category === category) &&
    (b.bname.toLowerCase().includes(text))
  );

  if (filtered.length === 0) {
    results.innerHTML = "<p class='no-result'>No businesses found</p>";
    return;
  }

  filtered.forEach((b) => {

    const card = document.createElement("div");
    card.className = "result-card";

card.innerHTML = `
  <h3>${b.bname}</h3>

  <p><b>Category:</b> ${b.category}</p>
  <p><b>Phone:</b> ${b.phone}</p>

  <button class="view-btn">View Details</button>

  ${
  b.createdBy?.toLowerCase() === currentUser?.toLowerCase()
  ? `
    <button class="edit-btn">Edit</button>
    <button class="delete-btn">Delete</button>
  `
  : ""
}

  <div class="full-details" style="display:none;">
    <p><b>Owner:</b> ${b.owner}</p>
    <p><b>Email:</b> ${b.email}</p>
    <p><b>Address:</b> ${b.address}</p>
    <p><b>Description:</b> ${b.desc}</p>
  </div>
`;

    // ===== VIEW DETAILS =====
    const btn = card.querySelector(".view-btn");
    const details = card.querySelector(".full-details");

    btn.addEventListener("click", () => {
      if (details.style.display === "none") {
        details.style.display = "block";
        btn.textContent = "Hide Details";
      } else {
        details.style.display = "none";
        btn.textContent = "View Details";
      }
    });

    // ===== DELETE =====
    // ===== DELETE =====
const deleteBtn = card.querySelector(".delete-btn");

if (deleteBtn) {
  deleteBtn.addEventListener("click", () => {

    const modal = document.getElementById("deleteModal");
    modal.style.display = "flex";

    // CONFIRM DELETE
    document.getElementById("confirmDelete").onclick = async () => {

      await fetch(`http://localhost:5000/api/business/${b._id}`, {
        method: "DELETE"
      });

      modal.style.display = "none";

      loadBusinesses(); // refresh list
    };

    // CANCEL
    document.getElementById("cancelDelete").onclick = () => {
      modal.style.display = "none";
    };

  });
}

// ===== EDIT =====
const editBtn = card.querySelector(".edit-btn");

if (editBtn) {
  editBtn.addEventListener("click", () => {

    const modal = document.getElementById("editModal");
    modal.style.display = "flex";

    // PREFILL DATA
    document.getElementById("editBname").value = b.bname;
document.getElementById("editOwner").value = b.owner;
document.getElementById("editCategory").value = b.category;
document.getElementById("editEmail").value = b.email;
document.getElementById("editPhone").value = b.phone;

document.getElementById("editPincode").value = b.pincode;
document.getElementById("editTiming").value = b.timing;
document.getElementById("editWebsite").value = b.website;
document.getElementById("editMap").value = b.map;

document.getElementById("editAddress").value = b.address;
document.getElementById("editDesc").value = b.desc;

    // SAVE UPDATE
    document.getElementById("saveEdit").onclick = async () => {

      const updatedData = {
  bname: document.getElementById("editBname").value,
  owner: document.getElementById("editOwner").value,
  category: document.getElementById("editCategory").value,
  email: document.getElementById("editEmail").value,
  phone: document.getElementById("editPhone").value,

  pincode: document.getElementById("editPincode").value,
  timing: document.getElementById("editTiming").value,
  website: document.getElementById("editWebsite").value,
  map: document.getElementById("editMap").value,

  address: document.getElementById("editAddress").value,
  desc: document.getElementById("editDesc").value
};

      await fetch(`http://localhost:5000/api/business/${b._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedData)
      });

      modal.style.display = "none";
      loadBusinesses();
    };

    // CANCEL
    document.getElementById("cancelEdit").onclick = () => {
      modal.style.display = "none";
    };

  });
}

    results.appendChild(card);
  });
}

window.onclick = function(e){
  const modal = document.getElementById("editModal");
  if(e.target === modal){
    modal.style.display = "none";
  }
}

// ===== EVENTS =====
searchInput.addEventListener("input", displayBusinesses);
categoryFilter.addEventListener("change", displayBusinesses);

// ===== INITIAL LOAD =====
loadBusinesses();