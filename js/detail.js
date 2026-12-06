const recipeDetail=document.getElementById("recipeDetail");


// Adresteki ?id=... degerini oku (yoksa varsayilan 1 al)
const params= new URLSearchParams(window.location.search);
const recipeId= params.get("id") || 1;

const recipe= getRecipeById(recipeId);

if(!recipe){
  recipeDetail.innerHTML= "<h2>Recipe not found.</h2>";

}
else{
  let ingredientsHtml="";
  for(let i=0; i<recipe.ingredients.length; i++){
    ingredientsHtml +=`<li>${recipe.ingredients[i]}</li> `
  }


  let instructionsHtml="";
  for(let i=0; i<recipe.instructions.length;i++){
    instructionsHtml +=`<li>${recipe.instructions[i]}</li>`
  }

   const allRecipes = getRecipes();
      let otherLinks = "";
      for (let i = 0; i < allRecipes.length; i++) {
      otherLinks += `<a href="recipe_detail.html?id=${allRecipes[i].id}" class="other-btn">${allRecipes[i].title}</a>`;
    }

   recipeDetail.innerHTML = `
  
    <div class="detail-top">
      <img src="${recipe.image}" alt="${recipe.title}">
      <div>
        <h1>${recipe.title}</h1>
        <p>${recipe.description}</p>
        <p><strong>Category:</strong> ${recipe.category}</p>
        <p><strong>Prep Time:</strong> ${recipe.time} mins</p>
        <p><strong>Servings:</strong> ${recipe.servings} people</p>
        <p><strong>Calories:</strong> ${recipe.calories} kcal</p>
      </div> 
    </div>
    <h2>Ingredients</h2>
    <ul>${ingredientsHtml}</ul>
    
    <h2>Instructions</h2>
    <ol>${instructionsHtml}</ol>
    <h2>Other Recipes</h2>
    <div class="other-list">${otherLinks}</div>
  `;

}
