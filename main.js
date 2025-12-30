const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!name || !email || !password) {
      alert("Please fill all fields!");
      return;
    }

     // Retrieve old users or create new list
    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if email already registered
    const existingUser = users.find((u) => u.email === email);
    if (existingUser) {
      alert("Email already registered. Try logging in!");
      return;
    }
     // Add new user
    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful! Please login.");
    window.location.href = "login.html";
  });
}

// ====== LOGIN ======
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) => u.email === email && u.password === password
    );
 if (user) {
      // Save active user
      localStorage.setItem("activeUser", JSON.stringify(user));
      alert(`Welcome back, ${user.name}!`);
      window.location.href = "dashboard.html";
    } else {
      alert("Invalid credentials!");
    }
  });
}

// ====== LOGOUT ======
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("activeUser");
    alert("You’ve been logged out.");
    window.location.href = "login.html";
  });
}

// ====== DASHBOARD ACCESS CONTROL ======
if (window.location.pathname.endsWith("dashboard.html")) {
  const user = JSON.parse(localStorage.getItem("activeUser"));
  if (!user) {
    alert("Please log in first!");
    window.location.href = "login.html";
  } else {
    document.querySelector(".hero h2").innerText = `Welcome, ${user.name}!`;
  }
}