const mongoose = require('mongoose')

const IngredientSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    // image:{
    //     type: String,
    // },
    quantity: {
        type: Number,
        default: 1
    },
    unit: {
        type: String, //eg. grams,ml,pieces
    }
})

module.exports = mongoose.model('Ingredient', IngredientSchema);