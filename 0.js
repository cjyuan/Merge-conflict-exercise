// Predict and explain...
// Try predicting and explaining what will get logged to the console when the code runs
// To check your prediction, play computer using the Python Visualiser: https://pythontutor.com/render.html#mode=display


const ingredients = ["olive oil", "tomato", 'garlic', 'onion', 'carrots'];
let ingredientsCopy = ingredients;
ingredientsCopy.push('pasta', 'salt', 'pepper');
// ingredients and ingredientsCopy are referencing the same array in memory, so when we push new items to ingredientsCopy, it also modifies the ingredients array. Therefore, both ingredients and ingredientsCopy will have the same content after the push operation.
const otherRecipe = ["olive oil", "tomato", 'garlic', 'onion', 'carrots', 'pasta', 'salt', 'pepper'];

console.log(ingredients === ingredientsCopy);
console.log(ingredients === otherRecipe);
console.log(otherRecipe === ingredientsCopy);
console.log(otherRecipe.length === ingredients.length);