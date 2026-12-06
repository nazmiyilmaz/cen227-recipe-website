const recipeContainer=document.getElementById("recipeContainer");
const categoryButtons=document.getElementById("categoryButtons");

let selectedCategory="All";

function renderRecipes(){
  const recipes= getRecipes();
  let cardsHtml="";
  
  for(let i=0; i<recipes.length ;i++){
    
    const recipe=recipes[i];
    
    if(selectedCategory !=="All" && recipe.category !== selectedCategory){
      continue;
    }
   
    cardsHtml +=`
          <article class="recipe-card">
        <img src="${recipe.image}" alt="${recipe.title}">
        <div>
          <span class="category-tag">${recipe.category}</span>
          <h2>${recipe.title}</h2>
          <p>${recipe.description}</p>
          <div>
            <span>${recipe.time} mins</span>
            <span>${recipe.calories} kcal</span>
          </div>
          <a href="recipe_detail.html?id=${recipe.id}">View Recipe</a>
        </div>
      </article>

    `;

  }

    recipeContainer.innerHTML = cardsHtml;
}

// 3. Kategori butonlarina tiklaninca calisacak olay
categoryButtons.addEventListener("click", function (event) {
  // Eger butonun disindaki bosluga tiklandiysa hicbir sey yapma
  if (!event.target.classList.contains("filtre-btn")) {
    return;
  }
  // Once tum butonlardan turuncu rengi (active_filtre) kaldir
  const allButtons = categoryButtons.querySelectorAll(".filtre-btn");
  for (let i = 0; i < allButtons.length; i++) {
    allButtons[i].classList.remove("active_filtre");
  }
  // Tiklanan butonu turuncu yap ve uzerindeki yaziyi ("Soup" vb.) al
  event.target.classList.add("active_filtre");
  selectedCategory = event.target.textContent.trim();
  // Yeni kategoriye gore kartlari tekrar ciz!
  renderRecipes();
});
// 4. Sayfa ilk acildiginda kartlari 1 kez ciz
renderRecipes();
