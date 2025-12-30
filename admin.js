// document.addEventListener("DOMContentLoaded", () => {
//   const currentUser = JSON.parse(localStorage.getItem("currentUser"));
//   if (!currentUser || !currentUser.isAdmin) {
//     alert("Access denied! Admins only.");
//     window.location.href = "dashboard.html";
//     return;
//   }
//   loadAdminPanel();
// });


// document.addEventListener("DOMContentLoaded", () => {
//   loadAdminPanel();
// });

// function loadAdminPanel() {
//   document.getElementById("adminData").innerHTML = `
//     <h3>Choose an option:</h3>
//     <button onclick="showUsers()">View Users</button>
//     <button onclick="showReviews()">Moderate Reviews</button>
//     <button onclick="showCategories()">Manage Categories</button>
//   `;
// }

// === USERS SECTION ===
// function showUsers() {
//   let users = JSON.parse(localStorage.getItem("users")) || [];
//   let html = "<h3>Registered Users</h3><table><tr><th>Name</th><th>Email</th><th>Action</th></tr>";
//   users.forEach((u, i) => {
//     html += `<tr><td>${u.name}</td><td>${u.email}</td>
//              <td><button onclick="deleteUser(${i})">Delete</button></td></tr>`;
//   });
//   html += "</table>";
//   document.getElementById("adminData").innerHTML = html;
// }

// function deleteUser(index) {
//   let users = JSON.parse(localStorage.getItem("users")) || [];
//   users.splice(index, 1);
//   localStorage.setItem("users", JSON.stringify(users));
//   showUsers();
// }

// === REVIEWS SECTION ===
// function showReviews() {
//   let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
//   let html = "<h3>All Reviews</h3><table><tr><th>Title</th><th>User</th><th>Date</th><th>Action</th></tr>";
//   reviews.forEach((r, i) => {
//     html += `<tr><td>${r.title}</td><td>${r.userEmail}</td><td>${r.date}</td>
//              <td><button onclick="deleteReview(${i})">Delete</button></td></tr>`;
//   });
//   html += "</table>";
//   document.getElementById("adminData").innerHTML = html;
// }

// function deleteReview(index) {
//   let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
//   reviews.splice(index, 1);
//   localStorage.setItem("reviews", JSON.stringify(reviews));
//   showReviews();
// }

// === CATEGORIES SECTION ===
// function showCategories() {
//   let categories = JSON.parse(localStorage.getItem("categories")) || [];
//   let html = "<h3>Categories</h3><ul>";
//   categories.forEach((cat, i) => {
//     html += `<li>${cat} <button onclick="deleteCategory(${i})">Remove</button></li>`;
//   });
//   html += "</ul><input type='text' id='newCat' placeholder='Add new category'> ";
//   html += "<button onclick='addCategory()'>Add</button>";
//   document.getElementById("adminData").innerHTML = html;
// }

// function addCategory() {
//   let categories = JSON.parse(localStorage.getItem("categories")) || [];
//   let newCat = document.getElementById("newCat").value.trim();
//   if (newCat && !categories.includes(newCat)) {
//     categories.push(newCat);
//     localStorage.setItem("categories", JSON.stringify(categories));
//     showCategories();
//   }
// }

// function deleteCategory(index) {
//   let categories = JSON.parse(localStorage.getItem("categories")) || [];
//   categories.splice(index, 1);
//   localStorage.setItem("categories", JSON.stringify(categories));
//   showCategories();
// }

// function logout() {
//   localStorage.removeItem("currentUser");
//   window.location.href = "index.html";
// }


✅ Confirm script loaded
console.log("✅ admin.js loaded");

// Function to logout
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
}

// Load admin data when page loads
window.addEventListener("DOMContentLoaded", () => {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const adminData = document.getElementById("adminData");

  if (!currentUser || !currentUser.isAdmin) {
    adminData.innerHTML = `<p style="color:red;">Access denied. Admins only.</p>`;
    return;
  }

  const reviews = JSON.parse(localStorage.getItem("reviews")) || [];

  if (reviews.length === 0) {
    adminData.innerHTML = "<p>No reviews found.</p>";
    return;
  }

  adminData.innerHTML = reviews
    .map(
      (r, index) => `
      <div class="admin-review-card">
        <p><strong>${r.title}</strong></p>
        <p><em>By:</em> ${r.userEmail}</p>
        <p><em>Date:</em> ${r.date}</p>
        <button class="delete-btn" onclick="deleteReview(${index})">🗑️ Delete</button>
      </div>
    `
    )
    .join("");
});

// Delete function
function deleteReview(index) {
  let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
  reviews.splice(index, 1);
  localStorage.setItem("reviews", JSON.stringify(reviews));
  location.reload();
}
