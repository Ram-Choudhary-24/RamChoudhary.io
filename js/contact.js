/* ============================================================
   CONTACT.JS — Contact Form Submission Handler
   ============================================================ */

function handleContactSubmit(e) {
    e.preventDefault();

    const nameInput    = document.getElementById("contactName");
    const emailInput   = document.getElementById("contactEmail");
    const messageInput = document.getElementById("contactMessage");
    const successMsg   = document.getElementById("formSuccess");

    const name    = nameInput.value.trim();
    const email   = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (!name || !email || !message) {
        alert("Please fill all fields!");
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("Enter a valid email address!");
        return;
    }

    const btn          = e.target.querySelector("button[type='submit']");
    const originalText = btn.innerText;
    btn.innerText      = "Sending...";
    btn.disabled       = true;

    // Simulate send (replace with real API/EmailJS call)
    setTimeout(() => {
        successMsg.classList.remove("hidden");
        document.getElementById("contactForm").reset();
        btn.innerText = originalText;
        btn.disabled  = false;

        setTimeout(() => successMsg.classList.add("hidden"), 3000);
    }, 1000);
}
