
import React from 'react';
import IngredientList from '../components/IngredientList';
 import IngredientInput from '../components/IngredientInput'; // We'll add this once it's ready
import styles from './Home.module.css';

const Home = () => {
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Smart Recipe Generator</h1>

     
      <IngredientInput />

      <IngredientList />
    </div>
  );
};

export default Home;
