const form = document.getElementById("recipeForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = document.getElementById("recipeTitle").value.trim();
  const category = document.getElementById("recipeCategory").value;
  const time = Number(document.getElementById("recipeTime").value);
  const calories = Number(document.getElementById("recipeCalories").value);
  const image = document.getElementById("recipeImage").value.trim();
  const ingredients = document.getElementById("recipeIngredients").value.trim();
  const instructions = document.getElementById("recipeInstructions").value.trim();

  if (!title || !category || !time || !calories || !ingredients || !instructions) {
    formMessage.innerHTML = '<p class="error-msg">Please fill in all fields!</p>';
    return;
  }

  const newRecipe = {
    id: getRecipes().length + 1,
    title: title,
    category: category,
    time: time,
    servings: 4,
    difficulty: "Easy",
    calories: calories,
    image: image || "img/varsayilan.svg",
    description: "Homemade " + title + " recipe.",
    ingredients: ingredients.split("\n"),
    instructions: instructions.split("\n")
  };

  addRecipe(newRecipe);

  form.reset();
  formMessage.innerHTML = `<p class="success-msg">"${title}" saved successfully!</p>`;
});