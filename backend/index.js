require('dotenv').config()
const express = require('express');
const connectDB = require('./config/db');
const ingredientRoutes = require('./routes/ingredientRoutes');
const cors = require('cors');
const recipeRoutes = require('./routes/recipes');
// const uploadRoutes = require('./routes/uploadRoute');

connectDB();
const port = 5500;

const app = express();


app.use(cors());


app.use(express.json());


app.use('/api/ingredients', ingredientRoutes);
app.use('/api/recipes', recipeRoutes);
// app.use('/api/upload',uploadRoutes)

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
