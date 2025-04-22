

import React, { useEffect } from 'react';
import styles from './IngredientList.module.css';

const IngredientList = ({ ingredients, setIngredients }) => {
  // ✅ Fetch ingredients from backend on component load
  useEffect(() => {
    fetch('http://localhost:5500/api/ingredients/all')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setIngredients(data.ingredients); // Set fetched ingredients
        } else {
          console.error('Failed to fetch ingredients');
        }
      })
      .catch((err) => {
        console.error('Error fetching ingredients:', err);
      });
  }, [setIngredients]);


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
      <span className={styles.floatingEmoji + ' ' + styles.floatingEmoji1}>🍞</span>
      <span className={styles.floatingEmoji + ' ' + styles.floatingEmoji2}>🥕</span>
      <span className={`${styles.floatingEmoji} ${styles.floatingEmoji1}`}>🍕</span>
       <span className={`${styles.floatingEmoji} ${styles.floatingEmoji2}`}>🥑</span>
        <span className={`${styles.floatingEmoji} ${styles.floatingEmoji3}`}>🍓</span>
      <span className={`${styles.floatingEmoji} ${styles.floatingEmoji4}`}>🧀</span>
      <span className={`${styles.floatingEmoji} ${styles.floatingEmoji5}`}>🍍</span>
      <span className={`${styles.floatingEmoji} ${styles.floatingEmoji6}`}>🥦</span>
      



      {ingredients.length === 0 ? (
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
