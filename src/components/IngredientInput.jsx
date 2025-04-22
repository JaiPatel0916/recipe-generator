// src/components/IngredientInput.jsx

import React, { useState } from 'react';
import styles from './IngredientInput.module.css'; // ✅ Import the CSS module

const IngredientInput = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !quantity || !unit) {
      alert('Please fill in all fields');
      return;
    }

    fetch('http://localhost:5500/api/ingredients/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, quantity, unit }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.ingredient) {
          onAdd(data.ingredient);
          setName('');
          setQuantity('');
          setUnit('');
        } else {
          console.error('Error:', data.message);
        }
      })
      .catch((err) => {
        console.error('Error adding ingredient:', err);
      });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.inputWrapper}>
        <input
          type="text"
          placeholder=" "
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={styles.input}
          required
        />
        <label>Ingredient Name</label>
      </div>
      
      <div className={styles.inputWrapper}>
        <input
          type="number"
          placeholder=" "
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className={styles.input}
          required
        />
        <label>Quantity</label>
      </div>
      
      <div className={styles.inputWrapper}>
        <select
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
          className={styles.select}
          required
        >
         
          <option value=""></option>
          <option value="g">grams</option>
          <option value="Kg">Kilograms</option>
          <option value="ml">ml</option>
          <option value="tablespoons">tablespoons</option>
          <option value="liters">Liters</option>
          <option value="pieces">pieces</option>
        </select>
        <label>Unit</label>
      </div>
      
      <button type="submit" className={styles.button}>
        Add Ingredient
      </button>
    </form>
  );
};

export default IngredientInput;
