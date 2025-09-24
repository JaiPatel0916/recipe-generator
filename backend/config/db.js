
const mongoose = require('mongoose')
const dotenv = require('dotenv')



const mongoUri = "mongodb://localhost:27017/recipe_db";
 
const connectDB = async () => { 
    try {
        await mongoose.connect(mongoUri); {
            console.log("MongoDB Connected");
        }
    } catch (error) {
        console.error("MongoDB coneection failed")
        
    }
}
module.exports = connectDB;
