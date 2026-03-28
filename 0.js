// Predict and explain...
// Try predicting and explaining what will get logged to the console when the code runs
// To check your prediction, play computer using the Python Visualiser: https://pythontutor.com/render.html#mode=display


const ingredients = ["olive oil", "tomatoes", 'garlic', 'onion', 'carrot'];
let ingredientsCopy = ingredients;
ingredientsCopy.push('pasta', 'salt', 'pepper');
const recipe2 = ["olive oil", "tomatoes", 'garlic', 'onion', 'carrot', 'pasta', 'salt', 'pepper'];

console.log(ingredients === ingredientsCopy);
console.log(ingredients === recipe2);
console.log(recipe2 === ingredientsCopy);
console.log(recipe2.length === ingredients.length);