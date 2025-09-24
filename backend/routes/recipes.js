require('dotenv').config();
const express = require('express');
const axios = require('axios');
const router = express.Router();

const SPOONACULAR_API_KEY = process.env.SPOONACULAR_API_KEY;
console.log('Loaded API KEY:', SPOONACULAR_API_KEY); // Add this line temporarily

// Route to get recipe names based on ingredients
router.post('/get-recipes', async (req, res) => {
    try {
        const { ingredients } = req.body;
        console.log("Received ingredients from frontend:", ingredients);
        const ingredientList = ingredients.join(',');
        const response = await axios.get(`https://api.spoonacular.com/recipes/findByIngredients`, {
            params: {
                ingredients: ingredientList,
                number: 10,
                apiKey: SPOONACULAR_API_KEY
            }
        });
        const recipeNames = response.data.map(recipe => ({
            id: recipe.id,
            title: recipe.title
        }));
        res.status(200).json({
            success: true,
            recipes: recipeNames
        });
    }
    
    catch (error) {
        console.error("Error from Spoonacular:", error.response?.data || error.message); 
        res.status(500).json({
            success: false,
            message: 'Failed to fetch recipes',
            error: error.message
        });
        
    }
});

//Route to get full recipe details by ID
router.post('/get-recipe-details', async (req, res) => {
    const { recipeId } = req.body;

    try {
        const response = await axios.get(
            `https://api.spoonacular.com/recipes/${recipeId}/information?apiKey=${SPOONACULAR_API_KEY}`
        );

        const recipe = response.data;

        res.json({
            title: recipe.title,
            summary: recipe.summary,
            image: recipe.image,
            readyInMinutes: recipe.readyInMinutes,
            servings: recipe.servings,
            extendedIngredients: recipe.extendedIngredients,
            instructions: recipe.instructions,
            steps:recipe.analyzedInstructions[0]?.steps.map((step) => step.step) || [],
        });
    } catch (error) {
        console.error('Error fetching recipe details from Spoonacular:', error.message);
        res.status(500).json({ error: 'Failed to fetch recipe details' });
    }
});


module.exports = router;