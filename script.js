// document.addEventListener("DOMContentLoaded", () => {
//   if (document.getElementById("registerBtn")) {
//     document.getElementById("registerBtn").addEventListener("click", registerUser);
//     document.getElementById("loginBtn").addEventListener("click", loginUser);
//   }

//   if (document.getElementById("reviewForm")) {
//     document.getElementById("reviewForm").addEventListener("submit", submitReview);
//   }

//   if (document.getElementById("userInfo")) {
//     loadProfile();
//   }

//   if (document.getElementById("recipeContainer")) {
//     loadReviews();
//   }
// });

// function registerUser() {
//   const name = document.getElementById("regName").value.trim();
//   const email = document.getElementById("regEmail").value.trim();
//   const password = document.getElementById("regPass").value.trim();

//   if (!name || !email || !password) return alert("All fields are required");

//   let users = JSON.parse(localStorage.getItem("users")) || [];
//   if (users.some(u => u.email === email)) return alert("Email already registered!");

//   users.push({ name, email, password, isAdmin: false });
//   localStorage.setItem("users", JSON.stringify(users));
//   alert("Registration successful!");
// }

document.addEventListener("DOMContentLoaded", () => {
  const regBtn = document.getElementById("registerBtn");
  const logBtn = document.getElementById("loginBtn");

  if (regBtn) regBtn.addEventListener("click", registerUser);
  if (logBtn) logBtn.addEventListener("click", loginUser);
});

function registerUser() {
 
  console.log("Register button clicked"); // debug line

  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPass").value.trim();

  if (!name || !email || !password) {
    alert("Please fill all fields");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.some(u => u.email === email)) {
    alert("User already registered!");
    return;
  }

  users.push({ name, email, password, isAdmin: false });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registration successful!");
  window.location.href = "register.html"; // stay or redirect to login page
}


function loginUser() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPass").value.trim();

  let users = JSON.parse(localStorage.getItem("users")) || [];
 
 const user = users.find(u => u.email === email && u.password === password);
if (user) {
  localStorage.setItem("activeUser", JSON.stringify(user));
  alert(`Welcome ${user.name}`);
  window.location.href = user.isAdmin ? "admin.html" : "dashboard.html";
}else {
    alert("Invalid credentials!");
  }
}

// ================= REVIEWS ================= //
function submitReview(e) {
  e.preventDefault();

  let title = document.getElementById("recipeTitle").value.trim();
  let text = document.getElementById("reviewText").value.trim();
  let imageFile = document.getElementById("recipeImage").files[0];

  let reader = new FileReader();
  reader.onloadend = function () {
    let imageData = reader.result;
    let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
    let user = JSON.parse(localStorage.getItem("activeUser"));
    if (!user) return alert("Please log in first.");

    reviews.push({
      title,
      text,
      image: imageData,
      userEmail: user.email,
      date: new Date().toLocaleDateString(),
    });

    localStorage.setItem("reviews", JSON.stringify(reviews));
    alert("Review submitted successfully!");
    window.location.href = "dashboard.html";
  };

  if (imageFile) reader.readAsDataURL(imageFile);
  else reader.onloadend();
}


// function loadReviews() {
//   let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
//   let container = document.getElementById("recipeContainer");
//   let search = document.getElementById("searchBar");

//   function display(list) {
//     container.innerHTML = list.map(r => `
//       <div class='card'>
//         <img src='${r.image || "https://via.placeholder.com/150"}' alt='recipe'>
//         <h3>${r.title}</h3>
//         <p>${r.text.substring(0, 100)}...</p>
//         <small>by ${r.userEmail}</small>
//       </div>
//     `).join("");
//   }

//   display(reviews);

//   search.addEventListener("input", () => {
//     let query = search.value.toLowerCase();
//     let filtered = reviews.filter(r => r.title.toLowerCase().includes(query));
//     display(filtered);
//   });
// }


// Load reviews for the logged-in user

function loadReviews() {
  const recipeContainer = document.getElementById("recipeContainer");
  if (!recipeContainer) return;

  const activeUser = JSON.parse(localStorage.getItem("activeUser"));
  const reviews = JSON.parse(localStorage.getItem("reviews")) || [];

  const userReviews = reviews.filter(r => r.email === activeUser.email);

  recipeContainer.innerHTML = "";

  if (userReviews.length === 0) {
    recipeContainer.innerHTML = "<p>No reviews submitted yet.</p>";
    return;
  }

  userReviews.forEach(r => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <h3>${r.recipeTitle}</h3>
      <p><strong>Category:</strong> ${r.category}</p>
      <p><strong>Rating:</strong> ${r.rating}</p>
      <p><strong>Comment:</strong> ${r.comment}</p>
    `;
    recipeContainer.appendChild(card);
  });
}

// Search bar filtering
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("recipeContainer")) {
    loadReviews();

    const searchBar = document.getElementById("searchBar");
    searchBar.addEventListener("input", (e) => {
      const searchTerm = e.target.value.toLowerCase();
      const cards = document.querySelectorAll(".card");

      cards.forEach(card => {
        const title = card.querySelector("h3").textContent.toLowerCase();
        card.style.display = title.includes(searchTerm) ? "block" : "none";
      });
    });
  }
});


function loadProfile() {
  let user = JSON.parse(localStorage.getItem("activeUser"));
  if (!user) {
    document.body.innerHTML = "<p>Please log in first.</p>";
    return;
  }

  document.getElementById("userInfo").innerHTML = `
    <p><strong>Name:</strong> ${user.name}</p>
    <p><strong>Email:</strong> ${user.email}</p>
  `;

  let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
  let userReviews = reviews.filter(r => r.userEmail === user.email);

  let html = userReviews.map((r, i) => `
    <div class='card'>
      <h3>${r.title}</h3>
      <p>${r.text}</p>
      <small>${r.date}</small>
      <button onclick='deleteMyReview(${i})'>Delete</button>
    </div>
  `).join("");

  document.getElementById("myReviews").innerHTML = html;
}

function deleteMyReview(index) {
  let user = JSON.parse(localStorage.getItem("activeUser"));
  let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
  let filtered = reviews.filter(r => r.userEmail !== user.email);
  filtered.splice(index, 1);
  localStorage.setItem("reviews", JSON.stringify(filtered));
  loadProfile();
}

document.addEventListener("DOMContentLoaded", () => {
  const activeUser = JSON.parse(localStorage.getItem("activeUser"));
  const adminBtn = document.getElementById("adminBtn");

  if (activeUser && activeUser.isAdmin && adminBtn) {
    adminBtn.style.display = "block";
  }

  // existing dashboard functions
  if (document.getElementById("recipeContainer")) {
    loadReviews();

    const searchBar = document.getElementById("searchBar");
    searchBar.addEventListener("input", (e) => {
      const searchTerm = e.target.value.toLowerCase();
      const cards = document.querySelectorAll(".card");

      cards.forEach(card => {
        const title = card.querySelector("h3").textContent.toLowerCase();
        card.style.display = title.includes(searchTerm) ? "block" : "none";
      });
    });
  }
});

// Load all reviews for admin
function loadAllReviewsForAdmin() {
  const adminContainer = document.getElementById("adminContainer");
  if (!adminContainer) return;

  const reviews = JSON.parse(localStorage.getItem("reviews")) || [];
  adminContainer.innerHTML = "";

  if (reviews.length === 0) {
    adminContainer.innerHTML = "<p>No reviews available.</p>";
    return;
  }

  reviews.forEach(r => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <h3>${r.recipeTitle}</h3>
      <p><strong>User:</strong> ${r.email}</p>
      <p><strong>Category:</strong> ${r.category}</p>
      <p><strong>Rating:</strong> ${r.rating}</p>
      <p><strong>Comment:</strong> ${r.comment}</p>
    `;
    adminContainer.appendChild(card);
  });
}

// Run automatically for admin.html
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("adminContainer")) {
    const activeUser = JSON.parse(localStorage.getItem("activeUser"));
    if (!activeUser || !activeUser.isAdmin) {
      alert("Access denied! Admins only.");
      window.location.href = "dashboard.html";
      return;
    }
    loadAllReviewsForAdmin();
  }
});

function logout() {
  localStorage.removeItem("activeUser");
  window.location.href = "login.html";
}



// function logout() {
//   localStorage.removeItem("currentUser");
//   window.location.href = "login.html";
// }

// // Load admin data when page loads
// window.addEventListener("DOMContentLoaded", () => {
//   const currentUser = JSON.parse(localStorage.getItem("currentUser"));
//   const adminData = document.getElementById("adminData");

//   if (!currentUser || !currentUser.isAdmin) {
//     adminData.innerHTML = `<p style="color:red;">Access denied. Admins only.</p>`;
//     return;
//   }

//   const reviews = JSON.parse(localStorage.getItem("reviews")) || [];

//   if (reviews.length === 0) {
//     adminData.innerHTML = "<p>No reviews found.</p>";
//     return;
//   }

//   adminData.innerHTML = reviews
//     .map(
//       (r, index) => `
//       <div class="admin-review-card">
//         <p><strong>${r.title}</strong></p>
//         <p><em>By:</em> ${r.userEmail}</p>
//         <p><em>Date:</em> ${r.date}</p>
//         <button class="delete-btn" onclick="deleteReview(${index})">🗑️ Delete</button>
//       </div>
//     `
//     )
//     .join("");
// });

// // Delete function
// function deleteReview(index) {
//   let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
//   reviews.splice(index, 1);
//   localStorage.setItem("reviews", JSON.stringify(reviews));
//   location.reload();
// }
