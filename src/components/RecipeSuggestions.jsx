// src/components/RecipeSuggestions.jsx

import React, { useState } from 'react';
import styles from './RecipeSuggestions.module.css';

const RecipeSuggestions = ({ recipes }) => {
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const handleRecipeClick = (id) => {
    setDetailsLoading(true);
    setSelectedRecipe(null);

    fetch('http://localhost:5500/api/recipes/get-recipe-details', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ recipeId: id }),
    })
      .then((res) => res.json())
      .then((data) => {
        setSelectedRecipe(data);
        setDetailsLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching recipe details:', err);
        setDetailsLoading(false);
      });
  };

  return (
    <div className={styles.container}>
      <h2>Suggested Recipes</h2>

      {recipes.length === 0 ? (
        <p>No recipes found.</p>
      ) : (
        <ul className={styles.recipeList}>
          {recipes.map((recipe) => (
            <li
              key={recipe.id}
              className={styles.recipeItem}
              onClick={() => handleRecipeClick(recipe.id)}
              style={{ cursor: 'pointer' }}
            >
              {recipe.title}
            </li>
          ))}
        </ul>
      )}

      {detailsLoading && <p>Loading recipe details...</p>}

      {selectedRecipe && (
        <div className={styles.recipeDetails}>
          <h3>{selectedRecipe.title}</h3>
          {selectedRecipe.image && (
            <img
              src={selectedRecipe.image}
              alt={selectedRecipe.title}
              className={styles.recipeImage}
            />
          )}
          <p><strong>Ready in:</strong> {selectedRecipe.readyInMinutes} minutes</p>
          <p><strong>Servings:</strong> {selectedRecipe.servings}</p>

          <h4>Ingredients:</h4>
          <ul>
            {selectedRecipe.extendedIngredients?.map((ing) => (
              <li key={ing.id}>{ing.original}</li>
            ))}
          </ul>

          <h4>Instructions:</h4>
          {selectedRecipe.steps && selectedRecipe.steps.length > 0 ? (
            <ol>
              {selectedRecipe.steps.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          ) : (
            <p>{selectedRecipe.instructions || 'No instructions available.'}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default RecipeSuggestions;
