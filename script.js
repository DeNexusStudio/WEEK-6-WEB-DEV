// ==============================
// FORM VALIDATION
// ==============================
document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault(); // Prevent default submission

  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const message = document.getElementById("formMessage");

  // Custom validation
  if (username === "" || email === "" || password === "") {
    message.textContent = "⚠️ All fields are required!";
    message.style.color = "red";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    message.textContent = "⚠️ Please enter a valid email address.";
    message.style.color = "red";
    return;
  }

  if (password.length < 6) {
    message.textContent = "⚠️ Password must be at least 6 characters.";
    message.style.color = "red";
    return;
  }

  message.textContent = "✅ Form submitted successfully!";
  message.style.color = "green";
});

// ==============================
// FEATURE 1: COLOR CHANGER
// ==============================
document.getElementById("colorBtn").addEventListener("click", function() {
  const colors = ["#f28b82", "#fbbc04", "#34a853", "#4285f4", "#9c27b0"];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  document.body.style.background = randomColor;
});

// ==============================
// FEATURE 2: COUNTER
// ==============================
let count = 0;
document.getElementById("increaseBtn").addEventListener("click", function() {
  count++;
  document.getElementById("counter").textContent = count;
});

document.getElementById("decreaseBtn").addEventListener("click", function() {
  count--;
  document.getElementById("counter").textContent = count;
});
