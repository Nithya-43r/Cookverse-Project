const defaultRecipes = [
  {
    id: 1,
    title: "Pasta Primavera",
    category: "Italian",
    description: "A fresh, colorful pasta dish with seasonal vegetables.",
    rating: 4.5,
    author: "Chef Nithya"
  },
  {
    id: 2,
    title: "Paneer Butter Masala",
    category: "Indian",
    description: "Soft paneer cubes cooked in a creamy tomato gravy.",
    rating: 4.8,
    author: "CookVerse Team"
  },
  {
    id: 3,
    title: "Avocado Toast",
    category: "Breakfast",
    description: "Crispy bread topped with seasoned avocado and egg.",
    rating: 4.2,
    author: "Chef Sam"
  }
];

// Initialize localStorage data if empty
if (!localStorage.getItem("recipes")) {
  localStorage.setItem("recipes", JSON.stringify(defaultRecipes));
}

// ====== Display Recipes ======
const recipeList = document.getElementById("recipeList");
if (recipeList) {
  renderRecipes(JSON.parse(localStorage.getItem("recipes")));
}

function renderRecipes(recipes) {
  if (!recipes.length) {
    recipeList.innerHTML = "<p>No recipes found.</p>";
    return;
  }

  recipeList.innerHTML = recipes.map(recipe => `
    <div class="card">
      <h3>${recipe.title}</h3>
      <p><strong>Category:</strong> ${recipe.category}</p>
      <p>${recipe.description}</p>
      <p>⭐ ${recipe.rating}</p>
      <p><em>By ${recipe.author}</em></p>
    </div>
  `).join("");
}

// ====== Search Functionality ======
const searchInput = document.getElementById("searchInput");
if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    const searchValue = e.target.value.toLowerCase();
    const recipes = JSON.parse(localStorage.getItem("recipes"));
    const filtered = recipes.filter(r =>
      r.title.toLowerCase().includes(searchValue) ||
      r.category.toLowerCase().includes(searchValue)
    );
    renderRecipes(filtered);
  });
}

// ====== Add Recipe (Optional for Authenticated Users) ======
const addRecipeForm = document.getElementById("addRecipeForm");
if (addRecipeForm) {
  addRecipeForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.getElementById("recipeTitle").value.trim();
    const category = document.getElementById("recipeCategory").value.trim();
    const description = document.getElementById("recipeDescription").value.trim();
    const rating = document.getElementById("recipeRating").value.trim();

    const activeUser = JSON.parse(localStorage.getItem("activeUser"));
    if (!activeUser) {
      alert("You must be logged in to add a recipe!");
      return;
    }

    if (!title || !category || !description || !rating) {
      alert("Please fill all fields!");
      return;
    }

    const recipes = JSON.parse(localStorage.getItem("recipes"));
    recipes.push({
      id: Date.now(),
      title,
      category,
      description,
      rating: parseFloat(rating),
      author: activeUser.name
    });

    localStorage.setItem("recipes", JSON.stringify(recipes));
    alert("Recipe added successfully!");
    addRecipeForm.reset();
    renderRecipes(recipes);
  });
}