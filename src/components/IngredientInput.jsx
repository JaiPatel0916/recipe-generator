// src/components/IngredientInput.jsx

import React, { useState } from 'react';
import styles from './IngredientInput.module.css';

const IngredientInput = () => {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic input validation
    if (!name || !quantity || !unit) {
      setMessage('Please fill in all fields.');
      return;
    }

    try {
      const response = await fetch('http://localhost:5500/api/ingredients/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, quantity, unit }),
      });

      const data = await response.json();

      if (data.success) {
        setMessage('Ingredient added successfully!');
        setName('');
        setQuantity('');
        setUnit('');
      } else {
        setMessage('Failed to add ingredient.');
      }
    } catch (error) {
      console.error('Error adding ingredient:', error);
      setMessage('Server error. Try again later.');
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2>Add Ingredient</h2>

      <input
        type="text"
        placeholder="Ingredient Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Quantity"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />

      <select value={unit} onChange={(e) => setUnit(e.target.value)}>
        <option value="">Select Unit</option>
        <option value="g">g</option>
        <option value="kg">kg</option>
        <option value="ml">ml</option>
        <option value="l">l</option>
        <option value="pcs">pcs</option>
        {/* Add more units if needed */}
      </select>

      <button type="submit">Add</button>

      {message && <p className={styles.message}>{message}</p>}
    </form>
  );
};

export default IngredientInput;
