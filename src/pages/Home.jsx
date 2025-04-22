// src/pages/Home.jsx

import React, { useEffect, useState } from 'react';
import IngredientInput from '../components/IngredientInput';
import IngredientList from '../components/IngredientList';
import styles from './Home.module.css';

const Home = () => {
  const [ingredients, setIngredients] = useState([]);

  const fetchIngredients = async () => {
    try {
      const res = await fetch('http://localhost:5500/api/ingredients/all');
      const data = await res.json();
      if (data.success) {
        setIngredients(data.ingredients);
      }
    } catch (error) {
      console.error('Error fetching ingredients:', error);
    }
  };

  useEffect(() => {
    fetchIngredients();
  }, []);

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Smart Recipe Generator</h1>

      <IngredientInput onAdd={fetchIngredients} />
      <IngredientList ingredients={ingredients} setIngredients={setIngredients} />
    </div>
  );
};

export default Home;
