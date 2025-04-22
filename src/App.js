// src/App.js

import React, { useState } from 'react';
import IngredientInput from './components/IngredientInput';
import IngredientList from './components/IngredientList';
import RecipeSuggestions from './components/RecipeSuggestions';

function App() {
  const [ingredients, setIngredients] = useState([]);
  const [recipes, setRecipes] = useState([]);

  const handleAddIngredient = (ingredient) => {
    setIngredients((prev) => [...prev, ingredient]);
  };

  const fetchRecipes = () => {
    const ingredientNames = ingredients.map((ing) => ing.name);

    fetch('http://localhost:5500/api/recipes/get-recipes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ingredients: ingredientNames })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setRecipes(data.recipes);
        }
      })
      .catch(err => {
        console.error('Error fetching recipes:', err);
      });
  };

  return (
    <div>
      <h1>Smart Recipe Generator</h1>
      <IngredientInput onAdd={handleAddIngredient} />
      <IngredientList ingredients={ingredients} setIngredients={setIngredients} />

      <div className="button-container">
        <button className="get-recipes-btn" onClick={fetchRecipes}>Get Recipes</button>
      </div>


      <RecipeSuggestions recipes={recipes} />
    </div>
  );
}

export default App;
