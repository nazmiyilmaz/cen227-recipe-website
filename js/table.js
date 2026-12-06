// 1. HTML'deki bos <tbody> kutusunu yakala
const tableBody = document.getElementById("tableBody");

// 2. data.js'ten tarif listesini al
const recipes = getRecipes();

// 3. Satirlari biriktirecegimiz bos metin
let rowsHtml = "";

for(let i=0; i<recipes.length; i++){
  const recipe=recipes[i];

  rowsHtml+= `

  <tr>
    <td>${recipe.title}</td>
    <td>${recipe.category}</td>
    <td>${recipe.time} mins</td>
    <td>${recipe.calories} kcal</td>
    <td><a href="recipe_detail.html?id=${recipe.id}">View</a></td>
  </tr>
     
  `;



}

tableBody.innerHTML = rowsHtml;