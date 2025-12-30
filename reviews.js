const activeUser = JSON.parse(localStorage.getItem("activeUser"));
if (!activeUser && window.location.pathname.endsWith("review.html")) {
  alert("Please log in to submit a review!");
  window.location.href = "login.html";
}

// ====== Submit Review ======
const reviewForm = document.getElementById("reviewForm");
if (reviewForm) {
  reviewForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const recipeTitle = document.getElementById("recipeTitle").value.trim();
    const category = document.getElementById("category").value.trim();
    const description = document.getElementById("description").value.trim();
    const rating = parseFloat(document.getElementById("rating").value.trim());

    if (!recipeTitle || !category || !description || !rating) {
      alert("Please fill in all fields!");
      return;
    }

    const reviews = JSON.parse(localStorage.getItem("reviews")) || [];
    const newReview = {
      id: Date.now(),
      recipeTitle,
      category,
      description,
      rating,
      user: activeUser.name,
      email: activeUser.email,
      date: new Date().toLocaleDateString(),
    };

    reviews.push(newReview);
    localStorage.setItem("reviews", JSON.stringify(reviews));

    alert("Review submitted successfully!");
    reviewForm.reset();
  });
}

// ====== Display All Reviews ======
const allReviewsContainer = document.getElementById("allReviews");
if (allReviewsContainer) {
  const reviews = JSON.parse(localStorage.getItem("reviews")) || [];
  if (!reviews.length) {
    allReviewsContainer.innerHTML = "<p>No reviews yet.</p>";
  } else {
    allReviewsContainer.innerHTML = reviews.map(r => `
      <div class="card">
        <h3>${r.recipeTitle}</h3>
        <p><strong>Category:</strong> ${r.category}</p>
        <p>${r.description}</p>
        <p>⭐ ${r.rating} | By ${r.user}</p>
        <small>${r.date}</small>
      </div>
    `).join("");
  }
}

// ====== Show Logged-in User's Reviews (Profile Page) ======
const myReviewsContainer = document.getElementById("myReviews");
if (myReviewsContainer && activeUser) {
  const reviews = JSON.parse(localStorage.getItem("reviews")) || [];
  const userReviews = reviews.filter(r => r.email === activeUser.email);

  if (!userReviews.length) {
    myReviewsContainer.innerHTML = "<p>You haven’t added any reviews yet.</p>";
  } else {
    myReviewsContainer.innerHTML = userReviews.map(r => `
      <div class="card">
        <h3>${r.recipeTitle}</h3>
        <p>${r.description}</p>
        <p>⭐ ${r.rating}</p>
        <small>${r.date}</small>
      </div>
    `).join("");
  }
}