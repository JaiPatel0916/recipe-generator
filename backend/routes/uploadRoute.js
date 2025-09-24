// const express = require('express');
// const multer = require('multer');
// const path = require('path');
// const detectIngredients = require('../googleVision');

// const router = express.Router();

// // Storage Configuration

// const storage = multer.diskStorage({
//     destination: function (req, file, cb) {
//         cb(null, 'uploads/');//this is where uploaded image will go
//     },
//     filename: function (req, file, cb) {
//         cb(null, `${Date.now()}-${file.originalname}`);
//     },

// });

// //Multer Middleware
// const upload = multer({ storage: storage });


// //Post /api/upload
// router.post('/', upload.single('image'), async (req, res) => {
//     try {
//         const imagePath = path.join(__dirname, '..', req.file.path);
//         const detectedIngredients = await detectIngredients(imagePath);
//         res.status(200).json({
//             imagePath: req.file.path,
//             ingredients: detectedIngredients
//         });
//     } catch (err) {
//         console.error('Upload or detection failed:', err);
//         res.status(500).json({
//             message: 'Upload or detection failed',
//         })
//     }
// });

// module.exports = router;