// src/components/IngredientList.jsx

import React, { useEffect, useState } from 'react';
import styles from './IngredientList.module.css';

const IngredientList = () => {
  const [ingredients, setIngredients] = useState([]); // State to store ingredients
  const [loading, setLoading] = useState(true); // Show loader while fetching

  // Fetch ingredients from backend on component mount
  useEffect(() => {
    fetch('http://localhost:5500/api/ingredients/all')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setIngredients(data.ingredients); // Save to state
        }
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching ingredients:', err);
        setLoading(false);
      });
  }, []);

  // Handle delete button click
  const handleDelete = (id) => {
    fetch(`http://localhost:5500/api/ingredients/delete/${id}`, {
      method: 'DELETE',
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setIngredients(prev => prev.filter(item => item._id !== id)); // Remove from UI
        }
      })
      .catch(err => {
        console.error('Error deleting ingredient:', err);
      });
  };

  return (
    <div className={styles.container}>
      <h2>Ingredient List</h2>

      {loading ? (
        <p>Loading ingredients...</p>
      ) : ingredients.length === 0 ? (
        <p>No ingredients found.</p>
      ) : (
        <div className={styles.cardContainer}>
          {ingredients.map(({ _id, name, quantity, unit }) => (
            <div className={styles.card} key={_id}>
              <h3>{name}</h3>
              <p>{quantity} {unit}</p>
              <button onClick={() => handleDelete(_id)} className={styles.deleteButton}>
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default IngredientList;
