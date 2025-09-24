const express = require('express');
const router = express.Router();
const Ingredient = require('../models/Ingredient');

// API of Adding a new ingredient

router.post('/add', async (req, res) => {
    try {
        const { name, quantity, unit } = req.body;

        const newIngredient = new Ingredient({ name, quantity, unit });
        await newIngredient.save();

        res.status(201).json({
            success: true,
            message: 'Ingredient added successfully',
            ingredient: newIngredient, // ✅ Include _id in response
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error adding ingredient',
        });
    }
});


// 2. Api of getting all ingredients

router.get('/all', async (req, res) => {
    try {
        const ingredients = await Ingredient.find();
        res.status(200).json({
            success: true,
            ingredients,
            message: 'Ingredients retrieved successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching ingredients'
        });
    }
});


//3. Api of deleting an ingredient by ID

router.delete('/delete/:id', async (req, res) => {
    try {
        await Ingredient.findByIdAndDelete(req.params.id)
        res.status(200).json({
            success: true,
            message: 'Ingredient deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting ingredient'
        });
    }
});

module.exports = router;