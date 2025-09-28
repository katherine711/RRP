const recipes = [
  "Spaghetti Aglio e Olio 🍝",
  "Chicken Curry 🍛",
  "Veggie Stir Fry 🥦",
  "Pancakes with Maple Syrup 🥞",
  "Grilled Cheese Sandwich 🧀",
  "Tacos with Salsa 🌮",
  "Margherita Pizza 🍕",
  "Butter Garlic Shrimp 🍤",
  "Mushroom Risotto 🍄",
  "Chocolate Brownies 🍫"
];

function pickRecipe() {
  const randomIndex = Math.floor(Math.random() * recipes.length);
  const recipe = recipes[randomIndex];
  document.getElementById("recipeDisplay").textContent = recipe;
}

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("pickBtn");
  if (btn) {
    btn.addEventListener("click", pickRecipe);
  }
});
