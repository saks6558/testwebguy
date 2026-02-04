const express = require('express');
const router = express.Router();
const {
    getAllPortfolios,
    getPortfolioById,
    createPortfolio,
    updatePortfolio,
    deletePortfolio
} = require('../controllers/portfolioController');
const { requireAuth } = require('../middleware/auth');
const { upload, processImage } = require('../middleware/upload');

// Public Routes
router.get('/', getAllPortfolios);
router.get('/:id', getPortfolioById);

// Protected Routes
router.post('/', requireAuth, upload.single('image'), processImage, createPortfolio);
router.put('/:id', requireAuth, upload.single('image'), processImage, updatePortfolio);
router.delete('/:id', requireAuth, deletePortfolio);

module.exports = router;
