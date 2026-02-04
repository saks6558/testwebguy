const express = require('express');
const router = express.Router();
const {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} = require('../controllers/productController');
const { requireAuth } = require('../middleware/auth');
const { upload, processImage } = require('../middleware/upload');

// Public Routes
router.get('/', getAllProducts);
router.get('/:id', getProductById);

// Protected Routes
router.post('/', requireAuth, upload.fields([{ name: 'image', maxCount: 1 }, { name: 'datasheet', maxCount: 1 }]), processImage, createProduct);
router.put('/:id', requireAuth, upload.fields([{ name: 'image', maxCount: 1 }, { name: 'datasheet', maxCount: 1 }]), processImage, updateProduct);
router.delete('/:id', requireAuth, deleteProduct);

module.exports = router;
