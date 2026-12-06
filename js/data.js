const DEFAULT_RECIPES = [
  {
    id: 1,
    title: "Lentil Soup",
    category: "Soup",
    time: 35,
    servings: 6,
    calories: 185,
    image: "img/mercimek-corbasi.jpg",
    description: "Traditional Turkish red lentil soup served with lemon and mint.",
    ingredients: [
      "1.5 cups red lentils",
      "1 onion",
      "1 carrot",
      "6 cups warm water",
      "1 tsp salt"
    ],
    instructions: [
      "Chop the vegetables and cook them with oil for 4 minutes.",
      "Add washed lentils and warm water.",
      "Cook for 25 minutes and blend until smooth.",
      "Serve hot with lemon."
    ]
  },
  {
    id: 2,
    title: "Stuffed Eggplant",
    category: "Main Dish",
    time: 55,
    servings: 4,
    calories: 380,
    image: "img/karniyarik.jpg",
    description: "Roasted eggplants stuffed with seasoned minced meat and tomatoes.",
    ingredients: [
      "4 eggplants",
      "250g minced meat",
      "1 onion",
      "2 tomatoes",
      "2 green peppers"
    ],
    instructions: [
      "Peel and lightly fry or roast the eggplants.",
      "Cook minced meat with onion, pepper, and tomato.",
      "Fill the eggplants with the meat mixture.",
      "Bake at 190°C for 20 minutes."
    ]
  },
  {
    id: 3,
    title: "Menemen",
    category: "Breakfast",
    time: 15,
    servings: 2,
    calories: 260,
    image: "img/menemen.jpg",
    description: "Classic Turkish scrambled eggs cooked with fresh tomatoes and peppers.",
    ingredients: [
      "3 tomatoes",
      "3 green peppers",
      "3 eggs",
      "2 tbsp olive oil",
      "Salt and chili flakes"
    ],
    instructions: [
      "Chop and fry the green peppers in olive oil.",
      "Add diced tomatoes and cook until soft.",
      "Crack the eggs into the pan and stir gently until cooked."
    ]
  },
  {
    id: 4,
    title: "Chocolate Brownie",
    category: "Dessert",
    time: 40,
    servings: 8,
    calories: 390,
    image: "img/brownie.jpg",
    description: "Rich and fudgy homemade dark chocolate brownie squares.",
    ingredients: [
      "200g dark chocolate",
      "125g butter",
      "3 eggs",
      "1 cup sugar",
      "1 cup flour"
    ],
    instructions: [
      "Melt butter and dark chocolate together.",
      "Whisk eggs and sugar in a separate bowl.",
      "Mix everything with flour and bake at 175°C for 25 minutes."
    ]
  }
];

/*function getRecipes(){
  return DEFAULT_RECIPES;
}*/

function getRecipeById(id){
  const recipes=getRecipes();

  for(let i=0; i<recipes.length; i++){
    if(recipes[i].id===Number(id)){
      return recipes[i];
    }
  }
  return null;
}

function getRecipes() {
  const saved = localStorage.getItem("recipes");
  if (saved) {
    return JSON.parse(saved);
  }
  return DEFAULT_RECIPES;
}
function addRecipe(newRecipe) {
  const recipes = getRecipes();
  recipes.push(newRecipe);
  localStorage.setItem("recipes", JSON.stringify(recipes));
}