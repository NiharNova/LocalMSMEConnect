document.addEventListener("DOMContentLoaded", () => {

  const data = JSON.parse(localStorage.getItem("selectedBusiness"));
  const box = document.getElementById("detailsBox");
  const title = document.getElementById("title");

  // ===== NO DATA CASE =====
  if (!data) {
    if (box) {
      box.innerHTML = `
        <div class="detail-item">
          <span>No business selected</span>
        </div>
      `;
    }
    return;
  }

  // ===== SET TITLE =====
  if (title) {
    title.textContent = data.bname || "Business Details";
  }

  // ===== SAFE VALUE FUNCTION =====
  const getValue = (value) => value ? value : "N/A";

  // ===== RENDER DETAILS =====
  if (box) {
    box.innerHTML = `

      <div class="detail-item">
        <i class="fa-solid fa-user"></i>
        <span><b>Owner:</b> ${getValue(data.owner)}</span>
      </div>

      <div class="detail-item">
        <i class="fa-solid fa-list"></i>
        <span><b>Category:</b> ${getValue(data.category)}</span>
      </div>

      <div class="detail-item">
        <i class="fa-solid fa-briefcase"></i>
        <span><b>Business Type:</b> ${getValue(data.btype)}</span>
      </div>

      <div class="detail-item">
        <i class="fa-solid fa-phone"></i>
        <span><b>Phone:</b> ${getValue(data.phone)}</span>
      </div>

      <div class="detail-item">
        <i class="fa-solid fa-envelope"></i>
        <span><b>Email:</b> ${getValue(data.email)}</span>
      </div>

      <div class="detail-item">
        <i class="fa-solid fa-location-dot"></i>
        <span><b>Address:</b> ${getValue(data.address)}</span>
      </div>

      <div class="detail-item">
        <i class="fa-solid fa-map-pin"></i>
        <span><b>Pincode:</b> ${getValue(data.pincode)}</span>
      </div>

      <div class="detail-item">
        <i class="fa-solid fa-calendar"></i>
        <span><b>Working Days:</b> ${getValue(data.days)}</span>
      </div>

      <div class="detail-item">
        <i class="fa-solid fa-clock"></i>
        <span><b>Timing:</b> ${getValue(data.timing)}</span>
      </div>

      <div class="detail-item">
        <i class="fa-solid fa-indian-rupee-sign"></i>
        <span><b>Price Range:</b> ${getValue(data.price)}</span>
      </div>

      <div class="detail-item">
        <i class="fa-solid fa-truck"></i>
        <span><b>Delivery:</b> ${getValue(data.delivery)}</span>
      </div>

      <div class="detail-item">
        <i class="fa-solid fa-check"></i>
        <span><b>Services:</b> ${data.services && data.services.length ? data.services.join(", ") : "N/A"}</span>
      </div>

      <div class="detail-item">
        <i class="fa-solid fa-file-lines"></i>
        <span><b>Description:</b> ${getValue(data.desc)}</span>
      </div>

      <div class="detail-item">
        <i class="fa-solid fa-map"></i>
        <span>
          <b>Location:</b> 
          ${data.map ? `<a href="${data.map}" target="_blank">Open in Maps</a>` : "N/A"}
        </span>
      </div>

    `;
  }

});