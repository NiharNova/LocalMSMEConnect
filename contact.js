const form = document.getElementById("contactForm");
const statusMsg = document.getElementById("statusMsg");

form.addEventListener("submit", async function(e){
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if(!name || !email || !subject || !message){
        statusMsg.style.color = "red";
        statusMsg.textContent = "Please fill all fields";
        return;
    }

    try {
        const res = await fetch("http://localhost:5000/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, subject, message })
        });

        const data = await res.json();

        if(data.success){
            statusMsg.style.color = "green";
            statusMsg.textContent = "Message sent successfully!";
            form.reset();
        } else {
            statusMsg.style.color = "red";
            statusMsg.textContent = data.msg;
        }

    } catch (err) {
        statusMsg.textContent = "Server error";
    }
});